import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Platform } from "react-native";
import { ScrollWrapper } from "../../components/ScrollWrapper";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";
import { useAuth } from "../../hooks/useAuth";
import { useProfile } from "../../hooks/useProfile";

type P = { navigation: StackNavigationProp<RootStackParamList, "DailyTips"> };

const TIPS: Record<number, { emoji: string; category: string; tip: string }> = {};
// Fill with generic tips per trimester
for (let w = 1; w <= 40; w++) {
  if (w <= 13) TIPS[w] = { emoji: "💧", category: "ترطيب", tip: `الأسبوع ${w}: اشربي 8 أكواب ماء يوميًا. الكافيين يجب أن لا يتجاوز 200مغ. الفيتامينات قبل الولادة مهمة جدًا الآن.` };
  else if (w <= 26) TIPS[w] = { emoji: "🥗", category: "تغذية", tip: `الأسبوع ${w}: ركّزي على الكالسيوم والحديد. جربي 5 حصص فواكه وخضروات. تجنبي الجبن غير المبستر.` };
  else TIPS[w] = { emoji: "🧘‍♀️", category: "استعداد", tip: `الأسبوع ${w}: تمارين الكيجل مفيدة جدًا الآن. نامي على جانبك الأيسر. راحتك أولوية.` };
}

export default function DailyTipsScreen({ navigation }: P) {
  const { user } = useAuth();
  const { profile } = useProfile(user);
  const week = profile?.current_week ?? 22;
  const tip = TIPS[week] ?? TIPS[22];

  return (
    <View style={s.container}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={s.back}>
        <View style={{flexDirection:"row-reverse",alignItems:"center",backgroundColor:"#ffffff",paddingHorizontal:16,paddingVertical:10,borderRadius:24,shadowColor:"#E8889A",shadowOffset:{width:0,height:4},shadowOpacity:0.12,shadowRadius:12,elevation:4,alignSelf:"flex-start"}}><Text style={{fontSize:18,color:"#E8889A",marginLeft:8}}>❯</Text><Text style={{fontSize:15,fontWeight:"700",color:"#4B5563"}}>رجوع</Text></View>
      </TouchableOpacity>
      <ScrollWrapper contentContainerStyle={s.content}>
        <Text style={s.title}>نصيحة اليوم 💡</Text>
        <View style={s.bigCard}>
          <Text style={s.bigEmoji}>{tip.emoji}</Text>
          <View style={s.tag}><Text style={s.tagTxt}>{tip.category}</Text></View>
          <Text style={s.tipText}>{tip.tip}</Text>
        </View>
        <View style={s.weekChip}><Text style={s.weekChipTxt}>الأسبوع {week} من 40</Text></View>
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
  title: { fontSize: 22, fontWeight: "700", color: theme.colors.textPrimary, textAlign: "right", marginBottom: 24 },
  bigCard: { backgroundColor: theme.colors.white, borderRadius: 24, borderWidth: 0.5, borderColor: theme.colors.cardBorder, padding: 32, alignItems: "center", shadowColor: "#E8889A", shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.1, shadowRadius: 20, elevation: 4 },
  bigEmoji: { fontSize: 72, marginBottom: 20 },
  tag: { backgroundColor: theme.colors.primaryLight, paddingHorizontal: 16, paddingVertical: 5, borderRadius: 20, marginBottom: 16 },
  tagTxt: { color: theme.colors.primary, fontSize: 12, fontWeight: "600" },
  tipText: { fontSize: 17, color: theme.colors.textPrimary, textAlign: "right", lineHeight: 29 },
  weekChip: { marginTop: 16, alignItems: "flex-end" },
  weekChipTxt: { fontSize: 12, color: theme.colors.textSecondary },
});
