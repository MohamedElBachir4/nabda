import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Platform } from "react-native";
import { ScrollWrapper } from "../../components/ScrollWrapper";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";

type P = { navigation: StackNavigationProp<RootStackParamList, "DangerSigns"> };

const SIGNS = [
  { sign: "نزيف مهبلي شديد", action: "اتصلي بالإسعاف فورًا أو اذهبي لأقرب طوارئ" },
  { sign: "ألم شديد في البطن لا يهدأ", action: "اتصلي بالطبيبة فورًا — يشبه انفجار الزائدة" },
  { sign: "الحركة توقفت أكثر من 12 ساعة", action: "حاولي حركة الجنين (عصير + استلقاء). إن لم تستجب — طوارئ" },
  { sign: "صداع شديد مع رؤية ضبابية", action: "قد يكون تسمم الحمل — اذهبي لطوارئ الآن" },
  { sign: "حمى أعلى من 38 درجة", action: "اتصلي بالطبيبة — الحمى خطر في الحمل" },
  { sign: "تسرب سائل شفاف باستمرار", action: "قد يكون السائل الأمنيوسي — اذهبي للمستشفى" },
  { sign: "ألم في الصدر أو صعوبة تنفس", action: "اتصلي بالإسعاف — لا تتهاوني" },
];

export default function DangerSignsScreen({ navigation }: P) {
  return (
    <View style={s.container}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={s.back}>
        <View style={{flexDirection:"row-reverse",alignItems:"center",backgroundColor:"#ffffff",paddingHorizontal:16,paddingVertical:10,borderRadius:24,shadowColor:"#E8889A",shadowOffset:{width:0,height:4},shadowOpacity:0.12,shadowRadius:12,elevation:4,alignSelf:"flex-start"}}><Text style={{fontSize:18,color:"#E8889A",marginLeft:8}}>❯</Text><Text style={{fontSize:15,fontWeight:"700",color:"#4B5563"}}>رجوع</Text></View>
      </TouchableOpacity>
      <ScrollWrapper contentContainerStyle={s.content}>
        <Text style={s.title}>علامات الخطر ⚠️</Text>
        <Text style={s.sub}>اضغطي على أي علامة لمعرفة ما يجب فعله الآن</Text>
        {SIGNS.map((item, i) => (
          <View key={i} style={s.card}>
            <Text style={s.signText}>🚨 {item.sign}</Text>
            <View style={s.actionBox}>
              <Text style={s.actionText}>📌 {item.action}</Text>
            </View>
          </View>
        ))}
        <TouchableOpacity style={s.emergencyBtn}>
          <Text style={s.emergencyTxt}>📞 اتصلي بالطوارئ: 15</Text>
        </TouchableOpacity>
        <View style={{ height: 40 }} />
      </ScrollWrapper>
    </View>
  );
}

const s = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#FFF5F5", 
    paddingTop: 64,
    ...(Platform.OS === "web" ? { height: "100%" as any } : {}),
  },
  back: { paddingHorizontal: 32, marginBottom: 8 },
  backTxt: { fontSize: 13, color: theme.colors.textSecondary },
  content: { padding: 32 },
  title: { fontSize: 22, fontWeight: "700", color: "#C62828", textAlign: "right", marginBottom: 6 },
  sub: { fontSize: 14, color: theme.colors.textSecondary, textAlign: "right", marginBottom: 20 },
  card: { backgroundColor: "#FFEBEE", borderRadius: 16, borderWidth: 1, borderColor: "#FFCDD2", padding: 18, marginBottom: 14 },
  signText: { fontSize: 16, fontWeight: "700", color: "#C62828", textAlign: "right", marginBottom: 10 },
  actionBox: { backgroundColor: "rgba(255,255,255,0.7)", borderRadius: 10, padding: 12 },
  actionText: { fontSize: 14, color: "#B71C1C", textAlign: "right", lineHeight: 22 },
  emergencyBtn: { backgroundColor: theme.colors.danger, borderRadius: 16, paddingVertical: 18, alignItems: "center", marginTop: 8, shadowColor: theme.colors.danger, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.4, shadowRadius: 12, elevation: 6 },
  emergencyTxt: { color: "white", fontSize: 18, fontWeight: "700" },
});
