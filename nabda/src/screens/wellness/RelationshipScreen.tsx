import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { ScrollWrapper } from "../../components/ScrollWrapper";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";

type RelationshipScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  "Relationship"
>;

interface Props {
  navigation: RelationshipScreenNavigationProp;
}

const partnerTips = [
  {
    trimester: "الثلث الأول (1–13)",
    emoji: "🌱",
    color: "#A8C5A0",
    tips: [
      "كن صبورًا مع التقلبات المزاجية — هي لا تتحكم فيها",
      "رافقها في أول زيارة للطبيبة",
      "خففّ من مسؤولياتها المنزلية بلا انتظار",
      "أخبرها كل يوم أنك فخور بها",
    ],
  },
  {
    trimester: "الثلث الثاني (14–27)",
    emoji: "🌸",
    color: "#E8889A",
    tips: [
      "ضع يدك على بطنها لتشعر بحركة الطفل معها",
      "شاركها في اختيار أثاث غرفة الطفل",
      "احضر معها كلاسات التحضير للولادة",
      "صوّر رحلتها — هذه اللحظات لا تعود",
    ],
  },
  {
    trimester: "الثلث الثالث (28–40)",
    emoji: "🤰",
    color: "#C084C8",
    tips: [
      "كن جاهزًا دائمًا للذهاب للمستشفى",
      "ساعدها في تجهيز حقيبة المستشفى",
      "تعلم تقنيات التنفس لمساعدتها في الولادة",
      "ذكّرها بأنها قوية وقادرة على ذلك",
    ],
  },
];

const bondingTips = [
  { emoji: "🗣️", tip: "تحدث إلى الجنين — يسمعك من الأسبوع 18!" },
  { emoji: "🎵", tip: "اقرأ له قصة أو غنّ له قبل النوم" },
  { emoji: "🤲", tip: "ضع يدك برفق على بطنها وأرسل له حبك" },
  { emoji: "📸", tip: "وثّق الرحلة معًا بصور جميلة" },
  { emoji: "💆‍♀️", tip: "دلّكها بلطف لإزالة توترها وتوترك" },
];

export default function RelationshipScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <View style={{flexDirection:"row-reverse",alignItems:"center",backgroundColor:"#ffffff",paddingHorizontal:16,paddingVertical:10,borderRadius:24,shadowColor:"#E8889A",shadowOffset:{width:0,height:4},shadowOpacity:0.12,shadowRadius:12,elevation:4,alignSelf:"flex-start"}}><Text style={{fontSize:18,color:"#E8889A",marginLeft:8}}>❯</Text><Text style={{fontSize:15,fontWeight:"700",color:"#4B5563"}}>رجوع</Text></View>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>علاقة الشريك 💑</Text>
        <Text style={styles.headerSubtitle}>
          الحمل رحلة مشتركة — كيف تجعلانها أجمل
        </Text>
      </View>

      <ScrollWrapper style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Partner tips by trimester */}
        <Text style={styles.sectionTitle}>نصائح للزوج حسب كل ثلثي</Text>
        {partnerTips.map((section) => (
          <View
            key={section.trimester}
            style={[styles.trimesterCard, { borderRightColor: section.color }]}
          >
            <View style={styles.trimesterHeader}>
              <Text style={styles.trimesterEmoji}>{section.emoji}</Text>
              <Text style={styles.trimesterTitle}>{section.trimester}</Text>
            </View>
            {section.tips.map((tip, i) => (
              <View key={i} style={styles.tipRow}>
                <Text style={styles.tipBullet}>•</Text>
                <Text style={styles.tipText}>{tip}</Text>
              </View>
            ))}
          </View>
        ))}

        {/* Bond with baby */}
        <Text style={styles.sectionTitle}>أبنِ علاقتك مع جنينك</Text>
        <View style={styles.bondCard}>
          {bondingTips.map((item, i) => (
            <View key={i} style={styles.bondRow}>
              <Text style={styles.bondEmoji}>{item.emoji}</Text>
              <Text style={styles.bondText}>{item.tip}</Text>
            </View>
          ))}
        </View>

        {/* Family message */}
        <View style={styles.familyCard}>
          <Text style={styles.familyTitle}>💌 رسالة للعائلة</Text>
          <Text style={styles.familyText}>
            أفضل هدية للأم الحامل ليست هدية مادية. إنها الحضور، الاستماع، الخدمة دون انتظار طلب. سؤال "كيف تشعرين اليوم؟" قد يغير يومها كله.
          </Text>
        </View>

        <View style={{ height: 40 }} />
      </ScrollWrapper>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  header: {
    backgroundColor: theme.colors.white,
    paddingTop: theme.spacing["3xl"],
    paddingHorizontal: theme.spacing.xl,
    paddingBottom: theme.spacing.lg,
    borderBottomLeftRadius: theme.borderRadius["2xl"],
    borderBottomRightRadius: theme.borderRadius["2xl"],
    ...theme.shadows.md,
    alignItems: "center",
  },
  backButton: { alignSelf: "flex-start", paddingBottom: theme.spacing.sm },
  backText: { color: theme.colors.textSecondary, fontSize: theme.fontSize.base },
  headerTitle: {
    fontSize: theme.fontSize["2xl"],
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.xs,
  },
  headerSubtitle: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
    textAlign: "center",
  },
  content: { flex: 1, padding: theme.spacing.xl },
  sectionTitle: {
    fontSize: theme.fontSize.xl,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.textPrimary,
    textAlign: "right",
    marginBottom: theme.spacing.md,
    marginTop: theme.spacing.lg,
  },
  trimesterCard: {
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.md,
    borderRightWidth: 4,
    ...theme.shadows.sm,
  },
  trimesterHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.md,
  },
  trimesterEmoji: { fontSize: 24 },
  trimesterTitle: {
    fontSize: theme.fontSize.base,
    fontWeight: theme.fontWeight.semiBold,
    color: theme.colors.textPrimary,
  },
  tipRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "flex-end",
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.sm,
  },
  tipBullet: { color: theme.colors.primary, fontSize: theme.fontSize.lg, marginTop: 2 },
  tipText: {
    flex: 1,
    fontSize: theme.fontSize.sm,
    color: theme.colors.textPrimary,
    textAlign: "right",
    lineHeight: 22,
  },
  bondCard: {
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.lg,
    ...theme.shadows.sm,
    marginBottom: theme.spacing.lg,
  },
  bondRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.gray100,
  },
  bondEmoji: { fontSize: 24 },
  bondText: { flex: 1, fontSize: theme.fontSize.sm, color: theme.colors.textPrimary, textAlign: "right", lineHeight: 22 },
  familyCard: {
    backgroundColor: "#EDE7F6",
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.lg,
  },
  familyTitle: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.bold,
    color: "#4A148C",
    textAlign: "right",
    marginBottom: theme.spacing.sm,
  },
  familyText: {
    fontSize: theme.fontSize.sm,
    color: "#4A148C",
    textAlign: "right",
    lineHeight: 22,
  },
});
