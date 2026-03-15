import React, { useState } from "react";
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, TextInput, Alert } from "react-native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";

type P = { navigation: StackNavigationProp<RootStackParamList, "AddAppointment"> };
type ApptType = "visit" | "lab" | "medication" | "vaccine";

export default function AddAppointmentScreen({ navigation }: P) {
  const [title, setTitle] = useState("");
  const [type, setType] = useState<ApptType>("visit");
  const [reminder, setReminder] = useState<"1h" | "3h" | "24h">("3h");

  const TYPE_OPTIONS: { key: ApptType; label: string; icon: string }[] = [
    { key: "visit", label: "زيارة طبية", icon: "🩺" },
    { key: "lab", label: "تحليل", icon: "🧪" },
    { key: "medication", label: "دواء", icon: "💊" },
    { key: "vaccine", label: "تطعيم", icon: "💉" },
  ];

  const handleSave = () => {
    if (!title.trim()) { Alert.alert("أضيفي عنوانًا للموعد"); return; }
    Alert.alert("✅ تم الحفظ", `موعد "${title}" تم إضافته`);
    navigation.goBack();
  };

  return (
    <View style={s.container}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={s.back}>
        <Text style={s.backTxt}>← رجوع</Text>
      </TouchableOpacity>
      <ScrollView contentContainerStyle={s.content}>
        <Text style={s.title}>إضافة موعد 📅</Text>

        <Text style={s.label}>عنوان الموعد</Text>
        <TextInput style={s.input} placeholder="مثال: زيارة شهر 6" value={title} onChangeText={setTitle} textAlign="right" placeholderTextColor={theme.colors.textLight} />

        <Text style={s.label}>نوع الموعد</Text>
        <View style={s.typeGrid}>
          {TYPE_OPTIONS.map((opt) => (
            <TouchableOpacity key={opt.key} style={[s.typeCard, type === opt.key && s.typeCardActive]} onPress={() => setType(opt.key)}>
              <Text style={s.typeIcon}>{opt.icon}</Text>
              <Text style={[s.typeLabel, type === opt.key && s.typeLabelActive]}>{opt.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={s.label}>التذكير</Text>
        <View style={s.reminderRow}>
          {(["1h", "3h", "24h"] as const).map((r) => (
            <TouchableOpacity key={r} style={[s.reminderBtn, reminder === r && s.reminderBtnActive]} onPress={() => setReminder(r)}>
              <Text style={[s.reminderTxt, reminder === r && s.reminderTxtActive]}>{r === "1h" ? "ساعة" : r === "3h" ? "3 ساعات" : "يوم"}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={s.saveBtn} onPress={handleSave}>
          <Text style={s.saveTxt}>💾 حفظ الموعد</Text>
        </TouchableOpacity>
        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background, paddingTop: 64 },
  back: { paddingHorizontal: 32, marginBottom: 8 },
  backTxt: { fontSize: 13, color: theme.colors.textSecondary },
  content: { padding: 32 },
  title: { fontSize: 22, fontWeight: "700", color: theme.colors.textPrimary, textAlign: "right", marginBottom: 24 },
  label: { fontSize: 14, fontWeight: "600", color: theme.colors.textSecondary, textAlign: "right", marginBottom: 8, marginTop: 18 },
  input: { backgroundColor: theme.colors.white, borderRadius: 14, borderWidth: 0.5, borderColor: theme.colors.cardBorder, padding: 16, fontSize: 16, color: theme.colors.textPrimary },
  typeGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  typeCard: { flex: 1, minWidth: "45%", backgroundColor: theme.colors.white, borderRadius: 14, borderWidth: 0.5, borderColor: theme.colors.cardBorder, padding: 16, alignItems: "center" },
  typeCardActive: { backgroundColor: theme.colors.primaryLight, borderColor: theme.colors.primary },
  typeIcon: { fontSize: 28, marginBottom: 6 },
  typeLabel: { fontSize: 13, color: theme.colors.textPrimary, fontWeight: "500" },
  typeLabelActive: { color: theme.colors.primary, fontWeight: "700" },
  reminderRow: { flexDirection: "row", gap: 10 },
  reminderBtn: { flex: 1, backgroundColor: theme.colors.white, borderRadius: 12, borderWidth: 0.5, borderColor: theme.colors.cardBorder, paddingVertical: 14, alignItems: "center" },
  reminderBtnActive: { backgroundColor: theme.colors.primaryLight, borderColor: theme.colors.primary },
  reminderTxt: { fontSize: 14, color: theme.colors.textPrimary },
  reminderTxtActive: { color: theme.colors.primary, fontWeight: "700" },
  saveBtn: { marginTop: 32, backgroundColor: theme.colors.primary, borderRadius: 16, paddingVertical: 18, alignItems: "center", shadowColor: theme.colors.rose, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.3, shadowRadius: 12, elevation: 6 },
  saveTxt: { color: "white", fontSize: 16, fontWeight: "700" },
});
