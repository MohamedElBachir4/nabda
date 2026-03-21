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
import { ppDepresssionSigns } from "../../data/postpartumData";

type EmotionalRecoveryNavigationProp = StackNavigationProp<RootStackParamList, "EmotionalRecovery">;
interface Props { navigation: EmotionalRecoveryNavigationProp; }

const dailyEncouragements = [
  "كل يوم تجتازينه هو دليل على قوتك 💜",
  "لا توجد أم مثالية — فقط أم تحاول وتحب 🌸",
  "البكاء لا يعني الضعف، يعني أنك تشعرين 💧",
  "طفلك لا يريد أمًا مثالية، يريد أمه أنتِ ❤️",
  "استراحة ليست كسلًا — إنها ضرورة للتعافي ☁️",
];

const todayIndex = new Date().getDay() % dailyEncouragements.length;

export default function EmotionalRecoveryScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <View style={{flexDirection:"row-reverse",alignItems:"center",backgroundColor:"#ffffff",paddingHorizontal:16,paddingVertical:10,borderRadius:24,shadowColor:"#E8889A",shadowOffset:{width:0,height:4},shadowOpacity:0.12,shadowRadius:12,elevation:4,alignSelf:"flex-start"}}><Text style={{fontSize:18,color:"#E8889A",marginLeft:8}}>❯</Text><Text style={{fontSize:15,fontWeight:"700",color:"#4B5563"}}>رجوع</Text></View>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>التعافي النفسي 💜</Text>
        <Text style={styles.headerSubtitle}>مشاعرك مهمة مثل صحتك الجسدية تمامًا</Text>
      </View>

      <ScrollWrapper style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Daily encouragement */}
        <View style={styles.encourageCard}>
          <Text style={styles.encourageEmoji}>☀️</Text>
          <Text style={styles.encourageText}>{dailyEncouragements[todayIndex]}</Text>
        </View>

        {/* Baby blues vs PPD */}
        <Text style={styles.sectionTitle}>بكاء الأيام الأولى أم اكتئاب حقيقي؟</Text>
        <View style={styles.comparisonRow}>
          <View style={[styles.compCard, { borderTopColor: "#64B5F6" }]}>
            <Text style={styles.compTitle}>🔵 كآبة البيبي (طبيعي)</Text>
            <Text style={styles.compText}>يبدأ في 3-5 أيام{"\n"}يختفي خلال أسبوعين{"\n"}حزن خفيف وتقلبات</Text>
          </View>
          <View style={[styles.compCard, { borderTopColor: "#E57373" }]}>
            <Text style={styles.compTitle}>🔴 اكتئاب ما بعد الولادة</Text>
            <Text style={styles.compText}>يستمر أكثر من أسبوعين{"\n"}يؤثر على حياتك اليومية{"\n"}يحتاج علاجًا طبيًا</Text>
          </View>
        </View>

        {/* PPD signs */}
        <Text style={[styles.sectionTitle, { marginTop: theme.spacing.lg }]}>
          علامات تستدعي طلب المساعدة
        </Text>
        <View style={styles.signsCard}>
          {ppDepresssionSigns.map((sign, i) => (
            <View key={i} style={styles.signRow}>
              <Text style={styles.signBullet}>⚠️</Text>
              <Text style={styles.signText}>{sign}</Text>
            </View>
          ))}
        </View>

        {/* Resources */}
        <View style={styles.helpCard}>
          <Text style={styles.helpTitle}>🤝 لا تترددي في طلب المساعدة</Text>
          <Text style={styles.helpText}>
            تحدثي مع طبيبتك أو مع أحد تحبينه. الاكتئاب مرض كالسكري والضغط — يُعالَج وتتعافين منه. أنتِ لست وحدك.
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
  headerTitle: { fontSize: theme.fontSize["2xl"], fontWeight: theme.fontWeight.bold, color: theme.colors.textPrimary, marginBottom: theme.spacing.xs },
  headerSubtitle: { fontSize: theme.fontSize.sm, color: theme.colors.textSecondary, textAlign: "center" },
  content: { flex: 1, padding: theme.spacing.xl },
  encourageCard: {
    backgroundColor: "#EDE7F6",
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.xl,
    alignItems: "center",
  },
  encourageEmoji: { fontSize: 40, marginBottom: theme.spacing.sm },
  encourageText: { fontSize: theme.fontSize.base, color: "#4A148C", textAlign: "center", fontWeight: theme.fontWeight.semiBold, lineHeight: 26 },
  sectionTitle: { fontSize: theme.fontSize.xl, fontWeight: theme.fontWeight.bold, color: theme.colors.textPrimary, textAlign: "right", marginBottom: theme.spacing.md },
  comparisonRow: { flexDirection: "row", gap: theme.spacing.md },
  compCard: {
    flex: 1,
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.md,
    borderTopWidth: 4,
    ...theme.shadows.sm,
  },
  compTitle: { fontSize: theme.fontSize.sm, fontWeight: theme.fontWeight.semiBold, color: theme.colors.textPrimary, textAlign: "right", marginBottom: theme.spacing.sm },
  compText: { fontSize: theme.fontSize.xs, color: theme.colors.textSecondary, textAlign: "right", lineHeight: 20 },
  signsCard: {
    backgroundColor: "#FFF3E0",
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
    borderLeftWidth: 3,
    borderLeftColor: "#FFB74D",
  },
  signRow: { flexDirection: "row", alignItems: "flex-start", justifyContent: "flex-end", gap: theme.spacing.sm, marginBottom: theme.spacing.sm },
  signBullet: { fontSize: 14, marginTop: 2 },
  signText: { flex: 1, fontSize: theme.fontSize.sm, color: "#4E342E", textAlign: "right", lineHeight: 22 },
  helpCard: {
    backgroundColor: "#E8EAF6",
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.lg,
  },
  helpTitle: { fontSize: theme.fontSize.base, fontWeight: theme.fontWeight.bold, color: "#283593", textAlign: "right", marginBottom: theme.spacing.sm },
  helpText: { fontSize: theme.fontSize.sm, color: "#283593", textAlign: "right", lineHeight: 22 },
});
