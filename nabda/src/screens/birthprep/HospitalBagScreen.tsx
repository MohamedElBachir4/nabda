import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { ScrollWrapper } from "../../components/ScrollWrapper";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";

type P = { navigation: StackNavigationProp<RootStackParamList, "HospitalBag"> };

type ChecklistItem = { label: string; checked: boolean };

const MOM_BAG_INIT: ChecklistItem[] = [
  { label: "المفروشات (غطاء السرير + غطاء + وسادة) 🛏️", checked: false },
  { label: "فوطة صحية + 2 حفاظات كبيرة للأم 🩸", checked: false },
  { label: "ملابس داخلية 🩲", checked: false },
  { label: "بيجاما تساعد في الرضاعة 👗", checked: false },
  { label: "مستلزمات العناية: فرشاة أسنان + معجون + صابون .. إلخ 🪥", checked: false },
  { label: "منشفة 🧖‍♀️", checked: false },
  { label: "فوطة قطنية أو قطعة قماش نظيفة ومعقمة لمسح الطفل �", checked: false },
  { label: "شاحن الهاتف 🔌", checked: false },
  { label: "الدفتر العائلي �", checked: false },
  { label: "الدفتر الصحي 📗", checked: false },
  { label: "بطاقة التعريف الوطنية 🪪", checked: false },
];

const BABY_BAG_INIT: ChecklistItem[] = [
  { label: "المفروشات: بساط + غطاء (الوسادة ممنوعة) 🧶", checked: false },
  { label: "حفاظات رقم 1 �", checked: false },
  { label: "La biberon 🍼", checked: false },
  { label: "Deux carrés blancs + خيط القماطة 🤍", checked: false },
  { label: "La serviette en coton + les moufles et les sachettes 🧤", checked: false },
];

export default function HospitalBagScreen({ navigation }: P) {
  const [momItems, setMomItems] = useState(MOM_BAG_INIT);
  const [babyItems, setBabyItems] = useState(BABY_BAG_INIT);

  const toggle = (
    list: ChecklistItem[],
    setList: (l: ChecklistItem[]) => void,
    index: number,
  ) => {
    const updated = list.map((item, i) =>
      i === index ? { ...item, checked: !item.checked } : item,
    );
    setList(updated);
  };

  const packed = (list: ChecklistItem[]) => list.filter((i) => i.checked).length;

  return (
    <View style={s.container}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={s.back}>
        <View style={{flexDirection:"row-reverse",alignItems:"center",backgroundColor:"#ffffff",paddingHorizontal:16,paddingVertical:10,borderRadius:24,shadowColor:"#E8889A",shadowOffset:{width:0,height:4},shadowOpacity:0.12,shadowRadius:12,elevation:4,alignSelf:"flex-start"}}><Text style={{fontSize:18,color:"#E8889A",marginLeft:8}}>❯</Text><Text style={{fontSize:15,fontWeight:"700",color:"#4B5563"}}>رجوع</Text></View>
      </TouchableOpacity>
      <ScrollWrapper contentContainerStyle={s.content}>
        <Text style={s.title}>حقيبة الولادة 🧳</Text>

        {/* Mom's bag */}
        <View style={s.section}>
          <View style={s.sectionHeader}>
            <Text style={s.progress}>
              {packed(momItems)}/{momItems.length} مجهّز
            </Text>
            <Text style={s.sectionTitle}>👩 حقيبة الأم</Text>
          </View>
          {momItems.map((item, i) => (
            <TouchableOpacity
              key={i}
              style={s.row}
              onPress={() => toggle(momItems, setMomItems, i)}
              activeOpacity={0.75}
            >
              <View style={[s.checkbox, item.checked && s.checkboxDone]}>
                {item.checked && <Text style={s.checkmark}>✓</Text>}
              </View>
              <Text style={[s.rowLabel, item.checked && s.rowLabelDone]}>
                {item.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Baby's bag */}
        <View style={s.section}>
          <View style={s.sectionHeader}>
            <Text style={s.progress}>
              {packed(babyItems)}/{babyItems.length} مجهّز
            </Text>
            <Text style={s.sectionTitle}>👶 حقيبة الطفل</Text>
          </View>
          {babyItems.map((item, i) => (
            <TouchableOpacity
              key={i}
              style={s.row}
              onPress={() => toggle(babyItems, setBabyItems, i)}
              activeOpacity={0.75}
            >
              <View style={[s.checkbox, item.checked && s.checkboxDone]}>
                {item.checked && <Text style={s.checkmark}>✓</Text>}
              </View>
              <Text style={[s.rowLabel, item.checked && s.rowLabelDone]}>
                {item.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Baby Clothes Tips */}
        <View style={s.tipsSection}>
          <Text style={s.tipsTitle}>💡 نصائح لملابس البيبي:</Text>
          <Text style={s.tipText}>• اختاري ملابس قطنية، مريحة وخالية من العقاش لراحة طفلك.</Text>
          <Text style={s.tipText}>• إذا احترتِ كم قطعة تلبسين الطفل، أضيفي قطعة واحدة على ما ترتدينه.</Text>
          <Text style={s.tipText}>• القبعة (le bonnet) ضرورية في كل الجو لأن حرارة الطفل تنخفض بعد الولادة وتبدأ من الرأس.</Text>
          <Text style={s.tipText}>• القفازات (les mouffles) والجوارب (les sokettes) إذا كانت البدلة بدون قدمين، ضروريان لأن أطراف الطفل تبرد بسرعة.</Text>
          
          <Text style={s.seasonTitle}>❄️ في الشتاء:</Text>
          <Text style={s.tipText}>- بدلة كاملة (Grenouillère)</Text>
          <Text style={s.tipText}>- قميص داخلي بأكمام طويلة (tricot de peau manches longues)</Text>
          <Text style={s.tipText}>- قميص داخلي يغطي الجزء السفلي (Body culotte avec manches longues)</Text>
          <Text style={s.tipText}>- سروال داخلي</Text>

          <Text style={s.seasonTitle}>☀️ في الصيف:</Text>
          <Text style={s.tipText}>- بدلة كاملة (Grenouillère)</Text>
          <Text style={s.tipText}>- قميص داخلي بدون أكمام (tricot de peau)</Text>

          <Text style={s.seasonTitle}>🌸 في الربيع والخريف:</Text>
          <Text style={s.tipText}>- بدلة كاملة (Grenouillère)</Text>
          <Text style={s.tipText}>- قميص داخلي بدون أكمام (tricot de peau)</Text>
          <Text style={s.tipText}>- قميص داخلي بأكمام طويلة يغطي الجزء السفلي (Body culotte avec manches longues)</Text>
        </View>
        <View style={{ height: 40 }} />
      </ScrollWrapper>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background, paddingTop: 64 },
  back: { paddingHorizontal: 32, marginBottom: 8 },
  backTxt: { fontSize: 13, color: theme.colors.textSecondary },
  content: { padding: 32 },
  title: { fontSize: 22, fontWeight: "700", color: theme.colors.textPrimary, textAlign: "right", marginBottom: 24 },
  section: { backgroundColor: theme.colors.white, borderRadius: 20, borderWidth: 0.5, borderColor: theme.colors.cardBorder, padding: 20, marginBottom: 20, shadowColor: "#E8889A", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.07, shadowRadius: 12, elevation: 2 },
  sectionHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 16 },
  sectionTitle: { fontSize: 17, fontWeight: "700", color: theme.colors.textPrimary },
  progress: { fontSize: 13, color: theme.colors.primary, fontWeight: "600" },
  row: { flexDirection: "row", alignItems: "center", paddingVertical: 12, borderBottomWidth: 0.5, borderBottomColor: theme.colors.gray200 },
  rowLabel: { flex: 1, fontSize: 15, color: theme.colors.textPrimary, textAlign: "right", marginRight: 12 },
  rowLabelDone: { textDecorationLine: "line-through", color: theme.colors.textLight },
  checkbox: { width: 24, height: 24, borderRadius: 8, borderWidth: 1.5, borderColor: theme.colors.gray400, justifyContent: "center", alignItems: "center" },
  checkboxDone: { backgroundColor: theme.colors.success, borderColor: theme.colors.success },
  checkmark: { color: "white", fontSize: 13, fontWeight: "700" },
  tipsSection: { backgroundColor: theme.colors.primaryLight + "40", borderRadius: 20, padding: 20, marginBottom: 20 },
  tipsTitle: { fontSize: 17, fontWeight: "bold", color: theme.colors.primary, marginBottom: 12, textAlign: "right" },
  tipText: { fontSize: 14, color: theme.colors.textPrimary, textAlign: "right", marginBottom: 8, lineHeight: 22 },
  seasonTitle: { fontSize: 15, fontWeight: "bold", color: theme.colors.primary, textAlign: "right", marginTop: 12, marginBottom: 8 },
});
