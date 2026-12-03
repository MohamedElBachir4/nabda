import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
  Image,
  Platform,
} from "react-native";
import { PageTemplate } from "../../components/PageTemplate";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";
import { useAuth } from "../../hooks/useAuth";
import { useMeasurements } from "../../hooks/useMeasurements";
import { notify } from "../../ui";
import { format } from "date-fns";
import { ar } from "date-fns/locale";
import * as ImagePicker from "expo-image-picker";

let DateTimePicker: any = null;
if (Platform.OS !== "web") {
  DateTimePicker = require("@react-native-community/datetimepicker").default;
}

type P = { navigation: StackNavigationProp<RootStackParamList, "AddUltrasound"> };

export default function AddUltrasoundScreen({ navigation }: P) {
  const { user } = useAuth();
  const { addUltrasound } = useMeasurements(user);

  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [loading, setLoading] = useState(false);

  const [week, setWeek] = useState("");
  const [notes, setNotes] = useState("");
  const [imageUri, setImageUri] = useState<string | undefined>(undefined);

  const handlePickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      quality: 0.55,
      base64: true,
    });

    if (result.canceled) return;

    const asset = result.assets[0];
    // Persist as data URL so each account keeps the image in Neon
    if (asset.base64) {
      const mime = asset.mimeType || "image/jpeg";
      setImageUri(`data:${mime};base64,${asset.base64}`);
    } else {
      setImageUri(asset.uri);
    }
  };

  const handleSave = async () => {
    if (!user) {
      notify("تنبيه", "يجب تسجيل الدخول أولًا");
      return;
    }
    if (!week || !imageUri) {
      notify("تنبيه", "يرجى إدخال الأسبوع واختيار صورة الإيكو");
      return;
    }

    setLoading(true);
    try {
      await addUltrasound({
        date,
        week: parseInt(week, 10),
        imageUri,
        notes,
      });
      notify("تم بنجاح", "تم حفظ صورة الإيكو في حسابكِ");
      navigation.goBack();
    } catch (e: any) {
      notify("خطأ", e.message || "فشل الحفظ");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageTemplate
      title="إضافة صورة إيكو"
      kicker="نَبضة"
      onBack={() => navigation.goBack()}
    >
      <Text style={s.label}>التاريخ</Text>
      {Platform.OS === "web" ? (
        <TextInput
          style={s.input}
          value={date.toISOString().slice(0, 10)}
          onChangeText={(v) => {
            const d = new Date(v);
            if (!Number.isNaN(d.getTime())) setDate(d);
          }}
          placeholder="YYYY-MM-DD"
          textAlign="right"
        />
      ) : (
        <>
          <TouchableOpacity style={s.input} onPress={() => setShowDatePicker(true)}>
            <Text style={{ textAlign: "right", color: theme.colors.textPrimary }}>
              {format(date, "PPPP", { locale: ar })}
            </Text>
          </TouchableOpacity>
          {showDatePicker && DateTimePicker ? (
            <DateTimePicker
              value={date}
              mode="date"
              onChange={(_e: any, d?: Date) => {
                setShowDatePicker(false);
                if (d) setDate(d);
              }}
            />
          ) : null}
        </>
      )}

      <Text style={s.label}>أسبوع الحمل</Text>
      <TextInput
        style={s.input}
        keyboardType="numeric"
        placeholder="مثال: 12"
        value={week}
        onChangeText={setWeek}
        textAlign="right"
      />

      <Text style={s.label}>صورة الإيكو</Text>
      <TouchableOpacity style={s.imageBox} onPress={handlePickImage}>
        {imageUri ? (
          <Image source={{ uri: imageUri }} style={s.preview} />
        ) : (
          <Text style={s.imagePlaceholder}>اضغطي لاختيار صورة</Text>
        )}
      </TouchableOpacity>

      <Text style={s.label}>ملاحظات (اختياري)</Text>
      <TextInput
        style={[s.input, { height: 80, textAlignVertical: "top" }]}
        multiline
        placeholder="مشاعرك أو ملاحظات الطبيب..."
        value={notes}
        onChangeText={setNotes}
        textAlign="right"
      />

      <TouchableOpacity
        style={[s.saveBtn, loading && s.saveBtnDisabled]}
        onPress={handleSave}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={s.saveBtnText}>حفظ في المعرض</Text>
        )}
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
  imageBox: {
    backgroundColor: theme.colors.white,
    borderRadius: 12,
    height: 250,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,
    borderWidth: 1,
    borderColor: theme.colors.cardBorder,
    overflow: "hidden",
  },
  preview: { width: "100%", height: "100%" },
  imagePlaceholder: { color: theme.colors.textLight, fontSize: 16 },
  saveBtn: {
    backgroundColor: theme.colors.primary,
    borderRadius: 12,
    paddingVertical: 18,
    alignItems: "center",
  },
  saveBtnDisabled: { opacity: 0.6 },
  saveBtnText: { color: "white", fontSize: 18, fontWeight: "bold" },
});
