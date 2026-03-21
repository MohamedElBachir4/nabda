import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Switch, Platform } from "react-native";
import { ScrollWrapper } from "../../components/ScrollWrapper";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";

type P = { navigation: StackNavigationProp<RootStackParamList, "Reminders"> };

export default function RemindersScreen({ navigation }: P) {
  const [water, setWater] = useState(true);
  const [vitamin, setVitamin] = useState(false);
  const [bp, setBp] = useState(false);
  const [glucose, setGlucose] = useState(false);
  const [waterGlasses, setWaterGlasses] = useState(4);

  const GOAL = 8;

  const items = [
    { label: "💊 الفيتامين اليومي", sub: "8:00 صباحًا", icon: "💊", value: vitamin, toggle: () => setVitamin(!vitamin), color: theme.colors.mint },
    { label: "🩺 قياس الضغط", sub: "مرة يوميًا", icon: "🩺", value: bp, toggle: () => setBp(!bp), color: theme.colors.lavender },
    { label: "🍬 قياس السكر", sub: "صائم + بعد الأكل", icon: "🍬", value: glucose, toggle: () => setGlucose(!glucose), color: theme.colors.peach },
  ];

  return (
    <View style={s.container}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={s.back}>
        <View style={{flexDirection:"row-reverse",alignItems:"center",backgroundColor:"#ffffff",paddingHorizontal:16,paddingVertical:10,borderRadius:24,shadowColor:"#E8889A",shadowOffset:{width:0,height:4},shadowOpacity:0.12,shadowRadius:12,elevation:4,alignSelf:"flex-start"}}><Text style={{fontSize:18,color:"#E8889A",marginLeft:8}}>❯</Text><Text style={{fontSize:15,fontWeight:"700",color:"#4B5563"}}>رجوع</Text></View>
      </TouchableOpacity>
      <ScrollWrapper contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>
        <Text style={s.title}>التذكيرات الذكية 🔔</Text>
        <Text style={s.sub}>فعّلي ما يناسبك لمتابعة صحتك يوميًا</Text>

        {/* Water Tracker Card */}
        <View style={s.waterCard}>
          <View style={s.waterHeader}>
            <Text style={s.waterTitle}>تذكير شرب الماء 💧</Text>
            <Switch 
              value={water} 
              onValueChange={setWater} 
              trackColor={{ false: "#eee", true: theme.colors.primaryLight }}
              thumbColor={water ? theme.colors.primary : "#ccc"}
            />
          </View>
          <Text style={s.waterSub}>هدفك اليومي: {GOAL} أكواب</Text>
          
          <View style={s.glassesRow}>
            {Array.from({ length: GOAL }).map((_, i) => (
              <TouchableOpacity 
                key={i} 
                onPress={() => setWaterGlasses(i + 1)}
                style={[s.glass, i < waterGlasses && s.glassActive]}
              >
                <Text style={s.glassText}>{i < waterGlasses ? "💧" : "🥛"}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <Text style={s.waterProgress}>{waterGlasses} من {GOAL} أكواب تم شربها</Text>
        </View>

        {/* Other Reminders */}
        {items.map((item, i) => (
          <View
            key={i}
            style={[s.row, item.value && s.rowActive]}
          >
            <Switch 
              value={item.value} 
              onValueChange={item.toggle}
              trackColor={{ false: "#eee", true: theme.colors.primaryLight }}
              thumbColor={item.value ? theme.colors.primary : "#ccc"}
            />
            <View style={s.rowText}>
              <Text style={s.rowLabel}>{item.label}</Text>
              <Text style={s.rowSub}>{item.sub}</Text>
            </View>
            <View style={[s.iconBox, { backgroundColor: item.color }]}>
              <Text style={s.icon}>{item.icon}</Text>
            </View>
          </View>
        ))}

        <View style={s.infoCard}>
          <Text style={s.infoEmoji}>💡</Text>
          <Text style={s.infoText}>الالتزام بالفيتامينات والمواعيد يضمن نموًا صحيًا لجنينك.</Text>
        </View>

        <View style={{ height: 40 }} />
      </ScrollWrapper>
    </View>
  );
}

const s = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: theme.colors.background, 
    paddingTop: 64,
    ...(Platform.OS === "web" ? { height: "100%" as any } : {}),
  },
  back: { paddingHorizontal: 32, marginBottom: 8 },
  backTxt: { fontSize: 13, color: theme.colors.textSecondary },
  content: { padding: 24 },
  title: { fontSize: 22, fontWeight: "700", color: theme.colors.textPrimary, textAlign: "right", marginBottom: 4 },
  sub: { fontSize: 14, color: theme.colors.textSecondary, textAlign: "right", marginBottom: 24 },
  
  waterCard: { backgroundColor: theme.colors.white, borderRadius: 24, padding: 20, marginBottom: 20, ...theme.shadows.md },
  waterHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 8 },
  waterTitle: { fontSize: 18, fontWeight: "bold", color: theme.colors.textPrimary },
  waterSub: { fontSize: 13, color: theme.colors.textSecondary, textAlign: "right", marginBottom: 16 },
  glassesRow: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 10, marginBottom: 12 },
  glass: { width: 45, height: 45, borderRadius: 12, backgroundColor: "#f5f5f5", justifyContent: "center", alignItems: "center", borderWidth: 1, borderColor: "#eee" },
  glassActive: { backgroundColor: "#E3F2FD", borderColor: "#2196F3" },
  glassText: { fontSize: 20 },
  waterProgress: { fontSize: 12, color: theme.colors.primary, fontWeight: "600", textAlign: "center" },

  row: { backgroundColor: theme.colors.white, borderRadius: 20, padding: 16, marginBottom: 12, flexDirection: "row", alignItems: "center", ...theme.shadows.sm, borderWidth: 0.5, borderColor: theme.colors.cardBorder },
  rowActive: { borderColor: theme.colors.primary },
  rowText: { flex: 1, alignItems: "flex-end", marginRight: 16 },
  rowLabel: { fontSize: 16, fontWeight: "600", color: theme.colors.textPrimary },
  rowSub: { fontSize: 13, color: theme.colors.textSecondary, marginTop: 2 },
  iconBox: { width: 44, height: 44, borderRadius: 12, justifyContent: "center", alignItems: "center" },
  icon: { fontSize: 20 },

  infoCard: { flexDirection: "row-reverse", backgroundColor: theme.colors.primaryLight, borderRadius: 16, padding: 16, marginTop: 12, alignItems: "center" },
  infoEmoji: { fontSize: 24, marginLeft: 12 },
  infoText: { flex: 1, fontSize: 13, color: theme.colors.primary, lineHeight: 20, textAlign: "right", fontWeight: "500" },
});
