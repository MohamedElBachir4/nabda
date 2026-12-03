import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { PageTemplate } from "../../components/PageTemplate";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";

type BabyFirstDaysNavigationProp = StackNavigationProp<RootStackParamList, "BabyFirstDays">;
interface Props { navigation: BabyFirstDaysNavigationProp; }

const guides = [
  {
    id: "cord",
    title: "العناية بالحبل السري",
    emoji: "🩹",
    steps: [
      "نظّفي المنطقة يوميًا بمحلول الكلورهيكسيدين أو اتركيها تجف طبيعيًا",
      "لا تضمّدي الحبل — اتركيه في الهواء",
      "تجنبي تغطيته بالحفاضة",
      "يسقط وحده خلال 7-14 يومًا — لا تشدّيه",
      "راجعي الطبيبة إذا ظهر احمرار أو رائحة",
    ],
  },
  {
    id: "diaper",
    title: "تغيير الحفاضة",
    emoji: "🍼",
    steps: [
      "غيّري كل 2-3 ساعات أو فور التبليل",
      "نظّفي من الأمام للخلف دائمًا (بنات خاصة)",
      "استخدمي مناديل دافئة لطيفة",
      "دعي الجلد يتنفس بضع دقائق قبل الحفاضة الجديدة",
      "ضعي كريم مانع للطفح عند الحاجة",
    ],
  },
  {
    id: "sleep",
    title: "النوم والتغذية",
    emoji: "😴",
    steps: [
      "حديثو الولادة ينامون 16-17 ساعة يوميًا",
      "يستيقظون كل 2-3 ساعات للرضاعة",
      "ضعيه على ظهره دائمًا للنوم — ليس على بطنه",
      "تجنبي الوسائد والألحفة الثقيلة في السرير",
      "النوم بالتناوب مع الزوج يُخفف الإرهاق",
    ],
  },
  {
    id: "colic",
    title: "الكوليك والبكاء",
    emoji: "😭",
    steps: [
      "الكوليك يبدأ عادة في الأسبوع 2-3 ويتحسن في الشهر 3",
      "أمسكيه عموديًا ودلّكي ظهره بلطف",
      "دعيه يأخذ هواءً بعد كل رضعة (تجشؤ)",
      "الأصوات البيضاء تهدّئه: صوت مروحة، ماء",
      "تحرّكي معه ببطء — الحركة الإيقاعية مهدّئة",
    ],
  },
  {
    id: "bath",
    title: "أول حمام للمولود",
    emoji: "🛁",
    steps: [
      "انتظري سقوط الحبل السري أولًا",
      "ماء دافئ (37 درجة) — اختبري بمرفقك",
      "اعقلي رأسه جيدًا طوال الوقت",
      "استخدمي صابون لطيف خاص بالأطفال",
      "دافئيه بالمنشفة فورًا بعد الانتهاء",
    ],
  },
];

export default function BabyFirstDaysScreen({ navigation }: Props) {
  const [expandedId, setExpandedId] = useState<string | null>("cord");

  return (
    <PageTemplate
      title="رعاية المولود الأولى"
      subtitle="دليل خطوة بخطوة لأيامك الأولى"
      kicker="نَبضة"
      onBack={() => navigation.goBack()}
    >
      <View style={styles.encourageCard}>
        <Text style={styles.encourageText}>
          🌟 {'"'}كل أم تتعلم تدريجيًا — لا أحد يولد خبيرة من اليوم الأول{'"'}
        </Text>
      </View>

      {guides.map((guide) => {
        const isExpanded = expandedId === guide.id;
        return (
          <View key={guide.id} style={styles.guideCard}>
            <TouchableOpacity
              style={styles.guideHeader}
              onPress={() => setExpandedId(isExpanded ? null : guide.id)}
              activeOpacity={0.75}
            >
              <Text style={styles.guideEmoji}>{guide.emoji}</Text>
              <Text style={styles.guideTitle}>{guide.title}</Text>
              <Text style={styles.chevron}>{isExpanded ? "▲" : "▼"}</Text>
            </TouchableOpacity>
            {isExpanded && (
              <View style={styles.stepsList}>
                {guide.steps.map((step, i) => (
                  <View key={i} style={styles.stepRow}>
                    <View style={styles.stepNumber}>
                      <Text style={styles.stepNumberText}>{i + 1}</Text>
                    </View>
                    <Text style={styles.stepText}>{step}</Text>
                  </View>
                ))}
              </View>
            )}
          </View>
        );
      })}

      <View style={styles.warningCard}>
        <Text style={styles.warningTitle}>🚨 اتصلي بالطبيبة فورًا إذا:</Text>
        <Text style={styles.warningText}>
          • اصفرار الجلد أو العينين (يرقان){"\n"}
          • تنفس سريع أو صعوبة في التنفس{"\n"}
          • عدم التبول أكثر من 8 ساعات{"\n"}
          • حرارة أكثر من 38 درجة في أقل من 3 أشهر{"\n"}
          • بكاء مختلف وصعب التهدئة
        </Text>
      </View>
    </PageTemplate>
  );
}

const styles = StyleSheet.create({
  encourageCard: {
    backgroundColor: "#FFF8E1",
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.lg,
    borderLeftWidth: 3,
    borderLeftColor: "#FFD54F",
  },
  encourageText: { fontSize: theme.fontSize.sm, color: "#F57F17", textAlign: "right", lineHeight: 22, fontWeight: theme.fontWeight.medium },
  guideCard: {
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.xl,
    marginBottom: theme.spacing.md,
    overflow: "hidden",
    ...theme.shadows.sm,
  },
  guideHeader: {
    flexDirection: "row",
    alignItems: "center",
    padding: theme.spacing.md,
    gap: theme.spacing.md,
  },
  guideEmoji: { fontSize: 28 },
  guideTitle: { flex: 1, fontSize: theme.fontSize.base, fontWeight: theme.fontWeight.semiBold, color: theme.colors.textPrimary, textAlign: "right" },
  chevron: { fontSize: 14, color: theme.colors.textLight },
  stepsList: { paddingHorizontal: theme.spacing.md, paddingBottom: theme.spacing.md, borderTopWidth: 1, borderTopColor: theme.colors.gray100 },
  stepRow: { flexDirection: "row", alignItems: "flex-start", gap: theme.spacing.sm, paddingTop: theme.spacing.sm },
  stepNumber: {
    width: 24, height: 24, borderRadius: 12,
    backgroundColor: theme.colors.primary,
    justifyContent: "center", alignItems: "center",
    marginTop: 1, flexShrink: 0,
  },
  stepNumberText: { color: theme.colors.white, fontSize: 12, fontWeight: theme.fontWeight.bold },
  stepText: { flex: 1, fontSize: theme.fontSize.sm, color: theme.colors.textPrimary, textAlign: "right", lineHeight: 22 },
  warningCard: {
    backgroundColor: "#FFEBEE",
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.lg,
    marginTop: theme.spacing.sm,
    borderLeftWidth: 4,
    borderLeftColor: "#E57373",
  },
  warningTitle: { fontSize: theme.fontSize.base, fontWeight: theme.fontWeight.bold, color: "#C62828", textAlign: "right", marginBottom: theme.spacing.sm },
  warningText: { fontSize: theme.fontSize.sm, color: "#B71C1C", textAlign: "right", lineHeight: 24 },
});
