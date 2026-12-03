declare var require: any;

import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  ActivityIndicator,
  Platform,
} from "react-native";
import { PageTemplate } from "../../components/PageTemplate";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";
import { useAppointments } from "../../hooks/useAppointments";
import { useAuth } from "../../hooks/useAuth";
import { notify } from "../../ui";
import { ensureNotificationPermission } from "../../utils/notifications";
import { format } from "date-fns";
import { ar } from "date-fns/locale";

let DateTimePicker: any = null;
if (Platform.OS !== "web") {
  DateTimePicker = require("@react-native-community/datetimepicker").default;
}

type P = { navigation: StackNavigationProp<RootStackParamList, "AddAppointment"> };
type ApptType = "visit" | "test" | "medication" | "vaccine";

export default function AddAppointmentScreen({ navigation }: P) {
  const { user } = useAuth();
  const { addAppointment } = useAppointments(user);

  const [title, setTitle] = useState("");
  const [type, setType] = useState<ApptType>("visit");
  const [date, setDate] = useState(new Date(Date.now() + 60 * 60 * 1000));
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [description, setDescription] = useState("");
  const [remindMe, setRemindMe] = useState(true);
  const [loading, setLoading] = useState(false);

  const TYPE_OPTIONS: { key: ApptType; label: string; icon: string }[] = [
    { key: "visit", label: "زيارة طبية", icon: "🩺" },
    { key: "test", label: "تحليل", icon: "🧪" },
    { key: "medication", label: "دواء", icon: "💊" },
    { key: "vaccine", label: "تطعيم", icon: "💉" },
  ];

  const handleSave = async () => {
    if (!user) {
      notify("تنبيه", "يجب تسجيل الدخول أولًا");
      return;
    }
    if (!title.trim()) {
      notify("تنبيه", "أضيفي عنوانًا للموعد");
      return;
    }

    setLoading(true);
    try {
      if (remindMe) {
        await ensureNotificationPermission();
      }

      const saved = await addAppointment(
        {
          title: title.trim(),
          type,
          date: date.toISOString(),
          description: description.trim() || null,
          completed: false,
        },
        { scheduleReminder: remindMe },
      );

      const reminderCount = (saved as any)?.reminderCount ?? 0;
      notify(
        "تم الحفظ",
        remindMe
          ? reminderCount > 0
            ? `تم حفظ الموعد وجدولة ${reminderCount} تنبيهًا حقيقيًا (قبل يوم / قبل ساعة / عند الموعد)`
            : "تم حفظ الموعد. فعّلي إذن الإشعارات أو اختاري وقتًا لاحقًا لجدولة التنبيهات"
          : `تمت إضافة الموعد: ${title}`,
      );
      navigation.goBack();
    } catch (e: any) {
      notify("خطأ", e?.message || "فشل حفظ الموعد. يرجى المحاولة لاحقًا");
    } finally {
      setLoading(false);
    }
  };

  const onDateChange = (_event: any, selectedDate?: Date) => {
    setShowDatePicker(Platform.OS === "ios");
    if (selectedDate) {
      const newDate = new Date(date);
      newDate.setFullYear(selectedDate.getFullYear());
      newDate.setMonth(selectedDate.getMonth());
      newDate.setDate(selectedDate.getDate());
      setDate(newDate);
    }
  };

  const onTimeChange = (_event: any, selectedTime?: Date) => {
    setShowTimePicker(Platform.OS === "ios");
    if (selectedTime) {
      const newDate = new Date(date);
      newDate.setHours(selectedTime.getHours());
      newDate.setMinutes(selectedTime.getMinutes());
      setDate(newDate);
    }
  };

  return (
    <PageTemplate
      title="إضافة موعد جديد"
      kicker="نَبضة"
      onBack={() => navigation.goBack()}
    >
      <Text style={s.label}>عنوان الموعد</Text>
      <TextInput
        style={s.input}
        placeholder="مثال: زيارة الدكتورة سارة"
        value={title}
        onChangeText={setTitle}
        textAlign="right"
        placeholderTextColor={theme.colors.textLight}
      />

      <Text style={s.label}>نوع الموعد</Text>
      <View style={s.typeGrid}>
        {TYPE_OPTIONS.map((opt) => (
          <TouchableOpacity
            key={opt.key}
            style={[s.typeCard, type === opt.key && s.typeCardActive]}
            onPress={() => setType(opt.key)}
          >
            <Text style={s.typeIcon}>{opt.icon}</Text>
            <Text style={[s.typeLabel, type === opt.key && s.typeLabelActive]}>{opt.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={s.label}>التوقيت</Text>
      {Platform.OS === "web" ? (
        <View style={s.dateTimeRow}>
          <TextInput
            style={[s.input, { flex: 1, marginBottom: 0 }]}
            value={date.toISOString().slice(0, 10)}
            onChangeText={(v) => {
              const parts = v.split("-").map(Number);
              if (parts.length === 3 && parts.every((n) => !Number.isNaN(n))) {
                const nd = new Date(date);
                nd.setFullYear(parts[0], parts[1] - 1, parts[2]);
                setDate(nd);
              }
            }}
            placeholder="YYYY-MM-DD"
            textAlign="center"
          />
          <TextInput
            style={[s.input, { flex: 1, marginBottom: 0 }]}
            value={format(date, "HH:mm")}
            onChangeText={(v) => {
              const [hh, mm] = v.split(":").map(Number);
              if (!Number.isNaN(hh) && !Number.isNaN(mm)) {
                const nd = new Date(date);
                nd.setHours(hh, mm, 0, 0);
                setDate(nd);
              }
            }}
            placeholder="HH:mm"
            textAlign="center"
          />
        </View>
      ) : (
        <>
          <View style={s.dateTimeRow}>
            <TouchableOpacity style={s.dateTimeBtn} onPress={() => setShowDatePicker(true)}>
              <Text style={s.dateTimeTxt}>{format(date, "yyyy/MM/dd")}</Text>
              <Text style={s.dateTimeLabel}>التاريخ</Text>
            </TouchableOpacity>
            <TouchableOpacity style={s.dateTimeBtn} onPress={() => setShowTimePicker(true)}>
              <Text style={s.dateTimeTxt}>{format(date, "HH:mm")}</Text>
              <Text style={s.dateTimeLabel}>الوقت</Text>
            </TouchableOpacity>
          </View>
          {showDatePicker && DateTimePicker ? (
            <DateTimePicker value={date} mode="date" display="default" onChange={onDateChange} />
          ) : null}
          {showTimePicker && DateTimePicker ? (
            <DateTimePicker value={date} mode="time" display="default" onChange={onTimeChange} />
          ) : null}
        </>
      )}

      <Text style={s.preview}>
        الموعد المحدد: {format(date, "d MMMM yyyy · HH:mm", { locale: ar })}
      </Text>

      <TouchableOpacity
        style={[s.remindRow, remindMe && s.remindRowOn]}
        onPress={() => setRemindMe((v) => !v)}
        activeOpacity={0.85}
      >
        <View style={{ flex: 1, alignItems: "flex-end" }}>
          <Text style={s.remindTitle}>تفعيل التذكير والإشعار</Text>
          <Text style={s.remindSub}>تنبيه قبل الموعد بيوم وساعة، وعند الموعد</Text>
        </View>
        <View style={[s.check, remindMe && s.checkOn]}>
          <Text style={s.checkTxt}>{remindMe ? "✓" : ""}</Text>
        </View>
      </TouchableOpacity>

      <Text style={s.label}>ملاحظات إضافية (اختياري)</Text>
      <TextInput
        style={[s.input, { height: 100, textAlignVertical: "top" }]}
        placeholder="أي تفاصيل أخرى..."
        value={description}
        onChangeText={setDescription}
        textAlign="right"
        multiline
        placeholderTextColor={theme.colors.textLight}
      />

      <TouchableOpacity
        style={[s.saveBtn, loading && { opacity: 0.7 }]}
        onPress={handleSave}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text style={s.saveTxt}>حفظ الموعد</Text>
        )}
      </TouchableOpacity>
    </PageTemplate>
  );
}

const s = StyleSheet.create({
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: theme.colors.textSecondary,
    textAlign: "right",
    marginBottom: 8,
    marginTop: 18,
  },
  input: {
    backgroundColor: theme.colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: theme.colors.cardBorder,
    padding: 16,
    fontSize: 16,
    color: theme.colors.textPrimary,
  },
  typeGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  typeCard: {
    flex: 1,
    minWidth: "45%",
    backgroundColor: theme.colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: theme.colors.cardBorder,
    padding: 16,
    alignItems: "center",
  },
  typeCardActive: {
    backgroundColor: theme.colors.primaryLight,
    borderColor: theme.colors.primary,
  },
  typeIcon: { fontSize: 28, marginBottom: 6 },
  typeLabel: { fontSize: 13, color: theme.colors.textPrimary, fontWeight: "500" },
  typeLabelActive: { color: theme.colors.primary, fontWeight: "700" },
  dateTimeRow: { flexDirection: "row", gap: 12 },
  dateTimeBtn: {
    flex: 1,
    backgroundColor: theme.colors.white,
    borderRadius: 16,
    padding: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: theme.colors.cardBorder,
  },
  dateTimeLabel: { fontSize: 11, color: theme.colors.textLight, marginTop: 4 },
  dateTimeTxt: { fontSize: 16, color: theme.colors.textPrimary, fontWeight: "600" },
  preview: {
    marginTop: 12,
    textAlign: "right",
    color: theme.colors.primaryDark,
    fontWeight: "600",
  },
  remindRow: {
    marginTop: 20,
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 12,
    backgroundColor: theme.colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: theme.colors.cardBorder,
    padding: 14,
  },
  remindRowOn: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.primaryLight,
  },
  remindTitle: { fontWeight: "700", color: theme.colors.textPrimary, textAlign: "right" },
  remindSub: { marginTop: 4, fontSize: 12, color: theme.colors.textSecondary, textAlign: "right" },
  check: {
    width: 28,
    height: 28,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: theme.colors.cardBorder,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  checkOn: { backgroundColor: theme.colors.primary, borderColor: theme.colors.primary },
  checkTxt: { color: "#fff", fontWeight: "700" },
  saveBtn: {
    marginTop: 32,
    backgroundColor: theme.colors.primary,
    borderRadius: 18,
    paddingVertical: 18,
    alignItems: "center",
  },
  saveTxt: { color: "white", fontSize: 16, fontWeight: "700" },
});
