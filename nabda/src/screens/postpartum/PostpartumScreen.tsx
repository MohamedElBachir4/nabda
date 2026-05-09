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
import { postpartumSections } from "../../data/postpartumData";

type PostpartumScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  "Postpartum"
>;

interface Props {
  navigation: PostpartumScreenNavigationProp;
}

export default function PostpartumScreen({ navigation }: Props) {
  const screenMap: Record<string, keyof RootStackParamList> = {
    PhysicalRecovery: "PhysicalRecovery",
    EmotionalRecovery: "EmotionalRecovery",
    Breastfeeding: "Breastfeeding",
    BabyCare: "BabyCare",
    PostpartumNutrition: "PostpartumNutrition",
    VisitSchedule: "VisitSchedule",
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <View style={{flexDirection:"row-reverse",alignItems:"center",backgroundColor:"#ffffff",paddingHorizontal:16,paddingVertical:10,borderRadius:24,shadowColor:"#E8889A",shadowOffset:{width:0,height:4},shadowOpacity:0.12,shadowRadius:12,elevation:4,alignSelf:"flex-start"}}><Text style={{fontSize:18,color:"#E8889A",marginLeft:8}}>❯</Text><Text style={{fontSize:15,fontWeight:"700",color:"#4B5563"}}>رجوع</Text></View>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>رعاية ما بعد الولادة 🍼</Text>
        <Text style={styles.headerSubtitle}>
          دليلك الشامل لأسابيعك الأولى بعد الولادة
        </Text>
      </View>

      <ScrollWrapper style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.welcomeCard}>
          <Text style={styles.welcomeEmoji}>🌟</Text>
          <Text style={styles.welcomeText}>
            مبروك لكِ! كل أم تتعلم تدريجيًا — لا أحد يُولد خبيرة من اليوم الأول
          </Text>
        </View>

        <Text style={styles.sectionTitle}>الأقسام</Text>
        <View style={styles.grid}>
          {postpartumSections.map((section) => {
            const targetScreen = screenMap[section.screen];
            return (
              <TouchableOpacity
                key={section.id}
                style={[styles.card, { borderTopColor: section.color }]}
                activeOpacity={0.75}
                onPress={() => {
                  if (targetScreen) {
                    navigation.navigate(targetScreen as any);
                  }
                }}
              >
                <View
                  style={[
                    styles.iconCircle,
                    { backgroundColor: section.color + "22" },
                  ]}
                >
                  <Text style={styles.cardIcon}>{section.icon}</Text>
                </View>
                <Text style={styles.cardTitle}>{section.title}</Text>
                <Text style={styles.cardDesc}>{section.description}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.emergencyCard}>
          <Text style={styles.emergencyTitle}>🚨 متى تتصلين بالطبيبة؟</Text>
          <Text style={styles.emergencyText}>
            • نزيف غزير جدًا (أكثر من فوطة/ساعة){"\n"}
            • حرارة فوق 38.5 بعد اليوم 3{"\n"}
            • ألم شديد في مكان الجرح{"\n"}
            • صعوبة في تنفس الطفل أو تغير لونه{"\n"}
            • أفكار حزينة جدًا تجاه نفسك أو طفلك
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
  welcomeCard: {
    backgroundColor: "#E8F5E9",
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.xl,
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.md,
  },
  welcomeEmoji: { fontSize: 36 },
  welcomeText: {
    flex: 1,
    fontSize: theme.fontSize.sm,
    color: "#2E7D32",
    textAlign: "right",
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
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: theme.spacing.md,
    marginBottom: theme.spacing.xl,
  },
  card: {
    width: "47%",
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.md,
    borderTopWidth: 4,
    alignItems: "center",
    ...theme.shadows.sm,
  },
  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: theme.spacing.sm,
  },
  cardIcon: { fontSize: 28 },
  cardTitle: {
    fontSize: theme.fontSize.sm,
    fontWeight: theme.fontWeight.semiBold,
    color: theme.colors.textPrimary,
    textAlign: "center",
    marginBottom: 4,
  },
  cardDesc: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.textSecondary,
    textAlign: "center",
    lineHeight: 16,
  },
  emergencyCard: {
    backgroundColor: "#FFEBEE",
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.lg,
    borderLeftWidth: 4,
    borderLeftColor: "#E57373",
  },
  emergencyTitle: {
    fontSize: theme.fontSize.base,
    fontWeight: theme.fontWeight.bold,
    color: "#C62828",
    textAlign: "right",
    marginBottom: theme.spacing.sm,
  },
  emergencyText: {
    fontSize: theme.fontSize.sm,
    color: "#B71C1C",
    textAlign: "right",
    lineHeight: 24,
  },
});
