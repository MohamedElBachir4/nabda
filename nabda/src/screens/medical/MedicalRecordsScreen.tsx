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
import {
  sampleBloodPressure,
  sampleBloodSugar,
  sampleWeight,
  sampleLabResults,
  getBloodPressureStatus,
  getBloodSugarStatus,
  calculateWeightGain,
  getLatestReading,
  formatDate,
  BloodPressureReading,
  BloodSugarReading,
  WeightReading,
  LabResult,
} from "../../data/medicalRecordsData";

type MedicalRecordsScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  "MedicalRecords"
>;

interface Props {
  navigation: MedicalRecordsScreenNavigationProp;
}

export default function MedicalRecordsScreen({ navigation }: Props) {
  const [activeTab, setActiveTab] = useState<"vitals" | "weight" | "labs">(
    "vitals",
  );
  const [bpReadings] = useState(sampleBloodPressure);
  const [sugarReadings] = useState(sampleBloodSugar);
  const [weightReadings] = useState(sampleWeight);
  const [labResults] = useState(sampleLabResults);

  const latestBP = getLatestReading(bpReadings);
  const latestSugar = getLatestReading(sugarReadings);
  const latestWeight = getLatestReading(weightReadings);

  const initialWeight =
    weightReadings.length > 0 ? weightReadings[0].weight : 0;
  const weightGain = latestWeight
    ? calculateWeightGain(latestWeight.weight, initialWeight)
    : 0;

  const renderVitalsTab = () => (
    <View style={styles.tabContent}>
      {/* Blood Pressure Section */}
      <View style={styles.vitalSection}>
        <View style={styles.vitalHeader}>
          <Text style={styles.vitalIcon}>🩺</Text>
          <Text style={styles.vitalTitle}>ضغط الدم</Text>
          <TouchableOpacity style={styles.addButton}>
            <Text style={styles.addButtonText}>+ إضافة</Text>
          </TouchableOpacity>
        </View>

        {latestBP && (
          <View style={styles.latestReading}>
            <Text style={styles.latestLabel}>آخر قراءة</Text>
            <View style={styles.bpDisplay}>
              <View style={styles.bpNumber}>
                <Text style={styles.bpValue}>{latestBP.systolic}</Text>
                <Text style={styles.bpLabel}>الانقباضي</Text>
              </View>
              <Text style={styles.bpSlash}>/</Text>
              <View style={styles.bpNumber}>
                <Text style={styles.bpValue}>{latestBP.diastolic}</Text>
                <Text style={styles.bpLabel}>الانبساطي</Text>
              </View>
            </View>
            {latestBP.heartRate && (
              <Text style={styles.heartRate}>
                💓 نبضات القلب: {latestBP.heartRate} نبضة/دقيقة
              </Text>
            )}
            <Text style={styles.readingDate}>{formatDate(latestBP.date)}</Text>
            <View
              style={[
                styles.statusBadge,
                {
                  backgroundColor:
                    getBloodPressureStatus(
                      latestBP.systolic,
                      latestBP.diastolic,
                    ) === "normal"
                      ? "#C8E6C9"
                      : "#FFCDD2",
                },
              ]}
            >
              <Text style={styles.statusText}>
                {getBloodPressureStatus(
                  latestBP.systolic,
                  latestBP.diastolic,
                ) === "normal"
                  ? "طبيعي ✓"
                  : "يحتاج متابعة"}
              </Text>
            </View>
          </View>
        )}

        <View style={styles.historySection}>
          <Text style={styles.historyTitle}>السجل</Text>
          {bpReadings.slice(0, 5).map((reading) => (
            <View key={reading.id} style={styles.historyItem}>
              <View style={styles.historyLeft}>
                <Text style={styles.historyValue}>
                  {reading.systolic}/{reading.diastolic}
                </Text>
                <Text style={styles.historyDate}>
                  {formatDate(reading.date)}
                </Text>
              </View>
              <View
                style={[
                  styles.historyStatus,
                  {
                    backgroundColor:
                      getBloodPressureStatus(
                        reading.systolic,
                        reading.diastolic,
                      ) === "normal"
                        ? "#C8E6C9"
                        : "#FFCDD2",
                  },
                ]}
              />
            </View>
          ))}
        </View>
      </View>

      {/* Blood Sugar Section */}
      <View style={styles.vitalSection}>
        <View style={styles.vitalHeader}>
          <Text style={styles.vitalIcon}>🩸</Text>
          <Text style={styles.vitalTitle}>سكر الدم</Text>
          <TouchableOpacity style={styles.addButton}>
            <Text style={styles.addButtonText}>+ إضافة</Text>
          </TouchableOpacity>
        </View>

        {latestSugar && (
          <View style={styles.latestReading}>
            <Text style={styles.latestLabel}>آخر قراءة</Text>
            <View style={styles.sugarDisplay}>
              <Text style={styles.sugarValue}>{latestSugar.value}</Text>
              <Text style={styles.sugarUnit}>mg/dL</Text>
            </View>
            <Text style={styles.sugarType}>
              {latestSugar.type === "fasting"
                ? "صائم"
                : latestSugar.type === "postprandial"
                  ? "بعد الأكل"
                  : "عشوائي"}
            </Text>
            <Text style={styles.readingDate}>
              {formatDate(latestSugar.date)}
            </Text>
            <View
              style={[
                styles.statusBadge,
                {
                  backgroundColor:
                    getBloodSugarStatus(latestSugar.value, latestSugar.type) ===
                    "normal"
                      ? "#C8E6C9"
                      : "#FFCDD2",
                },
              ]}
            >
              <Text style={styles.statusText}>
                {getBloodSugarStatus(latestSugar.value, latestSugar.type) ===
                "normal"
                  ? "طبيعي ✓"
                  : "يحتاج متابعة"}
              </Text>
            </View>
          </View>
        )}

        <View style={styles.historySection}>
          <Text style={styles.historyTitle}>السجل</Text>
          {sugarReadings.slice(0, 5).map((reading) => (
            <View key={reading.id} style={styles.historyItem}>
              <View style={styles.historyLeft}>
                <Text style={styles.historyValue}>{reading.value} mg/dL</Text>
                <Text style={styles.historyDate}>
                  {formatDate(reading.date)} •{" "}
                  {reading.type === "fasting"
                    ? "صائم"
                    : reading.type === "postprandial"
                      ? "بعد الأكل"
                      : "عشوائي"}
                </Text>
              </View>
              <View
                style={[
                  styles.historyStatus,
                  {
                    backgroundColor:
                      getBloodSugarStatus(reading.value, reading.type) ===
                      "normal"
                        ? "#C8E6C9"
                        : "#FFCDD2",
                  },
                ]}
              />
            </View>
          ))}
        </View>
      </View>
    </View>
  );

  const renderWeightTab = () => (
    <View style={styles.tabContent}>
      <View style={styles.weightSummary}>
        <View style={styles.weightCard}>
          <Text style={styles.weightLabel}>الوزن الحالي</Text>
          <Text style={styles.weightValue}>
            {latestWeight ? latestWeight.weight : 0} كجم
          </Text>
        </View>
        <View style={styles.weightCard}>
          <Text style={styles.weightLabel}>الزيادة الكلية</Text>
          <Text style={[styles.weightValue, { color: theme.colors.primary }]}>
            +{weightGain.toFixed(1)} كجم
          </Text>
        </View>
      </View>

      <View style={styles.weightChart}>
        <Text style={styles.chartTitle}>منحنى الوزن</Text>
        <View style={styles.chartPlaceholder}>
          <Text style={styles.chartEmoji}>📊</Text>
          <Text style={styles.chartText}>الرسم البياني سيظهر هنا</Text>
        </View>
      </View>

      <View style={styles.historySection}>
        <View style={styles.historyHeader}>
          <Text style={styles.historyTitle}>سجل الوزن</Text>
          <TouchableOpacity style={styles.addButton}>
            <Text style={styles.addButtonText}>+ إضافة</Text>
          </TouchableOpacity>
        </View>
        {weightReadings.map((reading) => (
          <View key={reading.id} style={styles.weightHistoryItem}>
            <View style={styles.weightHistoryLeft}>
              <Text style={styles.weightHistoryValue}>
                {reading.weight} كجم
              </Text>
              <Text style={styles.weightHistoryWeek}>
                الأسبوع {reading.week}
              </Text>
            </View>
            <Text style={styles.weightHistoryDate}>
              {formatDate(reading.date)}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );

  const renderLabsTab = () => (
    <View style={styles.tabContent}>
      <View style={styles.labsHeader}>
        <Text style={styles.sectionTitle}>التحاليل والفحوصات</Text>
        <TouchableOpacity style={styles.addButton}>
          <Text style={styles.addButtonText}>+ إضافة</Text>
        </TouchableOpacity>
      </View>

      {labResults.map((result) => (
        <View key={result.id} style={styles.labCard}>
          <View style={styles.labHeader}>
            <Text style={styles.labIcon}>
              {result.category === "blood"
                ? "🩸"
                : result.category === "urine"
                  ? "🧪"
                  : result.category === "ultrasound"
                    ? "🔊"
                    : "📋"}
            </Text>
            <View style={styles.labInfo}>
              <Text style={styles.labName}>{result.testName}</Text>
              <Text style={styles.labDate}>{formatDate(result.date)}</Text>
            </View>
          </View>
          <View style={styles.labResults}>
            <Text style={styles.labResultsText}>{result.results}</Text>
          </View>
          {result.doctorNotes && (
            <View style={styles.labNotes}>
              <Text style={styles.labNotesLabel}>ملاحظات الطبيب:</Text>
              <Text style={styles.labNotesText}>{result.doctorNotes}</Text>
            </View>
          )}
        </View>
      ))}

      <View style={styles.emptyState}>
        <Text style={styles.emptyStateEmoji}>📄</Text>
        <Text style={styles.emptyStateText}>
          يمكنك إضافة نتائج التحاليل والفحوصات هنا
        </Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>سجلك الطبي</Text>
      </View>

      {/* Tabs */}
      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, activeTab === "vitals" && styles.tabActive]}
          onPress={() => setActiveTab("vitals")}
          activeOpacity={0.7}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "vitals" && styles.tabTextActive,
            ]}
          >
            العلامات الحيوية
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === "weight" && styles.tabActive]}
          onPress={() => setActiveTab("weight")}
          activeOpacity={0.7}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "weight" && styles.tabTextActive,
            ]}
          >
            الوزن
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === "labs" && styles.tabActive]}
          onPress={() => setActiveTab("labs")}
          activeOpacity={0.7}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "labs" && styles.tabTextActive,
            ]}
          >
            التحاليل
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        {activeTab === "vitals" && renderVitalsTab()}
        {activeTab === "weight" && renderWeightTab()}
        {activeTab === "labs" && renderLabsTab()}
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
  tabContent: {
    padding: theme.spacing.xl,
  },
  vitalSection: {
    backgroundColor: theme.colors.white,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.xl,
    marginBottom: theme.spacing.lg,
    ...theme.shadows.md,
  },
  vitalHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: theme.spacing.md,
  },
  vitalIcon: {
    fontSize: 24,
    marginLeft: theme.spacing.sm,
  },
  vitalTitle: {
    flex: 1,
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.semiBold,
    color: theme.colors.textPrimary,
    textAlign: "right",
  },
  addButton: {
    backgroundColor: theme.colors.primary,
    paddingVertical: theme.spacing.xs,
    paddingHorizontal: theme.spacing.sm,
    borderRadius: theme.borderRadius.md,
  },
  addButtonText: {
    color: theme.colors.white,
    fontSize: theme.fontSize.xs,
    fontWeight: theme.fontWeight.semiBold,
  },
  latestReading: {
    backgroundColor: theme.colors.primaryLight,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing.md,
    alignItems: "center",
  },
  latestLabel: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.xs,
  },
  bpDisplay: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: theme.spacing.sm,
  },
  bpNumber: {
    alignItems: "center",
  },
  bpValue: {
    fontSize: 36,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.primary,
  },
  bpLabel: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.textSecondary,
  },
  bpSlash: {
    fontSize: 36,
    color: theme.colors.textLight,
    marginHorizontal: theme.spacing.sm,
  },
  heartRate: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.xs,
  },
  readingDate: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.textLight,
    marginBottom: theme.spacing.sm,
  },
  statusBadge: {
    paddingVertical: theme.spacing.xs,
    paddingHorizontal: theme.spacing.sm,
    borderRadius: theme.borderRadius.md,
  },
  statusText: {
    fontSize: theme.fontSize.xs,
    fontWeight: theme.fontWeight.semiBold,
    color: theme.colors.textPrimary,
  },
  sugarDisplay: {
    flexDirection: "row",
    alignItems: "baseline",
    marginBottom: theme.spacing.xs,
  },
  sugarValue: {
    fontSize: 48,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.primary,
  },
  sugarUnit: {
    fontSize: theme.fontSize.base,
    color: theme.colors.textSecondary,
    marginRight: theme.spacing.xs,
  },
  sugarType: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.xs,
  },
  historySection: {
    marginTop: theme.spacing.sm,
  },
  historyHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: theme.spacing.sm,
  },
  historyTitle: {
    fontSize: theme.fontSize.base,
    fontWeight: theme.fontWeight.semiBold,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.sm,
    textAlign: "right",
  },
  historyItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: theme.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.gray100,
  },
  historyLeft: {
    flex: 1,
  },
  historyValue: {
    fontSize: theme.fontSize.base,
    fontWeight: theme.fontWeight.medium,
    color: theme.colors.textPrimary,
    textAlign: "right",
  },
  historyDate: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.textSecondary,
    textAlign: "right",
    marginTop: 2,
  },
  historyStatus: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  weightSummary: {
    flexDirection: "row",
    gap: theme.spacing.md,
    marginBottom: theme.spacing.lg,
  },
  weightCard: {
    flex: 1,
    backgroundColor: theme.colors.white,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    alignItems: "center",
    ...theme.shadows.sm,
  },
  weightLabel: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.xs,
  },
  weightValue: {
    fontSize: theme.fontSize["2xl"],
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.textPrimary,
  },
  weightChart: {
    backgroundColor: theme.colors.white,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.xl,
    marginBottom: theme.spacing.lg,
    ...theme.shadows.md,
  },
  chartTitle: {
    fontSize: theme.fontSize.base,
    fontWeight: theme.fontWeight.semiBold,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.md,
    textAlign: "right",
  },
  chartPlaceholder: {
    height: 200,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: theme.colors.gray100,
    borderRadius: theme.borderRadius.lg,
  },
  chartEmoji: {
    fontSize: 48,
    marginBottom: theme.spacing.sm,
  },
  chartText: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
  },
  weightHistoryItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: theme.colors.white,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing.sm,
    ...theme.shadows.sm,
  },
  weightHistoryLeft: {
    flex: 1,
  },
  weightHistoryValue: {
    fontSize: theme.fontSize.base,
    fontWeight: theme.fontWeight.semiBold,
    color: theme.colors.textPrimary,
    textAlign: "right",
  },
  weightHistoryWeek: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.textSecondary,
    textAlign: "right",
    marginTop: 2,
  },
  weightHistoryDate: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.textLight,
  },
  labsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: theme.spacing.md,
  },
  sectionTitle: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.textPrimary,
    textAlign: "right",
  },
  labCard: {
    backgroundColor: theme.colors.white,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing.md,
    ...theme.shadows.sm,
  },
  labHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: theme.spacing.sm,
  },
  labIcon: {
    fontSize: 24,
    marginLeft: theme.spacing.sm,
  },
  labInfo: {
    flex: 1,
  },
  labName: {
    fontSize: theme.fontSize.base,
    fontWeight: theme.fontWeight.semiBold,
    color: theme.colors.textPrimary,
    textAlign: "right",
  },
  labDate: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.textSecondary,
    textAlign: "right",
    marginTop: 2,
  },
  labResults: {
    backgroundColor: theme.colors.gray100,
    padding: theme.spacing.sm,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.sm,
  },
  labResultsText: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textPrimary,
    textAlign: "right",
    lineHeight: 20,
  },
  labNotes: {
    borderTopWidth: 1,
    borderTopColor: theme.colors.gray100,
    paddingTop: theme.spacing.sm,
  },
  labNotesLabel: {
    fontSize: theme.fontSize.xs,
    fontWeight: theme.fontWeight.semiBold,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.xs,
    textAlign: "right",
  },
  labNotesText: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textPrimary,
    textAlign: "right",
    lineHeight: 20,
  },
  emptyState: {
    alignItems: "center",
    paddingVertical: theme.spacing["2xl"],
  },
  emptyStateEmoji: {
    fontSize: 60,
    marginBottom: theme.spacing.md,
  },
  emptyStateText: {
    fontSize: theme.fontSize.base,
    color: theme.colors.textSecondary,
    textAlign: "center",
  },
});
