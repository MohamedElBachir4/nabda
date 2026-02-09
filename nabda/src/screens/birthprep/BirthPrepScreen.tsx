import React, { useState } from "react";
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
  laborStages,
  hospitalBagItems,
  calculateDaysUntilDue,
  calculateWeeksUntilDue,
  getCountdownMessage,
  getCheckedItemsCount,
  getEssentialItemsCount,
  getItemsByCategory,
  HospitalBagItem,
} from "../../data/birthPrepData";

type BirthPrepScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  "BirthPrep"
>;

interface Props {
  navigation: BirthPrepScreenNavigationProp;
}

export default function BirthPrepScreen({ navigation }: Props) {
  const user = useAppSelector((state) => state.user.user);
  const [activeTab, setActiveTab] = useState<"countdown" | "stages" | "bag">(
    "countdown",
  );
  const [bagItems, setBagItems] = useState(hospitalBagItems);

  if (!user || !user.edd) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>لم يتم تحديد موعد الولادة المتوقع</Text>
      </View>
    );
  }

  const daysLeft = calculateDaysUntilDue(user.edd);
  const weeksLeft = calculateWeeksUntilDue(user.edd);
  const countdownMessage = getCountdownMessage(daysLeft);
  const checkedCount = getCheckedItemsCount(bagItems);
  const totalCount = bagItems.length;
  const essentialCount = getEssentialItemsCount(bagItems);

  const toggleBagItem = (itemId: string) => {
    setBagItems((prev) =>
      prev.map((item) =>
        item.id === itemId ? { ...item, checked: !item.checked } : item,
      ),
    );
  };

  const renderBagCategory = (
    category: HospitalBagItem["category"],
    title: string,
    icon: string,
  ) => {
    const items = getItemsByCategory(bagItems, category);
    const checkedInCategory = items.filter((item) => item.checked).length;

    return (
      <View style={styles.bagCategory}>
        <View style={styles.bagCategoryHeader}>
          <Text style={styles.bagCategoryIcon}>{icon}</Text>
          <Text style={styles.bagCategoryTitle}>{title}</Text>
          <Text style={styles.bagCategoryCount}>
            {checkedInCategory}/{items.length}
          </Text>
        </View>
        {items.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.bagItem}
            onPress={() => toggleBagItem(item.id)}
            activeOpacity={0.7}
          >
            <View style={styles.bagItemLeft}>
              <View
                style={[
                  styles.checkbox,
                  item.checked && styles.checkboxChecked,
                ]}
              >
                {item.checked && <Text style={styles.checkmark}>✓</Text>}
              </View>
              <View style={styles.bagItemText}>
                <Text
                  style={[
                    styles.bagItemName,
                    item.checked && styles.bagItemNameChecked,
                  ]}
                >
                  {item.item}
                </Text>
                {item.quantity && (
                  <Text style={styles.bagItemQuantity}>({item.quantity})</Text>
                )}
              </View>
            </View>
            {item.essential && (
              <View style={styles.essentialBadge}>
                <Text style={styles.essentialText}>ضروري</Text>
              </View>
            )}
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>استعدي للولادة</Text>
      </View>

      {/* Tabs */}
      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, activeTab === "countdown" && styles.tabActive]}
          onPress={() => setActiveTab("countdown")}
          activeOpacity={0.7}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "countdown" && styles.tabTextActive,
            ]}
          >
            العد التنازلي
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === "stages" && styles.tabActive]}
          onPress={() => setActiveTab("stages")}
          activeOpacity={0.7}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "stages" && styles.tabTextActive,
            ]}
          >
            مراحل الولادة
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === "bag" && styles.tabActive]}
          onPress={() => setActiveTab("bag")}
          activeOpacity={0.7}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "bag" && styles.tabTextActive,
            ]}
          >
            حقيبة المستشفى
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        {/* Countdown Tab */}
        {activeTab === "countdown" && (
          <View style={styles.countdownSection}>
            <View style={styles.countdownCard}>
              <Text style={styles.countdownEmoji}>👶</Text>
              <Text style={styles.countdownTitle}>موعد الولادة المتوقع</Text>
              <Text style={styles.countdownDate}>
                {new Date(user.edd).toLocaleDateString("ar-EG", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </Text>

              <View style={styles.countdownNumbers}>
                <View style={styles.countdownBox}>
                  <Text style={styles.countdownNumber}>{weeksLeft}</Text>
                  <Text style={styles.countdownLabel}>أسبوع</Text>
                </View>
                <View style={styles.countdownBox}>
                  <Text style={styles.countdownNumber}>{daysLeft % 7}</Text>
                  <Text style={styles.countdownLabel}>يوم</Text>
                </View>
              </View>

              <Text style={styles.countdownMessage}>{countdownMessage}</Text>
            </View>

            {/* Preparation Tips */}
            <View style={styles.tipsSection}>
              <Text style={styles.sectionTitle}>نصائح الاستعداد</Text>

              <View style={styles.tipCard}>
                <Text style={styles.tipIcon}>📋</Text>
                <View style={styles.tipContent}>
                  <Text style={styles.tipTitle}>جهزي حقيبة المستشفى</Text>
                  <Text style={styles.tipText}>
                    ابدئي بتجهيز حقيبة المستشفى في الأسبوع 36
                  </Text>
                </View>
              </View>

              <View style={styles.tipCard}>
                <Text style={styles.tipIcon}>🏥</Text>
                <View style={styles.tipContent}>
                  <Text style={styles.tipTitle}>زيارة المستشفى</Text>
                  <Text style={styles.tipText}>
                    قومي بزيارة المستشفى مسبقاً لمعرفة الطريق وإجراءات الدخول
                  </Text>
                </View>
              </View>

              <View style={styles.tipCard}>
                <Text style={styles.tipIcon}>📱</Text>
                <View style={styles.tipContent}>
                  <Text style={styles.tipTitle}>أرقام الطوارئ</Text>
                  <Text style={styles.tipText}>
                    احفظي أرقام الطوارئ والطبيبة في مكان سهل الوصول
                  </Text>
                </View>
              </View>

              <View style={styles.tipCard}>
                <Text style={styles.tipIcon}>🧘‍♀️</Text>
                <View style={styles.tipContent}>
                  <Text style={styles.tipTitle}>تمارين التنفس</Text>
                  <Text style={styles.tipText}>
                    مارسي تمارين التنفس يومياً لتكوني مستعدة
                  </Text>
                </View>
              </View>
            </View>
          </View>
        )}

        {/* Labor Stages Tab */}
        {activeTab === "stages" && (
          <View style={styles.stagesSection}>
            <Text style={styles.sectionTitle}>مراحل الولادة الثلاث</Text>
            {laborStages.map((stage) => (
              <View key={stage.id} style={styles.stageCard}>
                <View style={styles.stageHeader}>
                  <View style={styles.stageNumber}>
                    <Text style={styles.stageNumberText}>{stage.stage}</Text>
                  </View>
                  <Text style={styles.stageTitle}>{stage.title}</Text>
                </View>

                <Text style={styles.stageDescription}>{stage.description}</Text>

                <View style={styles.stageDuration}>
                  <Text style={styles.stageDurationIcon}>⏱️</Text>
                  <Text style={styles.stageDurationText}>{stage.duration}</Text>
                </View>

                <View style={styles.stageSection}>
                  <Text style={styles.stageSectionTitle}>العلامات:</Text>
                  {stage.signs.map((sign, index) => (
                    <Text key={index} style={styles.stageListItem}>
                      • {sign}
                    </Text>
                  ))}
                </View>

                <View style={styles.stageSection}>
                  <Text style={styles.stageSectionTitle}>ماذا تفعلين:</Text>
                  {stage.whatToDo.map((action, index) => (
                    <Text key={index} style={styles.stageListItem}>
                      • {action}
                    </Text>
                  ))}
                </View>

                {stage.breathingTechnique && (
                  <View style={styles.breathingSection}>
                    <Text style={styles.breathingTitle}>
                      🫁 {stage.breathingTechnique.name}
                    </Text>
                    <Text style={styles.breathingDescription}>
                      {stage.breathingTechnique.description}
                    </Text>
                    {stage.breathingTechnique.steps.map((step, index) => (
                      <Text key={index} style={styles.breathingStep}>
                        {index + 1}. {step}
                      </Text>
                    ))}
                  </View>
                )}
              </View>
            ))}
          </View>
        )}

        {/* Hospital Bag Tab */}
        {activeTab === "bag" && (
          <View style={styles.bagSection}>
            <View style={styles.bagProgress}>
              <View style={styles.bagProgressHeader}>
                <Text style={styles.bagProgressTitle}>التقدم</Text>
                <Text style={styles.bagProgressText}>
                  {checkedCount}/{totalCount} (
                  {Math.round((checkedCount / totalCount) * 100)}%)
                </Text>
              </View>
              <View style={styles.bagProgressBar}>
                <View
                  style={[
                    styles.bagProgressFill,
                    { width: `${(checkedCount / totalCount) * 100}%` },
                  ]}
                />
              </View>
              <Text style={styles.bagEssentialText}>
                {essentialCount} عنصر ضروري
              </Text>
            </View>

            {renderBagCategory("mother", "أغراض الأم", "👩")}
            {renderBagCategory("baby", "أغراض المولود", "👶")}
            {renderBagCategory("partner", "أغراض المرافق", "👨")}
            {renderBagCategory("documents", "المستندات", "📄")}
          </View>
        )}
      </ScrollView>
    </View>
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
    paddingBottom: theme.spacing.md,
    ...theme.shadows.sm,
  },
  headerTitle: {
    fontSize: theme.fontSize["2xl"],
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.textPrimary,
    textAlign: "center",
  },
  tabs: {
    flexDirection: "row",
    backgroundColor: theme.colors.white,
    paddingHorizontal: theme.spacing.md,
    paddingBottom: theme.spacing.sm,
  },
  tab: {
    flex: 1,
    paddingVertical: theme.spacing.sm,
    alignItems: "center",
    borderBottomWidth: 2,
    borderBottomColor: "transparent",
  },
  tabActive: {
    borderBottomColor: theme.colors.primary,
  },
  tabText: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
    fontWeight: theme.fontWeight.medium,
  },
  tabTextActive: {
    color: theme.colors.primary,
    fontWeight: theme.fontWeight.semiBold,
  },
  content: {
    flex: 1,
  },
  countdownSection: {
    padding: theme.spacing.xl,
  },
  countdownCard: {
    backgroundColor: theme.colors.white,
    padding: theme.spacing.xl,
    borderRadius: theme.borderRadius.xl,
    alignItems: "center",
    marginBottom: theme.spacing.xl,
    ...theme.shadows.md,
  },
  countdownEmoji: {
    fontSize: 60,
    marginBottom: theme.spacing.md,
  },
  countdownTitle: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.semiBold,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.sm,
  },
  countdownDate: {
    fontSize: theme.fontSize.base,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.lg,
    textAlign: "center",
  },
  countdownNumbers: {
    flexDirection: "row",
    gap: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
  },
  countdownBox: {
    backgroundColor: theme.colors.primaryLight,
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.lg,
    minWidth: 100,
    alignItems: "center",
  },
  countdownNumber: {
    fontSize: 48,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.primary,
  },
  countdownLabel: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.xs,
  },
  countdownMessage: {
    fontSize: theme.fontSize.xl,
    fontWeight: theme.fontWeight.semiBold,
    color: theme.colors.primary,
    textAlign: "center",
  },
  tipsSection: {
    marginTop: theme.spacing.md,
  },
  sectionTitle: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.md,
    textAlign: "right",
  },
  tipCard: {
    backgroundColor: theme.colors.white,
    flexDirection: "row",
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing.sm,
    ...theme.shadows.sm,
  },
  tipIcon: {
    fontSize: 30,
    marginLeft: theme.spacing.md,
  },
  tipContent: {
    flex: 1,
  },
  tipTitle: {
    fontSize: theme.fontSize.base,
    fontWeight: theme.fontWeight.semiBold,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.xs,
    textAlign: "right",
  },
  tipText: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
    textAlign: "right",
    lineHeight: 20,
  },
  stagesSection: {
    padding: theme.spacing.xl,
  },
  stageCard: {
    backgroundColor: theme.colors.white,
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.xl,
    marginBottom: theme.spacing.md,
    ...theme.shadows.md,
  },
  stageHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: theme.spacing.md,
  },
  stageNumber: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.primary,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: theme.spacing.sm,
  },
  stageNumberText: {
    fontSize: theme.fontSize.xl,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.white,
  },
  stageTitle: {
    flex: 1,
    fontSize: theme.fontSize.base,
    fontWeight: theme.fontWeight.semiBold,
    color: theme.colors.textPrimary,
    textAlign: "right",
  },
  stageDescription: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.md,
    textAlign: "right",
    lineHeight: 22,
  },
  stageDuration: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.primaryLight,
    padding: theme.spacing.sm,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.md,
  },
  stageDurationIcon: {
    fontSize: 16,
    marginLeft: theme.spacing.xs,
  },
  stageDurationText: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textPrimary,
    textAlign: "right",
  },
  stageSection: {
    marginBottom: theme.spacing.md,
  },
  stageSectionTitle: {
    fontSize: theme.fontSize.base,
    fontWeight: theme.fontWeight.semiBold,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.xs,
    textAlign: "right",
  },
  stageListItem: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.xs,
    textAlign: "right",
    lineHeight: 20,
  },
  breathingSection: {
    backgroundColor: "#E3F2FD",
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    marginTop: theme.spacing.sm,
  },
  breathingTitle: {
    fontSize: theme.fontSize.base,
    fontWeight: theme.fontWeight.semiBold,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.xs,
    textAlign: "right",
  },
  breathingDescription: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.sm,
    textAlign: "right",
  },
  breathingStep: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.xs,
    textAlign: "right",
    lineHeight: 20,
  },
  bagSection: {
    padding: theme.spacing.xl,
  },
  bagProgress: {
    backgroundColor: theme.colors.white,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing.lg,
    ...theme.shadows.sm,
  },
  bagProgressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: theme.spacing.sm,
  },
  bagProgressTitle: {
    fontSize: theme.fontSize.base,
    fontWeight: theme.fontWeight.semiBold,
    color: theme.colors.textPrimary,
  },
  bagProgressText: {
    fontSize: theme.fontSize.base,
    color: theme.colors.primary,
    fontWeight: theme.fontWeight.semiBold,
  },
  bagProgressBar: {
    height: 8,
    backgroundColor: theme.colors.gray100,
    borderRadius: 4,
    overflow: "hidden",
    marginBottom: theme.spacing.xs,
  },
  bagProgressFill: {
    height: "100%",
    backgroundColor: theme.colors.primary,
  },
  bagEssentialText: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.textSecondary,
    textAlign: "right",
  },
  bagCategory: {
    marginBottom: theme.spacing.lg,
  },
  bagCategoryHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: theme.spacing.sm,
  },
  bagCategoryIcon: {
    fontSize: 24,
    marginLeft: theme.spacing.sm,
  },
  bagCategoryTitle: {
    flex: 1,
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.semiBold,
    color: theme.colors.textPrimary,
    textAlign: "right",
  },
  bagCategoryCount: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.primary,
    fontWeight: theme.fontWeight.semiBold,
  },
  bagItem: {
    backgroundColor: theme.colors.white,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing.xs,
    ...theme.shadows.sm,
  },
  bagItemLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: theme.colors.gray300,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: theme.spacing.sm,
  },
  checkboxChecked: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  checkmark: {
    color: theme.colors.white,
    fontSize: 16,
    fontWeight: theme.fontWeight.bold,
  },
  bagItemText: {
    flex: 1,
  },
  bagItemName: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textPrimary,
    textAlign: "right",
  },
  bagItemNameChecked: {
    textDecorationLine: "line-through",
    color: theme.colors.textLight,
  },
  bagItemQuantity: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.textSecondary,
    textAlign: "right",
    marginTop: 2,
  },
  essentialBadge: {
    backgroundColor: "#FFE0B2",
    paddingVertical: 2,
    paddingHorizontal: theme.spacing.xs,
    borderRadius: theme.borderRadius.sm,
  },
  essentialText: {
    fontSize: theme.fontSize.xs,
    color: "#E65100",
    fontWeight: theme.fontWeight.semiBold,
  },
  errorText: {
    fontSize: theme.fontSize.lg,
    color: theme.colors.textSecondary,
    textAlign: "center",
    marginTop: theme.spacing["3xl"],
  },
});
