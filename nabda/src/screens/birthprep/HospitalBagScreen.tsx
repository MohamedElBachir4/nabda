import React, { useCallback, useEffect, useRef, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator } from "react-native";
import { PageTemplate } from "../../components/PageTemplate";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";
import { loadData, saveData, STORAGE_KEYS } from "../../utils/storage";

type P = { navigation: StackNavigationProp<RootStackParamList, "HospitalBag"> };

type ChecklistItem = { label: string; checked: boolean };

type SavedBag = {
  mom: boolean[];
  baby: boolean[];
};

const MOM_LABELS = [
  "المفروشات (غطاء السرير + غطاء + وسادة) 🛏️",
  "فوطة صحية + 2 حفاظات كبيرة للأم 🩸",
  "ملابس داخلية 🩲",
  "بيجاما تساعد في الرضاعة 👗",
  "مستلزمات العناية: فرشاة أسنان + معجون + صابون .. إلخ 🪥",
  "منشفة 🧖‍♀️",
  "فوطة قطنية أو قطعة قماش نظيفة ومعقمة لمسح الطفل 🤍",
  "شاحن الهاتف 🔌",
  "الدفتر العائلي 📘",
  "الدفتر الصحي 📗",
  "بطاقة التعريف الوطنية 🪪",
];

const BABY_LABELS = [
  "المفروشات: بساط + غطاء (الوسادة ممنوعة) 🧶",
  "حفاظات رقم 1 🧷",
  "رضاعة (La biberon) 🍼",
  "قطعتين قماش أبيض + خيط القماطة 🤍",
  "منشفة قطنية + قفازات وجوارب 🧤",
];

function buildList(labels: string[], checked: boolean[] = []): ChecklistItem[] {
  return labels.map((label, i) => ({
    label,
    checked: Boolean(checked[i]),
  }));
}

export default function HospitalBagScreen({ navigation }: P) {
  const [momItems, setMomItems] = useState(() => buildList(MOM_LABELS));
  const [babyItems, setBabyItems] = useState(() => buildList(BABY_LABELS));
  const [loading, setLoading] = useState(true);
  const momRef = useRef(momItems);
  const babyRef = useRef(babyItems);

  useEffect(() => {
    momRef.current = momItems;
  }, [momItems]);
  useEffect(() => {
    babyRef.current = babyItems;
  }, [babyItems]);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const saved = await loadData<SavedBag>(STORAGE_KEYS.HOSPITAL_BAG);
        if (!alive || !saved) return;
        const mom = buildList(MOM_LABELS, saved.mom ?? []);
        const baby = buildList(BABY_LABELS, saved.baby ?? []);
        setMomItems(mom);
        setBabyItems(baby);
        momRef.current = mom;
        babyRef.current = baby;
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  const persist = useCallback(async (mom: ChecklistItem[], baby: ChecklistItem[]) => {
    await saveData<SavedBag>(STORAGE_KEYS.HOSPITAL_BAG, {
      mom: mom.map((i) => i.checked),
      baby: baby.map((i) => i.checked),
    });
  }, []);

  const toggleMom = (index: number) => {
    const updated = momRef.current.map((item, i) =>
      i === index ? { ...item, checked: !item.checked } : item,
    );
    momRef.current = updated;
    setMomItems(updated);
    persist(updated, babyRef.current).catch(() => undefined);
  };

  const toggleBaby = (index: number) => {
    const updated = babyRef.current.map((item, i) =>
      i === index ? { ...item, checked: !item.checked } : item,
    );
    babyRef.current = updated;
    setBabyItems(updated);
    persist(momRef.current, updated).catch(() => undefined);
  };

  const packed = (list: ChecklistItem[]) => list.filter((i) => i.checked).length;

  return (
    <PageTemplate
      title="حقيبة الولادة"
      subtitle="تحديداتكِ تُحفظ تلقائيًا على هذا الجهاز"
      kicker="نَبضة"
      onBack={() => navigation.goBack()}
    >
      {loading ? (
        <ActivityIndicator color={theme.colors.primary} style={{ marginVertical: 24 }} />
      ) : (
        <>
          <View style={s.section}>
            <View style={s.sectionHeader}>
              <Text style={s.progress}>
                {packed(momItems)}/{momItems.length} مجهّز
              </Text>
              <Text style={s.sectionTitle}>حقيبة الأم</Text>
            </View>
            {momItems.map((item, i) => (
              <TouchableOpacity
                key={`mom-${i}`}
                style={s.row}
                onPress={() => toggleMom(i)}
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

          <View style={s.section}>
            <View style={s.sectionHeader}>
              <Text style={s.progress}>
                {packed(babyItems)}/{babyItems.length} مجهّز
              </Text>
              <Text style={s.sectionTitle}>حقيبة الطفل</Text>
            </View>
            {babyItems.map((item, i) => (
              <TouchableOpacity
                key={`baby-${i}`}
                style={s.row}
                onPress={() => toggleBaby(i)}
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
        </>
      )}

      <View style={s.tipsSection}>
        <Text style={s.tipsTitle}>نصائح لملابس البيبي:</Text>
        <Text style={s.tipText}>• اختاري ملابس قطنية، مريحة وخالية من العقاش لراحة طفلك.</Text>
        <Text style={s.tipText}>• إذا احترتِ كم قطعة تلبسين الطفل، أضيفي قطعة واحدة على ما ترتدينه.</Text>
        <Text style={s.tipText}>• القبعة ضرورية في كل الجو لأن حرارة الطفل تنخفض بعد الولادة وتبدأ من الرأس.</Text>
        <Text style={s.tipText}>• القفازات والجوارب ضروريان إذا كانت البدلة بدون قدمين، لأن أطراف الطفل تبرد بسرعة.</Text>

        <Text style={s.seasonTitle}>في الشتاء:</Text>
        <Text style={s.tipText}>- بدلة كاملة (Grenouillère)</Text>
        <Text style={s.tipText}>- قميص داخلي بأكمام طويلة</Text>
        <Text style={s.tipText}>- قميص داخلي يغطي الجزء السفلي بأكمام طويلة</Text>
        <Text style={s.tipText}>- سروال داخلي</Text>

        <Text style={s.seasonTitle}>في الصيف:</Text>
        <Text style={s.tipText}>- بدلة كاملة (Grenouillère)</Text>
        <Text style={s.tipText}>- قميص داخلي بدون أكمام</Text>

        <Text style={s.seasonTitle}>في الربيع والخريف:</Text>
        <Text style={s.tipText}>- بدلة كاملة (Grenouillère)</Text>
        <Text style={s.tipText}>- قميص داخلي بدون أكمام</Text>
        <Text style={s.tipText}>- قميص داخلي بأكمام طويلة يغطي الجزء السفلي</Text>
      </View>
    </PageTemplate>
  );
}

const s = StyleSheet.create({
  section: {
    backgroundColor: theme.colors.white,
    borderRadius: 20,
    borderWidth: 0.5,
    borderColor: theme.colors.cardBorder,
    padding: 20,
    marginBottom: 20,
    shadowColor: "#E11D48",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.07,
    shadowRadius: 12,
    elevation: 2,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionTitle: { fontSize: 17, fontWeight: "700", color: theme.colors.textPrimary },
  progress: { fontSize: 13, color: theme.colors.primary, fontWeight: "600" },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: theme.colors.gray200,
  },
  rowLabel: {
    flex: 1,
    fontSize: 15,
    color: theme.colors.textPrimary,
    textAlign: "right",
    marginRight: 12,
  },
  rowLabelDone: { textDecorationLine: "line-through", color: theme.colors.textLight },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: theme.colors.gray400,
    justifyContent: "center",
    alignItems: "center",
  },
  checkboxDone: { backgroundColor: theme.colors.success, borderColor: theme.colors.success },
  checkmark: { color: "white", fontSize: 13, fontWeight: "700" },
  tipsSection: {
    backgroundColor: theme.colors.primaryLight + "40",
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
  },
  tipsTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: theme.colors.primary,
    marginBottom: 12,
    textAlign: "right",
  },
  tipText: {
    fontSize: 14,
    color: theme.colors.textPrimary,
    textAlign: "right",
    marginBottom: 8,
    lineHeight: 22,
  },
  seasonTitle: {
    fontSize: 15,
    fontWeight: "bold",
    color: theme.colors.primary,
    textAlign: "right",
    marginTop: 12,
    marginBottom: 8,
  },
});
