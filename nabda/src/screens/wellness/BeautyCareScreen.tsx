import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
} from "react-native";
import { ScrollWrapper } from "../../components/ScrollWrapper";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";
import { beautyTips } from "../../data/wellnessData";

type BeautyCareScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  "BeautyCare"
>;

interface Props {
  navigation: BeautyCareScreenNavigationProp;
}

export default function BeautyCareScreen({ navigation }: Props) {
  const safeTips = beautyTips.filter((t) => t.isSafe);
  const avoidTips = beautyTips.filter((t) => !t.isSafe);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <View style={{flexDirection:"row-reverse",alignItems:"center",backgroundColor:"#ffffff",paddingHorizontal:16,paddingVertical:10,borderRadius:24,shadowColor:"#E8889A",shadowOffset:{width:0,height:4},shadowOpacity:0.12,shadowRadius:12,elevation:4,alignSelf:"flex-start"}}><Text style={{fontSize:18,color:"#E8889A",marginLeft:8}}>❯</Text><Text style={{fontSize:15,fontWeight:"700",color:"#4B5563"}}>رجوع</Text></View>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>الجمال والعناية 💄</Text>
        <Text style={styles.headerSubtitle}>
          ابقي جميلة بأمان طوال رحلة حملك
        </Text>
      </View>

      <ScrollWrapper style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.infoCard}>
          <Text style={styles.infoText}>
            ✨ كثير من منتجات التجميل آمنة أثناء الحمل — ابقي متألقة مع الاختيار الصحيح
          </Text>
        </View>

        <Text style={styles.sectionTitle}>✅ آمن ومُوصى به</Text>
        {safeTips.map((tip) => (
          <View key={tip.id} style={[styles.tipCard, styles.safeTipCard]}>
            <View style={styles.tipHeader}>
              <Text style={styles.tipEmoji}>{tip.emoji}</Text>
              <View style={styles.safeBadge}>
                <Text style={styles.safeBadgeText}>آمن ✓</Text>
              </View>
            </View>
            <Text style={styles.tipTitle}>{tip.title}</Text>
            <Text style={styles.tipContent}>{tip.content}</Text>
          </View>
        ))}

        <Text style={[styles.sectionTitle, { marginTop: theme.spacing.lg }]}>
          ⚠️ تجنبي هذه المنتجات
        </Text>
        {avoidTips.map((tip) => (
          <View key={tip.id} style={[styles.tipCard, styles.avoidTipCard]}>
            <View style={styles.tipHeader}>
              <Text style={styles.tipEmoji}>{tip.emoji}</Text>
              <View style={styles.dangerBadge}>
                <Text style={styles.dangerBadgeText}>تجنبي</Text>
              </View>
            </View>
            <Text style={styles.tipTitle}>{tip.title}</Text>
            <Text style={styles.tipContent}>{tip.content}</Text>
          </View>
        ))}

        <View style={styles.doctorNote}>
          <Text style={styles.doctorNoteText}>
            🩺 دائمًا استشيري طبيبتك قبل استخدام أي منتج جديد خاصة في الثلث الأول
          </Text>
        </View>

        <View style={{ height: 40 }} />
      </ScrollWrapper>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: theme.colors.background,
    ...(Platform.OS === "web" ? { height: "100%" as any } : {}),
  },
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
  infoCard: {
    backgroundColor: theme.colors.primaryLight,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.lg,
  },
  infoText: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.primaryDark,
    textAlign: "center",
    lineHeight: 22,
    fontWeight: theme.fontWeight.medium,
  },
  sectionTitle: {
    fontSize: theme.fontSize.xl,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.textPrimary,
    textAlign: "right",
    marginBottom: theme.spacing.md,
  },
  tipCard: {
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
    ...theme.shadows.sm,
  },
  safeTipCard: { borderLeftWidth: 3, borderLeftColor: "#81C784" },
  avoidTipCard: { borderLeftWidth: 3, borderLeftColor: "#E57373" },
  tipHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: theme.spacing.sm,
  },
  tipEmoji: { fontSize: 28 },
  safeBadge: {
    backgroundColor: "#E8F5E9",
    paddingVertical: 3,
    paddingHorizontal: theme.spacing.sm,
    borderRadius: theme.borderRadius.md,
  },
  safeBadgeText: { fontSize: theme.fontSize.xs, color: "#2E7D32", fontWeight: theme.fontWeight.semiBold },
  dangerBadge: {
    backgroundColor: "#FFEBEE",
    paddingVertical: 3,
    paddingHorizontal: theme.spacing.sm,
    borderRadius: theme.borderRadius.md,
  },
  dangerBadgeText: { fontSize: theme.fontSize.xs, color: "#C62828", fontWeight: theme.fontWeight.semiBold },
  tipTitle: {
    fontSize: theme.fontSize.base,
    fontWeight: theme.fontWeight.semiBold,
    color: theme.colors.textPrimary,
    textAlign: "right",
    marginBottom: theme.spacing.xs,
  },
  tipContent: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
    textAlign: "right",
    lineHeight: 22,
  },
  doctorNote: {
    backgroundColor: "#E3F2FD",
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.md,
    marginTop: theme.spacing.sm,
  },
  doctorNoteText: {
    fontSize: theme.fontSize.sm,
    color: "#1565C0",
    textAlign: "center",
    lineHeight: 22,
  },
});
