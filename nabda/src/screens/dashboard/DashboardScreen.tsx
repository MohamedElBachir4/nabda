import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";
import { useAppSelector } from "../../hooks/useRedux";
import {
  formatWeekArabic,
  getPregnancyProgress,
} from "../../utils/dateCalculations";
import { generateAllInsights, AIInsight } from "../../utils/aiInsights";
import {
  sampleBloodPressure,
  sampleWeight,
} from "../../data/medicalRecordsData";

type DashboardScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  "Dashboard"
>;

interface Props {
  navigation: DashboardScreenNavigationProp;
}

const MODULES = [
  {
    id: "tracking",
    title: "متابعة الحمل",
    icon: "🤰",
    color: theme.colors.primary,
    screen: "PregnancyTracking" as const,
  },
  {
    id: "library",
    title: "المكتبة",
    icon: "📚",
    color: "#81C784",
    screen: "Library" as const,
  },
  {
    id: "appointments",
    title: "مواعيد الحمل",
    icon: "📅",
    color: "#FFB74D",
    screen: "Appointments" as const,
  },
  {
    id: "birth-prep",
    title: "استعدي للولادة",
    icon: "👶",
    color: "#E57373",
    screen: "BirthPrep" as const,
  },
  {
    id: "medical",
    title: "سجلك الطبي",
    icon: "🏥",
    color: "#64B5F6",
    screen: "MedicalRecords" as const,
  },
  {
    id: "wellness",
    title: "رفاهية",
    icon: "🌸",
    color: "#F06292",
    screen: null,
  },
  {
    id: "postpartum",
    title: "رعاية الرضيع",
    icon: "🍼",
    color: "#9575CD",
    screen: null,
  },
  {
    id: "journal",
    title: "تجربتك",
    icon: "📝",
    color: "#4DB6AC",
    screen: null,
  },
];

export default function DashboardScreen({ navigation }: Props) {
  const user = useAppSelector((state) => state.user.user);
  const [insights, setInsights] = useState<AIInsight[]>([]);

  useEffect(() => {
    if (user) {
      // Generate AI insights
      const aiInsights = generateAllInsights(
        user,
        sampleBloodPressure,
        sampleWeight,
      );
      setInsights(aiInsights);
    }
  }, [user]);

  if (!user) {
    return null;
  }

  const progress = getPregnancyProgress(user.currentWeek);

  const renderInsightCard = (insight: AIInsight) => {
    const priorityColors = {
      urgent: "#EF5350",
      high: "#FF9800",
      medium: "#FFC107",
      low: "#4CAF50",
    };

    return (
      <View
        key={insight.id}
        style={[
          styles.insightCard,
          { borderLeftColor: priorityColors[insight.priority] },
        ]}
      >
        <View style={styles.insightHeader}>
          <Text style={styles.insightIcon}>{insight.icon}</Text>
          <View style={styles.insightContent}>
            <Text style={styles.insightTitle}>{insight.title}</Text>
            <Text style={styles.insightDescription}>{insight.description}</Text>
          </View>
        </View>
        {insight.actionable && insight.action && (
          <TouchableOpacity
            style={[
              styles.insightAction,
              { backgroundColor: priorityColors[insight.priority] },
            ]}
            activeOpacity={0.7}
          >
            <Text style={styles.insightActionText}>{insight.action.label}</Text>
          </TouchableOpacity>
        )}
      </View>
    );
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <TouchableOpacity style={styles.notificationButton}>
            <Text style={styles.notificationIcon}>🔔</Text>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>
                {
                  insights.filter(
                    (i) => i.priority === "urgent" || i.priority === "high",
                  ).length
                }
              </Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity style={styles.searchButton}>
            <Text style={styles.searchIcon}>🔍</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.headerContent}>
          <Text style={styles.greeting}>
            {user.name ? `مرحبًا ${user.name}` : "مرحبًا"}
          </Text>
          <Text style={styles.weekText}>
            {formatWeekArabic(user.currentWeek)}
          </Text>
        </View>

        {/* Progress Ring */}
        <View style={styles.progressContainer}>
          <View style={styles.progressRing}>
            <Text style={styles.progressText}>{progress}%</Text>
          </View>
        </View>
      </View>

      {/* AI Insights Section */}
      {insights.length > 0 && (
        <View style={styles.insightsSection}>
          <View style={styles.insightsSectionHeader}>
            <Text style={styles.sectionTitle}>رؤى ذكية لك</Text>
            <View style={styles.aibadge}>
              <Text style={styles.aiBadgeText}>AI ✨</Text>
            </View>
          </View>
          {insights.slice(0, 3).map(renderInsightCard)}
          {insights.length > 3 && (
            <TouchableOpacity style={styles.viewAllButton}>
              <Text style={styles.viewAllText}>
                عرض جميع الرؤى ({insights.length})
              </Text>
            </TouchableOpacity>
          )}
        </View>
      )}

      {/* Fetus Card */}
      <View style={styles.fetusCard}>
        <View style={styles.fetusImageContainer}>
          <Text style={styles.fetusEmoji}>🍊</Text>
        </View>
        <Text style={styles.fetusTitle}>حجم الجنين</Text>
        <Text style={styles.fetusDescription}>
          طول 30 سم{"\n"}
          يتحرك بنشاط
        </Text>
      </View>

      {/* Modules Grid */}
      <View style={styles.modulesSection}>
        <Text style={styles.sectionTitle}>استكشفي</Text>
        <View style={styles.modulesGrid}>
          {MODULES.map((module) => (
            <TouchableOpacity
              key={module.id}
              style={styles.moduleCard}
              activeOpacity={0.7}
              onPress={() => {
                if (module.screen) {
                  navigation.navigate(module.screen);
                }
              }}
            >
              <View
                style={[
                  styles.moduleIcon,
                  { backgroundColor: module.color + "20" },
                ]}
              >
                <Text style={styles.moduleEmoji}>{module.icon}</Text>
              </View>
              <Text style={styles.moduleTitle}>{module.title}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    backgroundColor: theme.colors.white,
    paddingTop: theme.spacing["3xl"],
    paddingHorizontal: theme.spacing.xl,
    paddingBottom: theme.spacing.xl,
    borderBottomLeftRadius: theme.borderRadius["2xl"],
    borderBottomRightRadius: theme.borderRadius["2xl"],
    ...theme.shadows.md,
  },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: theme.spacing.lg,
  },
  notificationButton: {
    position: "relative",
  },
  notificationIcon: {
    fontSize: 24,
  },
  badge: {
    position: "absolute",
    top: -4,
    left: -4,
    backgroundColor: theme.colors.danger,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 4,
  },
  badgeText: {
    color: theme.colors.white,
    fontSize: 12,
    fontWeight: theme.fontWeight.bold,
  },
  searchButton: {},
  searchIcon: {
    fontSize: 24,
  },
  headerContent: {
    alignItems: "center",
    marginBottom: theme.spacing.lg,
  },
  greeting: {
    fontSize: theme.fontSize.xl,
    fontWeight: theme.fontWeight.semiBold,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.xs,
  },
  weekText: {
    fontSize: theme.fontSize["2xl"],
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.primary,
  },
  progressContainer: {
    alignItems: "center",
  },
  progressRing: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 6,
    borderColor: theme.colors.primary,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: theme.colors.primaryLight,
  },
  progressText: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.primary,
  },
  insightsSection: {
    padding: theme.spacing.xl,
  },
  insightsSectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: theme.spacing.md,
    gap: theme.spacing.sm,
  },
  aibadge: {
    backgroundColor: "#E1BEE7",
    paddingVertical: 4,
    paddingHorizontal: theme.spacing.sm,
    borderRadius: theme.borderRadius.md,
  },
  aiBadgeText: {
    fontSize: theme.fontSize.xs,
    fontWeight: theme.fontWeight.semiBold,
    color: "#6A1B9A",
  },
  insightCard: {
    backgroundColor: theme.colors.white,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing.sm,
    borderLeftWidth: 4,
    ...theme.shadows.sm,
  },
  insightHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  insightIcon: {
    fontSize: 28,
    marginLeft: theme.spacing.sm,
  },
  insightContent: {
    flex: 1,
  },
  insightTitle: {
    fontSize: theme.fontSize.base,
    fontWeight: theme.fontWeight.semiBold,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.xs,
    textAlign: "right",
  },
  insightDescription: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
    textAlign: "right",
    lineHeight: 20,
  },
  insightAction: {
    marginTop: theme.spacing.sm,
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    alignSelf: "flex-end",
  },
  insightActionText: {
    color: theme.colors.white,
    fontSize: theme.fontSize.sm,
    fontWeight: theme.fontWeight.semiBold,
  },
  viewAllButton: {
    backgroundColor: theme.colors.primaryLight,
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    alignItems: "center",
    marginTop: theme.spacing.sm,
  },
  viewAllText: {
    color: theme.colors.primary,
    fontSize: theme.fontSize.sm,
    fontWeight: theme.fontWeight.semiBold,
  },
  fetusCard: {
    backgroundColor: theme.colors.white,
    margin: theme.spacing.xl,
    marginTop: 0,
    padding: theme.spacing.xl,
    borderRadius: theme.borderRadius.xl,
    alignItems: "center",
    ...theme.shadows.md,
  },
  fetusImageContainer: {
    marginBottom: theme.spacing.md,
  },
  fetusEmoji: {
    fontSize: 80,
  },
  fetusTitle: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.semiBold,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.sm,
  },
  fetusDescription: {
    fontSize: theme.fontSize.base,
    color: theme.colors.textSecondary,
    textAlign: "center",
    lineHeight: 22,
  },
  modulesSection: {
    paddingHorizontal: theme.spacing.xl,
    marginBottom: theme.spacing.xl,
  },
  sectionTitle: {
    fontSize: theme.fontSize.xl,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.md,
    textAlign: "right",
  },
  modulesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: theme.spacing.md,
  },
  moduleCard: {
    width: "47%",
    backgroundColor: theme.colors.white,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.xl,
    alignItems: "center",
    ...theme.shadows.sm,
  },
  moduleIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: theme.spacing.sm,
  },
  moduleEmoji: {
    fontSize: 30,
  },
  moduleTitle: {
    fontSize: theme.fontSize.sm,
    fontWeight: theme.fontWeight.medium,
    color: theme.colors.textPrimary,
    textAlign: "center",
  },
});
