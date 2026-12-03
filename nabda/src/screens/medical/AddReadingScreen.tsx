import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
  Platform,
} from "react-native";
import { PageTemplate } from "../../components/PageTemplate";
import { StackNavigationProp } from "@react-navigation/stack";
import { RouteProp } from "@react-navigation/native";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";
import { useAuth } from "../../hooks/useAuth";
import { useMeasurements } from "../../hooks/useMeasurements";
import { notify } from "../../ui";
import { format } from "date-fns";
import { ar } from "date-fns/locale";

let DateTimePicker: any = null;
if (Platform.OS !== "web") {
  DateTimePicker = require("@react-native-community/datetimepicker").default;
}

type P = {
  navigation: StackNavigationProp<RootStackParamList, "AddReading">;
  route: RouteProp<RootStackParamList, "AddReading">;
};

export default function AddReadingScreen({ navigation, route }: P) {
  const { type } = route.params;
  const { user } = useAuth();
  const { addBP, addSugar, addWeight } = useMeasurements(user);

  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [loading, setLoading] = useState(false);

  const [systolic, setSystolic] = useState("");
  const [diastolic, setDiastolic] = useState("");
  const [heartRate, setHeartRate] = useState("");

  const [sugarValue, setSugarValue] = useState("");
  const [sugarType, setSugarType] = useState<"fasting" | "postprandial" | "random">("fasting");

  const [weight, setWeight] = useState("");
  const [week, setWeek] = useState("");

  const [notes, setNotes] = useState("");

  const handleSave = async () => {
    if (!user) {
      notify("تنبيه", "يجب تسجيل الدخول أولًا");
      return;
    }

    setLoading(true);
    try {
      if (type === "bp") {
        if (!systolic || !diastolic) throw new Error("يرجى إدخال الضغط الانقباضي والانبساطي");
        await addBP({
          date,
          systolic: parseInt(systolic, 10),
          diastolic: parseInt(diastolic, 10),
          heartRate: heartRate ? parseInt(heartRate, 10) : undefined,
          notes,
        });
      } else if (type === "sugar") {
        if (!sugarValue) throw new Error("يرجى إدخال قيمة السكر");
        await addSugar({
          date,
          value: parseInt(sugarValue, 10),
          type: sugarType,
          notes,
        });
      } else if (type === "weight") {
        if (!weight || !week) throw new Error("يرجى إدخال الوزن والأسبوع");
        await addWeight({
          date,
          weight: parseFloat(weight),
          week: parseInt(week, 10),
          notes,
        });
      }

      notify("تم بنجاح", "تم حفظ القراءة في حسابكِ");
      navigation.goBack();
    } catch (e: any) {
      notify("خطأ", e.message || "حدث خطأ أثناء الحفظ");
    } finally {
      setLoading(false);
    }
  };

  const renderForm = () => {
    if (type === "bp") {
      return (
        <View style={s.form}>
          <Text style={s.label}>الضغط الانقباضي (العالي)</Text>
          <TextInput
            style={s.input}
            keyboardType="numeric"
            placeholder="مثال: 120"
            value={systolic}
            onChangeText={setSystolic}
            textAlign="right"
          />
          <Text style={s.label}>الضغط الانبساطي (الواطي)</Text>
          <TextInput
            style={s.input}
            keyboardType="numeric"
            placeholder="مثال: 80"
            value={diastolic}
            onChangeText={setDiastolic}
            textAlign="right"
          />
          <Text style={s.label}>نبض القلب (اختياري)</Text>
          <TextInput
            style={s.input}
            keyboardType="numeric"
            placeholder="مثال: 75"
            value={heartRate}
            onChangeText={setHeartRate}
            textAlign="right"
          />
        </View>
      );
    }
    if (type === "sugar") {
      return (
        <View style={s.form}>
          <Text style={s.label}>قيمة السكر (mg/dL)</Text>
          <TextInput
            style={s.input}
            keyboardType="numeric"
            placeholder="مثال: 95"
            value={sugarValue}
            onChangeText={setSugarValue}
            textAlign="right"
          />
          <Text style={s.label}>وقت القياس</Text>
          <View style={s.typeRow}>
            {(["fasting", "postprandial", "random"] as const).map((t) => (
              <TouchableOpacity
                key={t}
                style={[s.typeBtn, sugarType === t && s.typeBtnActive]}
                onPress={() => setSugarType(t)}
              >
                <Text style={[s.typeText, sugarType === t && s.typeTextActive]}>
                  {t === "fasting" ? "صائم" : t === "postprandial" ? "بعد الأكل" : "عشوائي"}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      );
    }
    return (
      <View style={s.form}>
        <Text style={s.label}>الوزن الحالي (كجم)</Text>
        <TextInput
          style={s.input}
          keyboardType="decimal-pad"
          placeholder="مثال: 68.5"
          value={weight}
          onChangeText={setWeight}
          textAlign="right"
        />
        <Text style={s.label}>أسبوع الحمل</Text>
        <TextInput
          style={s.input}
          keyboardType="numeric"
          placeholder="مثال: 22"
          value={week}
          onChangeText={setWeek}
          textAlign="right"
        />
      </View>
    );
  };

  const getTitle = () => {
    if (type === "bp") return "إضافة قياس الضغط";
    if (type === "sugar") return "إضافة قياس السكر";
    return "إضافة قياس الوزن";
  };

  return (
    <PageTemplate
      title={getTitle()}
      kicker="نَبضة"
      onBack={() => navigation.goBack()}
    >
      <Text style={s.label}>التاريخ والوقت</Text>
      {Platform.OS === "web" ? (
        <TextInput
          style={s.input}
          value={date.toISOString().slice(0, 16)}
          onChangeText={(v) => {
            const d = new Date(v);
            if (!Number.isNaN(d.getTime())) setDate(d);
          }}
          placeholder="YYYY-MM-DDTHH:mm"
          textAlign="right"
        />
      ) : (
        <>
          <TouchableOpacity style={s.input} onPress={() => setShowDatePicker(true)}>
            <Text style={{ textAlign: "right", color: theme.colors.textPrimary }}>
              {format(date, "PPPP p", { locale: ar })}
            </Text>
          </TouchableOpacity>
          {showDatePicker && DateTimePicker ? (
            <DateTimePicker
              value={date}
              mode="datetime"
              display="default"
              onChange={(_event: any, selectedDate?: Date) => {
                setShowDatePicker(false);
                if (selectedDate) setDate(selectedDate);
              }}
            />
          ) : null}
        </>
      )}

      {renderForm()}

      <Text style={s.label}>ملاحظات إضافية</Text>
      <TextInput
        style={[s.input, { height: 100, textAlignVertical: "top" }]}
        multiline
        placeholder="أي أحاسيس أو ملاحظات..."
        value={notes}
        onChangeText={setNotes}
        textAlign="right"
      />

      <TouchableOpacity
        style={[s.saveBtn, loading && s.saveBtnDisabled]}
        onPress={handleSave}
        disabled={loading}
      >
        {loading ? <ActivityIndicator color="#fff" /> : <Text style={s.saveBtnText}>حفظ القراءة</Text>}
      </TouchableOpacity>
    </PageTemplate>
  );
}

const s = StyleSheet.create({
  label: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    marginBottom: 8,
    textAlign: "right",
    fontWeight: "600",
  },
  input: {
    backgroundColor: theme.colors.white,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: theme.colors.textPrimary,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: theme.colors.cardBorder,
  },
  form: { marginBottom: 0 },
  typeRow: { flexDirection: "row", gap: 8, marginBottom: 20 },
  typeBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: theme.colors.white,
    borderWidth: 1,
    borderColor: theme.colors.cardBorder,
    alignItems: "center",
  },
  typeBtnActive: { backgroundColor: theme.colors.primary, borderColor: theme.colors.primary },
  typeText: { fontSize: 13, color: theme.colors.textSecondary, fontWeight: "500" },
  typeTextActive: { color: "white", fontWeight: "bold" },
  saveBtn: {
    backgroundColor: theme.colors.primary,
    borderRadius: 12,
    paddingVertical: 18,
    alignItems: "center",
    marginTop: 20,
  },
  saveBtnDisabled: { opacity: 0.6 },
  saveBtnText: { color: "white", fontSize: 18, fontWeight: "bold" },
});
