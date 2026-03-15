import React, { useState } from "react";
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from "react-native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";

type P = { navigation: StackNavigationProp<RootStackParamList, "Reminders"> };

export default function RemindersScreen({ navigation }: P) {
  const [water, setWater] = useState(true);
  const [vitamin, setVitamin] = useState(false);
  const [bp, setBp] = useState(false);
  const [glucose, setGlucose] = useState(false);

  const items = [
    { label: "💧 تذكير الماء", sub: "كل 2 ساعات", value: water, toggle: () => setWater(!water) },
    { label: "💊 الفيتامين اليومي", sub: "8:00 صباحًا", value: vitamin, toggle: () => setVitamin(!vitamin) },
    { label: "🩺 قياس الضغط", sub: "مرة يوميًا", value: bp, toggle: () => setBp(!bp) },
    { label: "🍬 قياس السكر", sub: "صائم + بعد الأكل", value: glucose, toggle: () => setGlucose(!glucose) },
  ];

  return (
    <View style={s.container}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={s.back}>
        <Text style={s.backTxt}>← رجوع</Text>
      </TouchableOpacity>
      <ScrollView contentContainerStyle={s.content}>
        <Text style={s.title}>التذكيرات الذكية 🔔</Text>
        <Text style={s.sub}>فعّلي ما يناسبك لمتابعة صحتك يوميًا</Text>
        {items.map((item, i) => (
          <TouchableOpacity
            key={i}
            onPress={item.toggle}
            style={[s.row, item.value && s.rowActive]}
            activeOpacity={0.75}
          >
            <View style={[s.checkbox, item.value && s.checkboxActive]}>
              {item.value && <Text style={s.checkmark}>✓</Text>}
            </View>
            <View style={s.rowText}>
              <Text style={s.rowLabel}>{item.label}</Text>
              <Text style={s.rowSub}>{item.sub}</Text>
            </View>
          </TouchableOpacity>
        ))}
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
  title: { fontSize: 22, fontWeight: "700", color: theme.colors.textPrimary, textAlign: "right", marginBottom: 4 },
  sub: { fontSize: 14, color: theme.colors.textSecondary, textAlign: "right", marginBottom: 24 },
  row: { backgroundColor: theme.colors.white, borderRadius: 16, borderWidth: 0.5, borderColor: theme.colors.cardBorder, padding: 20, marginBottom: 12, flexDirection: "row", alignItems: "center" },
  rowActive: { backgroundColor: theme.colors.primaryLight, borderColor: theme.colors.primary },
  rowText: { flex: 1, alignItems: "flex-end", marginRight: 12 },
  rowLabel: { fontSize: 16, fontWeight: "600", color: theme.colors.textPrimary },
  rowSub: { fontSize: 13, color: theme.colors.textSecondary, marginTop: 2 },
  checkbox: { width: 28, height: 28, borderRadius: 14, borderWidth: 1.5, borderColor: theme.colors.gray400, justifyContent: "center", alignItems: "center" },
  checkboxActive: { backgroundColor: theme.colors.primary, borderColor: theme.colors.primary },
  checkmark: { color: "white", fontSize: 14, fontWeight: "700" },
});
