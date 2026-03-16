import React, { useState, useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Image,
  Dimensions,
} from "react-native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";
import { useAuth } from "../../hooks/useAuth";
import { useMeasurements } from "../../hooks/useMeasurements";
import {
  getBloodPressureStatus,
  getBloodSugarStatus,
  calculateWeightGain,
  getLatestReading,
  formatDate,
} from "../../data/medicalRecordsData";
import { LineChart } from "react-native-chart-kit";

const screenWidth = Dimensions.get("window").width;

type MedicalRecordsScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  "MedicalRecords"
>;

interface Props {
  navigation: MedicalRecordsScreenNavigationProp;
}

export default function MedicalRecordsScreen({ navigation, route }: Props & { route: any }) {
  const { user } = useAuth();
  const { 
    bpReadings, 
    sugarReadings, 
    weightReadings, 
    labResults, 
    ultrasounds, 
    loading 
  } = useMeasurements(user);

  const getInitialTab = () => {
    const name = route?.name;
    if (name === "LabResults") return "labs";
    if (name === "Ultrasound") return "ultrasound";
    if (name === "Measurements") return "vitals";
    return "vitals";
  };

  const [activeTab, setActiveTab] = useState<"vitals" | "weight" | "labs" | "ultrasound">(
    getInitialTab(),
  );

  const latestBP = getLatestReading(bpReadings);
  const latestSugar = getLatestReading(sugarReadings);
  const latestWeight = getLatestReading(weightReadings);

  const initialWeight = useMemo(() => 
    weightReadings.length > 0 ? [...weightReadings].sort((a, b) => a.date.getTime() - b.date.getTime())[0].weight : 0,
  [weightReadings]);

  const weightGain = latestWeight
    ? calculateWeightGain(latestWeight.weight, initialWeight)
    : 0;

  const chartConfig = {
    backgroundColor: theme.colors.white,
    backgroundGradientFrom: theme.colors.white,
    backgroundGradientTo: theme.colors.white,
    decimalPlaces: 1,
    color: (opacity = 1) => `rgba(232, 136, 154, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(100, 100, 100, ${opacity})`,
    style: {
      borderRadius: 16,
    },
    propsForDots: {
      r: "6",
      strokeWidth: "2",
      stroke: theme.colors.primary,
    },
  };

  const renderVitalsTab = () => (
    <View style={styles.tabContent}>
      {/* Blood Pressure Section */}
      <View style={styles.vitalSection}>
        <View style={styles.vitalHeader}>
          <Text style={styles.vitalIcon}>🩺</Text>
          <Text style={styles.vitalTitle}>ضغط الدم</Text>
          <TouchableOpacity 
            style={styles.addButton}
            onPress={() => navigation.navigate("AddReading", { type: "bp" })}
          >
            <Text style={styles.addButtonText}>+ إضافة</Text>
          </TouchableOpacity>
        </View>

        {latestBP ? (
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
        ) : (
          <Text style={styles.emptyText}>لا توجد قراءات حتى الآن</Text>
        )}

        {bpReadings.length > 1 && (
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
        )}
      </View>

      {/* Blood Sugar Section */}
      <View style={styles.vitalSection}>
        <View style={styles.vitalHeader}>
          <Text style={styles.vitalIcon}>🩸</Text>
          <Text style={styles.vitalTitle}>سكر الدم</Text>
          <TouchableOpacity 
            style={styles.addButton}
            onPress={() => navigation.navigate("AddReading", { type: "sugar" })}
          >
            <Text style={styles.addButtonText}>+ إضافة</Text>
          </TouchableOpacity>
        </View>

        {latestSugar ? (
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
        ) : (
          <Text style={styles.emptyText}>لا توجد قراءات حتى الآن</Text>
        )}

        {sugarReadings.length > 1 && (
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
        )}
      </View>
    </View>
  );

  const renderWeightTab = () => {
    const sortedWeight = [...weightReadings].sort((a, b) => a.date.getTime() - b.date.getTime());
    const dataPoints = sortedWeight.map(w => w.weight);
    const labels = sortedWeight.length > 3 ? sortedWeight.map(w => `أسبوع ${w.week}`).filter((_, i) => i % 2 === 0) : sortedWeight.map(w => `أ${w.week}`);

    return (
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
          {sortedWeight.length > 1 ? (
            <LineChart
              data={{
                labels: labels,
                datasets: [{ data: dataPoints }],
              }}
              width={screenWidth - 64}
              height={220}
              chartConfig={chartConfig}
              bezier
              style={{
                marginVertical: 8,
                borderRadius: 16,
              }}
            />
          ) : (
            <View style={styles.chartPlaceholder}>
              <Text style={styles.chartEmoji}>📊</Text>
              <Text style={styles.chartText}>أضيفي قراءتين على الأقل لمشاهدة المنحنى</Text>
            </View>
          )}
        </View>

        <View style={styles.historySection}>
          <View style={styles.historyHeader}>
            <Text style={styles.historyTitle}>سجل الوزن</Text>
            <TouchableOpacity 
              style={styles.addButton}
              onPress={() => navigation.navigate("AddReading", { type: "weight" })}
            >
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
  };

  const renderLabsTab = () => (
    <View style={styles.tabContent}>
      <View style={styles.labsHeader}>
        <Text style={styles.sectionTitle}>التحاليل والفحوصات</Text>
        <TouchableOpacity 
          style={styles.addButton}
          onPress={() => navigation.navigate("AddLabResult")}
        >
          <Text style={styles.addButtonText}>+ إضافة</Text>
        </TouchableOpacity>
      </View>

      {labResults.length > 0 ? (
        labResults.map((result) => (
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
            {result.fileUri && (
                <TouchableOpacity style={styles.viewFileBtn}>
                    <Text style={styles.viewFileText}> عرض الملف المرفق 📄</Text>
                </TouchableOpacity>
            )}
          </View>
        ))
      ) : (
        <View style={styles.emptyState}>
          <Text style={styles.emptyStateEmoji}>📄</Text>
          <Text style={styles.emptyStateText}>
            يمكنك إضافة نتائج التحاليل والفحوصات هنا
          </Text>
        </View>
      )}
    </View>
  );

  const renderUltrasoundTab = () => (
    <View style={styles.tabContent}>
      <View style={styles.labsHeader}>
        <Text style={styles.sectionTitle}>معرض الإيكو (السونار)</Text>
        <TouchableOpacity 
          style={styles.addButton}
          onPress={() => navigation.navigate("AddUltrasound")}
        >
          <Text style={styles.addButtonText}>+ إضافة</Text>
        </TouchableOpacity>
      </View>

      {ultrasounds.length > 0 ? (
        <View style={styles.ultrasoundGrid}>
          {ultrasounds.map((us) => (
            <View key={us.id} style={styles.ultraCard}>
              <Image source={{ uri: us.imageUri }} style={styles.ultraImage} />
              <View style={styles.ultraInfo}>
                <Text style={styles.ultraWeek}>الأسبوع {us.week}</Text>
                <Text style={styles.ultraDate}>{formatDate(us.date)}</Text>
              </View>
            </View>
          ))}
        </View>
      ) : (
        <View style={styles.emptyState}>
          <Text style={styles.emptyStateEmoji}>🔊</Text>
          <Text style={styles.emptyStateText}>سجلي رحلة طفلك بالصور</Text>
        </View>
      )}
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Text style={styles.backText}>← رجوع</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>سجلك الطبي</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Tabs */}
      <View style={styles.tabsMenu}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabsScroll}>
            {(["vitals", "weight", "labs", "ultrasound"] as const).map((t) => (
                <TouchableOpacity
                    key={t}
                    style={[styles.tabItem, activeTab === t && styles.tabItemActive]}
                    onPress={() => setActiveTab(t)}
                >
                    <Text style={[styles.tabItemText, activeTab === t && styles.tabItemTextActive]}>
                        {t === "vitals" ? "العلامات" : t === "weight" ? "الوزن" : t === "labs" ? "التحاليل" : "السونار"}
                    </Text>
                </TouchableOpacity>
            ))}
        </ScrollView>
      </View>

      {loading ? (
        <View style={styles.loader}>
            <ActivityIndicator size="large" color={theme.colors.primary} />
            <Text style={styles.loaderText}>جاري تحميل بياناتك...</Text>
        </View>
      ) : (
        <ScrollView style={styles.scroll}>
            {activeTab === "vitals" && renderVitalsTab()}
            {activeTab === "weight" && renderWeightTab()}
            {activeTab === "labs" && renderLabsTab()}
            {activeTab === "ultrasound" && renderUltrasoundTab()}
            <View style={{ height: 40 }} />
        </ScrollView>
      )}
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
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    ...theme.shadows.sm,
  },
  backBtn: { padding: 4 },
  backText: { color: theme.colors.textSecondary, fontSize: 13 },
  headerTitle: {
    fontSize: theme.fontSize.xl,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.textPrimary,
  },
  tabsMenu: {
    backgroundColor: theme.colors.white,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.cardBorder,
  },
  tabsScroll: { paddingHorizontal: theme.spacing.md },
  tabItem: {
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 3,
    borderBottomColor: "transparent",
  },
  tabItemActive: {
    borderBottomColor: theme.colors.primary,
  },
  tabItemText: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    fontWeight: "500",
  },
  tabItemTextActive: {
    color: theme.colors.primary,
    fontWeight: "bold",
  },
  scroll: { flex: 1 },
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
    borderBottomColor: theme.colors.cardBorder,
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
    height: 150,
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
  sectionTitle: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.textPrimary,
    textAlign: "right",
  },
  labsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: theme.spacing.md,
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
    borderTopColor: theme.colors.cardBorder,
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
  viewFileBtn: { marginVertical: 8, padding: 8, backgroundColor: theme.colors.primaryLight, borderRadius: 8, alignItems: "center" },
  viewFileText: { color: theme.colors.primary, fontSize: 13, fontWeight: "600" },
  ultrasoundGrid: { flexDirection: "row", flexWrap: "wrap", gap: theme.spacing.md },
  ultraCard: { width: "47%", backgroundColor: theme.colors.white, borderRadius: 12, overflow: "hidden", ...theme.shadows.sm },
  ultraImage: { width: "100%", height: 120 },
  ultraInfo: { padding: 8 },
  ultraWeek: { fontSize: 13, fontWeight: "bold", color: theme.colors.textPrimary, textAlign: "right" },
  ultraDate: { fontSize: 10, color: theme.colors.textSecondary, textAlign: "right" },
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
  emptyText: { textAlign: "center", color: theme.colors.textLight, marginVertical: 20 },
  loader: { flex: 1, justifyContent: "center", alignItems: "center", padding: 40 },
  loaderText: { marginTop: 16, color: theme.colors.textSecondary },
});
