import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { ScrollWrapper } from "../../components/ScrollWrapper";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";

type P = { navigation: StackNavigationProp<RootStackParamList, "HospitalBag"> };

type ChecklistItem = { label: string; checked: boolean };

const MOM_BAG_INIT: ChecklistItem[] = [
  { label: "بطاقة الهوية + وثائق طبية 💳", checked: false },
  { label: "قميص رضاعة مريح (Hama) 👗", checked: false },
  { label: "أدوات النظافة (فرشاة، صابون) 🧼", checked: false },
  { label: "شاحن الهاتف 🔌", checked: false },
  { label: "نعال ومناشف 🧼", checked: false },
  { label: "ملابس داخلية للاستخدام الواحد 🩲", checked: false },
  { label: "فوط صحية كبيرة جداً 🧴", checked: false },
];

const BABY_BAG_INIT: ChecklistItem[] = [
  { label: "3-5 طقم ملابس كامل للمولود 👶", checked: false },
  { label: "حفاضات (مقاس 0-1) ومناديل 🧷", checked: false },
  { label: "بطانية دافئة للتقميط 🧶", checked: false },
  { label: "قبعة وجوارب صغيرة 🧢", checked: false },
  { label: "كرسي السيارة (Car Seat) 🚗", checked: false },
  { label: "منشفة صغيرة وناعمة 🧼", checked: false },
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
        <Text style={s.title}>حقيبة المستشفى 🧳</Text>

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
});
