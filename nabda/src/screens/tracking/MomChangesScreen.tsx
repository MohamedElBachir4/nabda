import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Platform } from "react-native";
import { ScrollWrapper } from "../../components/ScrollWrapper";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";
import { useAuth } from "../../hooks/useAuth";
import { useProfile } from "../../hooks/useProfile";

type P = { navigation: StackNavigationProp<RootStackParamList, "MomChanges"> };

const SYMPTOMS: { symptom: string; tip: string; status: "normal" | "monitor" | "doctor" }[] = [
  { symptom: "غثيان الصباح", tip: "تناولي بسكويت جاف قبل النهوض من السرير", status: "normal" },
  { symptom: "تعب وإرهاق", tip: "خذي قيلولة قصيرة في النهار وتجنبي الإجهاد", status: "normal" },
  { symptom: "ألم خفيف في البطن", tip: "استريحي وراقبي — إذا اشتد استشيري الطبيبة", status: "monitor" },
  { symptom: "حرقة المعدة", tip: "تجنبي الأطعمة الحارة وارفعي وسادتك قليلًا", status: "normal" },
  { symptom: "تورم القدمين", tip: "ارفعي رجليك وشربي الماء. إذا كان مفاجئًا راجعي الطبيبة", status: "monitor" },
  { symptom: "صداع شديد", tip: "إذا كان مصحوبًا برؤية ضبابية — اتصلي بالطبيبة فورًا", status: "doctor" },
];

const STATUS_STYLE: Record<string, { bg: string; text: string; label: string }> = {
  normal: { bg: "#E8F5E9", text: "#2E7D32", label: "طبيعي" },
  monitor: { bg: "#FFF8E1", text: "#E65100", label: "راقبي" },
  doctor: { bg: "#FFEBEE", text: "#C62828", label: "طبيبة" },
};

export default function MomChangesScreen({ navigation }: P) {
  const { user } = useAuth();
  const { profile } = useProfile(user);
  const week = profile?.current_week ?? 22;

  return (
    <View style={s.container}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={s.back}>
        <View style={{flexDirection:"row-reverse",alignItems:"center",backgroundColor:"#ffffff",paddingHorizontal:16,paddingVertical:10,borderRadius:24,shadowColor:"#E8889A",shadowOffset:{width:0,height:4},shadowOpacity:0.12,shadowRadius:12,elevation:4,alignSelf:"flex-start"}}><Text style={{fontSize:18,color:"#E8889A",marginLeft:8}}>❯</Text><Text style={{fontSize:15,fontWeight:"700",color:"#4B5563"}}>رجوع</Text></View>
      </TouchableOpacity>
      <ScrollWrapper contentContainerStyle={s.content}>
        <Text style={s.title}>تغيرات الأم — الأسبوع {week} 🌸</Text>
        {SYMPTOMS.map((item, i) => {
          const st = STATUS_STYLE[item.status];
          return (
            <View key={i} style={[s.card, { backgroundColor: st.bg }]}>
              <View style={s.cardHeader}>
                <View style={[s.badge, { backgroundColor: st.text }]}>
                  <Text style={s.badgeText}>{st.label}</Text>
                </View>
                <Text style={[s.symptom, { color: st.text }]}>{item.symptom}</Text>
              </View>
              <Text style={s.tip}>{item.tip}</Text>
            </View>
          );
        })}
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
  content: { padding: 32 },
  title: { fontSize: 22, fontWeight: "700", color: theme.colors.textPrimary, textAlign: "right", marginBottom: 20 },
  card: { borderRadius: 16, padding: 18, marginBottom: 14, borderWidth: 0.5, borderColor: theme.colors.cardBorder },
  cardHeader: { flexDirection: "row", justifyContent: "flex-end", alignItems: "center", gap: 10, marginBottom: 8 },
  symptom: { fontSize: 16, fontWeight: "600", textAlign: "right" },
  badge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  badgeText: { color: "white", fontSize: 11, fontWeight: "700" },
  tip: { fontSize: 14, color: theme.colors.textPrimary, textAlign: "right", lineHeight: 22 },
});
