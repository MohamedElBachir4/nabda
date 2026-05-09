import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Image,
} from "react-native";
import { theme } from "../../constants/theme";
import { useAppSelector } from "../../hooks/useRedux";
import { getWeekData } from "../../data/weeklyData";
import { ScrollWrapper } from "../../components/ScrollWrapper";

const { width } = Dimensions.get("window");

export default function PregnancyTrackingScreen() {
  const user = useAppSelector((state) => state.user.user);
  const [selectedWeek, setSelectedWeek] = useState(user?.currentWeek || 10);
  const [activeTab, setActiveTab] = useState<
    "development" | "mother" | "tips" | "danger"
  >("development");

  const weekData = getWeekData(selectedWeek);

  const renderWeekSlider = () => {
    return (
      <View style={styles.sliderContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.sliderContent}
        >
          {Array.from({ length: 40 }, (_, i) => i + 1).map((week) => (
            <TouchableOpacity
              key={week}
              style={[
                styles.weekButton,
                selectedWeek === week && styles.weekButtonActive,
              ]}
              onPress={() => setSelectedWeek(week)}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.weekButtonText,
                  selectedWeek === week && styles.weekButtonTextActive,
                ]}
              >
                {week}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    );
  };

  const renderTabs = () => {
    const tabs = [
      { id: "development", label: "تطور الجنين", icon: "👶" },
      { id: "mother", label: "تغيرات الأم", icon: "🤰" },
      { id: "tips", label: "نصائح يومية", icon: "💡" },
      { id: "danger", label: "علامات الخطر", icon: "⚠️" },
    ] as const;

    return (
      <View style={styles.tabsContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabsContent}
        >
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab.id}
              style={[styles.tab, activeTab === tab.id && styles.tabActive]}
              onPress={() => setActiveTab(tab.id)}
              activeOpacity={0.7}
            >
              <Text style={styles.tabIcon}>{tab.icon}</Text>
              <Text
                style={[
                  styles.tabText,
                  activeTab === tab.id && styles.tabTextActive,
                ]}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    );
  };

  const renderDevelopmentTab = () => {
    return (
      <ScrollWrapper style={styles.tabContent}>
        {/* Fetus Visualization */}
        <View style={styles.fetusCard}>
          {weekData.image ? (
            <Image 
              source={weekData.image} 
              style={styles.fetusImage} 
              resizeMode="contain"
            />
          ) : (
            <Text style={styles.fetusEmoji}>{weekData.fruitEmoji}</Text>
          )}
          <Text style={styles.fetusTitle}>حجم {weekData.fruitComparison || weekData.fruit}</Text>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>الطول</Text>
              <Text style={styles.statValue}>{weekData.length}</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>الوزن</Text>
              <Text style={styles.statValue}>{weekData.weight}</Text>
            </View>
          </View>
        </View>

        {/* Developments */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>ماذا يتطور هذا الأسبوع؟</Text>
          {weekData.developments.map((dev, index) => (
            <View key={index} style={styles.listItem}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.listText}>{dev}</Text>
            </View>
          ))}
        </View>

        {/* Nutrition Tips */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🥗 نصائح غذائية</Text>
          {weekData.nutritionTips.map((tip, index) => (
            <View key={index} style={styles.listItem}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.listText}>{tip}</Text>
            </View>
          ))}
        </View>

        {/* Exercise Tips */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🏃‍♀️ تمارين مناسبة</Text>
          {weekData.exerciseTips.map((tip, index) => (
            <View key={index} style={styles.listItem}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.listText}>{tip}</Text>
            </View>
          ))}
        </View>
      </ScrollWrapper>
    );
  };

  const renderMotherTab = () => {
    return (
      <ScrollWrapper style={styles.tabContent}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>الأعراض الشائعة</Text>
          <View style={styles.symptomCard}>
            <View style={styles.symptomHeader}>
              <Text style={styles.symptomIcon}>😴</Text>
              <Text style={styles.symptomTitle}>التعب والإرهاق</Text>
            </View>
            <Text style={styles.symptomDescription}>
              طبيعي جدًا في هذه المرحلة بسبب التغيرات الهرمونية
            </Text>
            <Text style={styles.symptomRelief}>
              💡 احصلي على قسط كافٍ من النوم واستريحي عند الحاجة
            </Text>
          </View>

          <View style={styles.symptomCard}>
            <View style={styles.symptomHeader}>
              <Text style={styles.symptomIcon}>🤢</Text>
              <Text style={styles.symptomTitle}>الغثيان</Text>
            </View>
            <Text style={styles.symptomDescription}>
              شائع في الأشهر الأولى، عادة ما يتحسن بعد الأسبوع 12
            </Text>
            <Text style={styles.symptomRelief}>
              💡 تناولي وجبات صغيرة متكررة وتجنبي الروائح القوية
            </Text>
          </View>

          <View style={styles.symptomCard}>
            <View style={styles.symptomHeader}>
              <Text style={styles.symptomIcon}>🔄</Text>
              <Text style={styles.symptomTitle}>تقلبات المزاج</Text>
            </View>
            <Text style={styles.symptomDescription}>
              التغيرات الهرمونية قد تؤثر على مزاجك
            </Text>
            <Text style={styles.symptomRelief}>
              💡 تحدثي مع شريكك وعائلتك عن مشاعرك
            </Text>
          </View>
        </View>

        <View style={styles.warningBox}>
          <Text style={styles.warningTitle}>⚠️ متى تتصلين بالطبيبة؟</Text>
          <Text style={styles.warningText}>
            • نزيف مهبلي{"\n"}• ألم شديد في البطن{"\n"}• حمى أعلى من 38 درجة
            {"\n"}• قيء شديد ومستمر
          </Text>
        </View>
      </ScrollWrapper>
    );
  };

  const renderTipsTab = () => {
    return (
      <ScrollWrapper style={styles.tabContent}>
        <View style={styles.tipCard}>
          <Text style={styles.tipEmoji}>💧</Text>
          <Text style={styles.tipTitle}>نصيحة اليوم</Text>
          <Text style={styles.tipText}>
            اشربي 8-10 أكواب من الماء يوميًا للحفاظ على ترطيب جسمك وصحة جنينك.
            الماء يساعد في تكوين السائل الأمنيوسي ونقل العناصر الغذائية للجنين.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>نصائح عامة</Text>

          <View style={styles.generalTipCard}>
            <Text style={styles.generalTipIcon}>😴</Text>
            <View style={styles.generalTipContent}>
              <Text style={styles.generalTipTitle}>النوم الجيد</Text>
              <Text style={styles.generalTipText}>
                نامي على جانبك الأيسر لتحسين تدفق الدم للجنين
              </Text>
            </View>
          </View>

          <View style={styles.generalTipCard}>
            <Text style={styles.generalTipIcon}>🚶‍♀️</Text>
            <View style={styles.generalTipContent}>
              <Text style={styles.generalTipTitle}>النشاط البدني</Text>
              <Text style={styles.generalTipText}>
                مارسي المشي 30 دقيقة يوميًا لتحسين الدورة الدموية
              </Text>
            </View>
          </View>

          <View style={styles.generalTipCard}>
            <Text style={styles.generalTipIcon}>🧘‍♀️</Text>
            <View style={styles.generalTipContent}>
              <Text style={styles.generalTipTitle}>الاسترخاء</Text>
              <Text style={styles.generalTipText}>
                خصصي وقتًا للاسترخاء والتأمل لتقليل التوتر
              </Text>
            </View>
          </View>
        </View>
      </ScrollWrapper>
    );
  };

  const renderDangerTab = () => {
    return (
      <ScrollWrapper style={styles.tabContent}>
        <View style={styles.emergencyHeader}>
          <Text style={styles.emergencyIcon}>🚨</Text>
          <Text style={styles.emergencyTitle}>علامات الخطر</Text>
          <Text style={styles.emergencySubtitle}>
            اتصلي بالطبيبة فورًا عند ظهور أي من هذه العلامات
          </Text>
        </View>

        <View style={styles.dangerCard}>
          <View style={styles.dangerHeader}>
            <Text style={styles.dangerIcon}>🩸</Text>
            <Text style={styles.dangerTitle}>نزيف مهبلي</Text>
          </View>
          <Text style={styles.dangerDescription}>
            أي نزيف أثناء الحمل يحتاج لتقييم طبي فوري
          </Text>
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionButtonText}>اتصلي بالطبيبة الآن</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.dangerCard}>
          <View style={styles.dangerHeader}>
            <Text style={styles.dangerIcon}>😵</Text>
            <Text style={styles.dangerTitle}>دوخة شديدة أو إغماء</Text>
          </View>
          <Text style={styles.dangerDescription}>
            قد تشير إلى انخفاض ضغط الدم أو مشاكل أخرى
          </Text>
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionButtonText}>اذهبي للمستشفى</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.dangerCard}>
          <View style={styles.dangerHeader}>
            <Text style={styles.dangerIcon}>🤒</Text>
            <Text style={styles.dangerTitle}>حمى عالية</Text>
          </View>
          <Text style={styles.dangerDescription}>
            حرارة أعلى من 38 درجة مئوية
          </Text>
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionButtonText}>سجلي قياس الحرارة</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.dangerCard}>
          <View style={styles.dangerHeader}>
            <Text style={styles.dangerIcon}>💢</Text>
            <Text style={styles.dangerTitle}>ألم شديد في البطن</Text>
          </View>
          <Text style={styles.dangerDescription}>
            ألم حاد ومستمر في البطن أو الحوض
          </Text>
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionButtonText}>اتصلي بالطبيبة الآن</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.emergencyCallButton}>
          <Text style={styles.emergencyCallIcon}>📞</Text>
          <Text style={styles.emergencyCallText}>اتصال طوارئ</Text>
        </TouchableOpacity>
      </ScrollWrapper>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>متابعة الحمل</Text>
        <Text style={styles.headerSubtitle}>
          تابعي نمو جنينك أسبوعًا بأسبوع وكل ما يحدث في جسمك
        </Text>
      </View>

      {/* Week Slider */}
      {renderWeekSlider()}

      {/* Tabs */}
      {renderTabs()}

      {/* Tab Content */}
      {activeTab === "development" && renderDevelopmentTab()}
      {activeTab === "mother" && renderMotherTab()}
      {activeTab === "tips" && renderTipsTab()}
      {activeTab === "danger" && renderDangerTab()}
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
    paddingBottom: theme.spacing.lg,
    ...theme.shadows.sm,
  },
  headerTitle: {
    fontSize: theme.fontSize["2xl"],
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.textPrimary,
    textAlign: "center",
    marginBottom: theme.spacing.xs,
  },
  headerSubtitle: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
    textAlign: "center",
    lineHeight: 20,
  },
  sliderContainer: {
    backgroundColor: theme.colors.white,
    paddingVertical: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.gray200,
  },
  sliderContent: {
    paddingHorizontal: theme.spacing.md,
    gap: theme.spacing.sm,
  },
  weekButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: theme.colors.gray100,
    justifyContent: "center",
    alignItems: "center",
  },
  weekButtonActive: {
    backgroundColor: theme.colors.primary,
  },
  weekButtonText: {
    fontSize: theme.fontSize.base,
    color: theme.colors.textSecondary,
    fontWeight: theme.fontWeight.medium,
  },
  weekButtonTextActive: {
    color: theme.colors.white,
    fontWeight: theme.fontWeight.bold,
  },
  tabsContainer: {
    backgroundColor: theme.colors.white,
    paddingVertical: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.gray200,
  },
  tabsContent: {
    paddingHorizontal: theme.spacing.md,
    gap: theme.spacing.sm,
  },
  tab: {
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    backgroundColor: theme.colors.gray100,
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.xs,
  },
  tabActive: {
    backgroundColor: theme.colors.primaryLight,
  },
  tabIcon: {
    fontSize: 20,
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
  tabContent: {
    flex: 1,
  },
  fetusCard: {
    backgroundColor: theme.colors.white,
    margin: theme.spacing.xl,
    padding: theme.spacing.xl,
    borderRadius: theme.borderRadius.xl,
    alignItems: "center",
    ...theme.shadows.md,
  },
  fetusEmoji: {
    fontSize: 100,
    marginBottom: theme.spacing.md,
  },
  fetusImage: {
    width: width * 0.7,
    height: 200,
    marginBottom: theme.spacing.md,
    borderRadius: theme.borderRadius.xl,
  },
  fetusTitle: {
    fontSize: theme.fontSize.xl,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.lg,
  },
  statsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.lg,
  },
  statItem: {
    alignItems: "center",
  },
  statLabel: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.xs,
  },
  statValue: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.primary,
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: theme.colors.gray300,
  },
  section: {
    paddingHorizontal: theme.spacing.xl,
    marginBottom: theme.spacing.xl,
  },
  sectionTitle: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.md,
    textAlign: "right",
  },
  listItem: {
    flexDirection: "row",
    marginBottom: theme.spacing.sm,
    paddingRight: theme.spacing.md,
  },
  bullet: {
    fontSize: theme.fontSize.base,
    color: theme.colors.primary,
    marginLeft: theme.spacing.sm,
  },
  listText: {
    flex: 1,
    fontSize: theme.fontSize.base,
    color: theme.colors.textPrimary,
    lineHeight: 22,
    textAlign: "right",
  },
  symptomCard: {
    backgroundColor: theme.colors.white,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing.md,
    ...theme.shadows.sm,
  },
  symptomHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: theme.spacing.sm,
    gap: theme.spacing.sm,
  },
  symptomIcon: {
    fontSize: 24,
  },
  symptomTitle: {
    fontSize: theme.fontSize.base,
    fontWeight: theme.fontWeight.semiBold,
    color: theme.colors.textPrimary,
  },
  symptomDescription: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.sm,
    textAlign: "right",
    lineHeight: 20,
  },
  symptomRelief: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textPrimary,
    backgroundColor: theme.colors.primaryLight,
    padding: theme.spacing.sm,
    borderRadius: theme.borderRadius.md,
    textAlign: "right",
    lineHeight: 20,
  },
  warningBox: {
    backgroundColor: theme.colors.warning + "20",
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    borderWidth: 2,
    borderColor: theme.colors.warning,
  },
  warningTitle: {
    fontSize: theme.fontSize.base,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.sm,
    textAlign: "right",
  },
  warningText: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textPrimary,
    lineHeight: 22,
    textAlign: "right",
  },
  tipCard: {
    backgroundColor: theme.colors.primaryLight,
    margin: theme.spacing.xl,
    padding: theme.spacing.xl,
    borderRadius: theme.borderRadius.xl,
    alignItems: "center",
  },
  tipEmoji: {
    fontSize: 60,
    marginBottom: theme.spacing.md,
  },
  tipTitle: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.sm,
  },
  tipText: {
    fontSize: theme.fontSize.base,
    color: theme.colors.textPrimary,
    textAlign: "center",
    lineHeight: 24,
  },
  generalTipCard: {
    backgroundColor: theme.colors.white,
    flexDirection: "row",
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing.sm,
    alignItems: "center",
    gap: theme.spacing.md,
    ...theme.shadows.sm,
  },
  generalTipIcon: {
    fontSize: 30,
  },
  generalTipContent: {
    flex: 1,
  },
  generalTipTitle: {
    fontSize: theme.fontSize.base,
    fontWeight: theme.fontWeight.semiBold,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.xs,
    textAlign: "right",
  },
  generalTipText: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
    textAlign: "right",
    lineHeight: 20,
  },
  emergencyHeader: {
    backgroundColor: theme.colors.danger + "20",
    padding: theme.spacing.xl,
    alignItems: "center",
    borderBottomWidth: 2,
    borderBottomColor: theme.colors.danger,
  },
  emergencyIcon: {
    fontSize: 60,
    marginBottom: theme.spacing.md,
  },
  emergencyTitle: {
    fontSize: theme.fontSize.xl,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.danger,
    marginBottom: theme.spacing.sm,
  },
  emergencySubtitle: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textPrimary,
    textAlign: "center",
    lineHeight: 20,
  },
  dangerCard: {
    backgroundColor: theme.colors.white,
    margin: theme.spacing.md,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    borderWidth: 2,
    borderColor: theme.colors.danger,
    ...theme.shadows.sm,
  },
  dangerHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: theme.spacing.sm,
    gap: theme.spacing.sm,
  },
  dangerIcon: {
    fontSize: 24,
  },
  dangerTitle: {
    fontSize: theme.fontSize.base,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.danger,
  },
  dangerDescription: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.md,
    textAlign: "right",
    lineHeight: 20,
  },
  actionButton: {
    backgroundColor: theme.colors.danger,
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    alignItems: "center",
  },
  actionButtonText: {
    color: theme.colors.white,
    fontSize: theme.fontSize.sm,
    fontWeight: theme.fontWeight.semiBold,
  },
  emergencyCallButton: {
    backgroundColor: theme.colors.danger,
    margin: theme.spacing.xl,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.borderRadius.xl,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: theme.spacing.sm,
    ...theme.shadows.lg,
  },
  emergencyCallIcon: {
    fontSize: 24,
  },
  emergencyCallText: {
    color: theme.colors.white,
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.bold,
  },
});
