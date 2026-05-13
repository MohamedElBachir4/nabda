declare var require: any;

import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,  
  ScrollView,
  Dimensions,
  Alert,
  ActivityIndicator,
  Platform,
} from "react-native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";
import { useAuth } from "../../hooks/useAuth";
import { calculatePregnancyWeek, calculateEDD } from "../../utils/dateCalculations";
import { ScrollWrapper } from "../../components/ScrollWrapper";

let DateTimePicker: any = null;
if (Platform.OS !== "web") {
  DateTimePicker = require("@react-native-community/datetimepicker").default;
}

const { width } = Dimensions.get("window");

type OnboardingNavigationProp = StackNavigationProp<RootStackParamList, "Welcome">; // Reusing Welcome context if needed

interface Props { navigation: OnboardingNavigationProp; }

const STEPS = [
  { id: "name", title: "ما هو اسمكِ؟", subtitle: "اختياري — لنتمكن من تخصيص تجربتكِ.", optional: true },
  { id: "date", title: "تاريخ أول يوم من آخر دورة شهرية؟", subtitle: "ضروري لحساب المتوقع لموعد الولادة.", optional: false },
  { id: "history", title: "هل هذا حملكِ الأول؟", subtitle: "تساعدنا هذه المعلومات في تقديم نصائح أدق.", optional: false },
  { id: "medical", title: "معلومات صحية", subtitle: "اختياري — الوزن، الطول، وحالات طبية.", optional: true },
];

export default function OnboardingScreen({ navigation }: Props) {
  const { user, updateProfile } = useAuth();
  const [currentStep, setCurrentStep] = useState(0);
  const [loading, setLoading] = useState(false);

  // Form State
  const [name, setName] = useState("");
  const [lmpDate, setLmpDate] = useState(new Date());
  const [isFirstPregnancy, setIsFirstPregnancy] = useState(true);
  const [previousBirths, setPreviousBirths] = useState("0");
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [conditions, setConditions] = useState<string[]>([]);

  const progress = ((currentStep + 1) / STEPS.length) * 100;

  const handleNext = async () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleFinish();
    }
  };

  const handleSkip = () => {
    if (STEPS[currentStep].optional) {
      handleNext();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleFinish = async () => {
    setLoading(true);
    try {
      const edd = calculateEDD(lmpDate);
      const currentWeek = calculatePregnancyWeek(lmpDate);

      // Validate that pregnancy week is within normal range (1-40 weeks)
      if (currentWeek > 40) {
        Alert.alert(
          "تاريخ غير صالح",
          "تاريخ آخر دورة شهرية المدخل يفيد بأنكِ في الأسبوع " + currentWeek + " من الحمل، وهو يتجاوز المدة الطبيعية (40 أسبوع). الرجاء اختيار تاريخ صحيح."
        );
        setLoading(false);
        return;
      }

      await updateProfile({
        name: name.trim() || undefined,
        lmp_date: lmpDate.toISOString().split("T")[0],
        edd: edd.toISOString().split("T")[0],
        current_week: currentWeek,
        is_first_pregnancy: isFirstPregnancy,
        previous_pregnancies: parseInt(previousBirths) || 0,
        weight: weight ? parseFloat(weight) : undefined,
        height: height ? parseFloat(height) : undefined,
        medical_conditions: conditions,
        onboarding_completed: true,
      });

      // navigation.navigate("Dashboard"); // NOT NEEDED: RootNavigator re-renders automatically
    } catch (err: any) {
      console.error("Onboarding Error:", err);
      Alert.alert(
        "خطأ في الحفظ",
        `حدثت مشكلة أثناء حفظ بياناتك: ${err.message || "تأكدي من تحديث قاعدة البيانات."}`
      );
    } finally {
      setLoading(false);
    }
  };

  const toggleCondition = (c: string) => {
    setConditions((prev: string[]) => prev.includes(c) ? prev.filter((x: string) => x !== c) : [...prev, c]);
  };

  const renderStepContent = () => {
    const step = STEPS[currentStep];
    switch (step.id) {
      case "name":
        return (
          <View style={styles.stepContent}>
            <TextInput
              style={styles.input}
              placeholder="اكتبي اسمكِ هنا..."
              placeholderTextColor={theme.colors.textLight}
              value={name}
              onChangeText={setName}
              textAlign="right"
            />
          </View>
        );
      case "date":
        return (
          <View style={styles.stepContent}>
            {Platform.OS === "web" ? (
              <View style={styles.datePickerContainer}>
                <Text style={{ fontSize: 14, color: theme.colors.textSecondary, textAlign: "right", marginBottom: 8, paddingHorizontal: 16, paddingTop: 12 }}>اختاري تاريخ آخر دورة شهرية:</Text>
                <View style={{ flexDirection: "row", justifyContent: "center", gap: 8, padding: 12 }}>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 12, color: theme.colors.textSecondary, textAlign: "center", marginBottom: 4 }}>اليوم</Text>
                    <ScrollView style={{ height: 120, backgroundColor: theme.colors.background, borderRadius: 12 }} showsVerticalScrollIndicator={false}>
                      {Array.from({ length: 31 }, (_: any, i: number) => i + 1).map((d: number) => (
                        <TouchableOpacity key={d} onPress={() => { const nd = new Date(lmpDate); nd.setDate(d); setLmpDate(nd); }} style={{ paddingVertical: 8, backgroundColor: lmpDate.getDate() === d ? theme.colors.primary : "transparent", borderRadius: 8, marginVertical: 1 }}>
                          <Text style={{ textAlign: "center", fontSize: 16, color: lmpDate.getDate() === d ? "white" : theme.colors.textPrimary, fontWeight: lmpDate.getDate() === d ? "bold" : "normal" }}>{d}</Text>
                        </TouchableOpacity>
                      ))}
                    </ScrollView>
                  </View>
                  <View style={{ flex: 1.3 }}>
                    <Text style={{ fontSize: 12, color: theme.colors.textSecondary, textAlign: "center", marginBottom: 4 }}>الشهر</Text>
                    <ScrollView style={{ height: 120, backgroundColor: theme.colors.background, borderRadius: 12 }} showsVerticalScrollIndicator={false}>
                      {["جانفي","فيفري","مارس","أفريل","ماي","جوان","جويلية","أوت","سبتمبر","أكتوبر","نوفمبر","ديسمبر"].map((m, i) => (
                        <TouchableOpacity key={i} onPress={() => { const nd = new Date(lmpDate); nd.setMonth(i); setLmpDate(nd); }} style={{ paddingVertical: 8, backgroundColor: lmpDate.getMonth() === i ? theme.colors.primary : "transparent", borderRadius: 8, marginVertical: 1 }}>
                          <Text style={{ textAlign: "center", fontSize: 14, color: lmpDate.getMonth() === i ? "white" : theme.colors.textPrimary, fontWeight: lmpDate.getMonth() === i ? "bold" : "normal" }}>{m}</Text>
                        </TouchableOpacity>
                      ))}
                    </ScrollView>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 12, color: theme.colors.textSecondary, textAlign: "center", marginBottom: 4 }}>السنة</Text>
                    <ScrollView style={{ height: 120, backgroundColor: theme.colors.background, borderRadius: 12 }} showsVerticalScrollIndicator={false}>
                      {[2024, 2025, 2026].map(y => (
                        <TouchableOpacity key={y} onPress={() => { const nd = new Date(lmpDate); nd.setFullYear(y); setLmpDate(nd); }} style={{ paddingVertical: 8, backgroundColor: lmpDate.getFullYear() === y ? theme.colors.primary : "transparent", borderRadius: 8, marginVertical: 1 }}>
                          <Text style={{ textAlign: "center", fontSize: 16, color: lmpDate.getFullYear() === y ? "white" : theme.colors.textPrimary, fontWeight: lmpDate.getFullYear() === y ? "bold" : "normal" }}>{y}</Text>
                        </TouchableOpacity>
                      ))}
                    </ScrollView>
                  </View>
                </View>
              </View>
            ) : (
              <View style={styles.datePickerContainer}>
                {DateTimePicker && (
                  <DateTimePicker
                    value={lmpDate}
                    mode="date"
                    display="spinner"
                    onChange={(_: any, date?: Date) => date && setLmpDate(date)}
                    maximumDate={new Date()}
                    textColor={theme.colors.textPrimary}
                  />
                )}
              </View>
            )}
            <View style={{ backgroundColor: theme.colors.primaryLight, borderRadius: 16, padding: 16, marginTop: 12 }}>
              <Text style={{ fontSize: 16, color: theme.colors.primary, fontWeight: "bold", textAlign: "center" }}>
                تاريخ الولادة المتوقع: {calculateEDD(lmpDate).toLocaleDateString("ar-EG")}
              </Text>
              <Text style={{ fontSize: 14, color: theme.colors.textSecondary, textAlign: "center", marginTop: 6 }}>
                أنتِ في الأسبوع {calculatePregnancyWeek(lmpDate)} من الحمل
              </Text>
              <Text style={{ fontSize: 14, color: theme.colors.textSecondary, textAlign: "center", marginTop: 4 }}>
                باقي {Math.max(0, 280 - Math.floor((new Date().getTime() - lmpDate.getTime()) / (1000 * 60 * 60 * 24)))} يومًا للولادة
              </Text>
              <View style={{ borderTopWidth: 1, borderTopColor: theme.colors.primary, marginTop: 12, paddingTop: 12 }}>
                <Text style={{ fontSize: 13, color: theme.colors.textPrimary, textAlign: "center", lineHeight: 20 }}>
                  <Text style={{ fontWeight: "bold" }}>💡 كيف نحسب موعد الولادة؟</Text>
                  {"\n"}
                  نضيف 280 يومًا (40 أسبوعًا) إلى تاريخ آخر دورة شهرية، وهو المعيار الطبي العالمي لحساب موعد الولادة المتوقع.
                </Text>
              </View>
            </View>
          </View>
        );
      case "history":
        return (
          <View style={styles.stepContent}>
            <TouchableOpacity
              style={[styles.optionCard, isFirstPregnancy === true && styles.optionCardActive]}
              onPress={() => setIsFirstPregnancy(true)}
            >
              <Text style={[styles.optionLabel, isFirstPregnancy === true && styles.optionLabelActive]}>نعم، هذا طفلي الأول</Text>
              <Text style={styles.optionEmoji}>👶</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.optionCard, isFirstPregnancy === false && styles.optionCardActive]}
              onPress={() => setIsFirstPregnancy(false)}
            >
              <Text style={[styles.optionLabel, isFirstPregnancy === false && styles.optionLabelActive]}>لا، لدي تجارب سابقة</Text>
              <Text style={styles.optionEmoji}>👩‍👧‍👦</Text>
            </TouchableOpacity>
            {!isFirstPregnancy && (
              <TextInput
                style={[styles.input, { marginTop: 10 }]}
                placeholder="عدد الولادات السابقة؟"
                placeholderTextColor={theme.colors.textLight}
                value={previousBirths}
                onChangeText={setPreviousBirths}
                keyboardType="numeric"
                textAlign="right"
              />
            )}
          </View>
        );
      case "medical":
        return (
          <View style={styles.stepContent}>
            <View style={{ flexDirection: "row", gap: 10 }}>
              <TextInput
                style={[styles.input, { flex: 1 }]}
                placeholder="الطول (سم)"
                value={height}
                onChangeText={setHeight}
                keyboardType="numeric"
                textAlign="center"
              />
              <TextInput
                style={[styles.input, { flex: 1 }]}
                placeholder="الوزن (كغ)"
                value={weight}
                onChangeText={setWeight}
                keyboardType="numeric"
                textAlign="center"
              />
            </View>
            <Text style={[styles.sectionLabel, { marginTop: 10 }]}>حالات مزمنة (سكري، ضغط...)</Text>
            <View style={styles.tagsContainer}>
              {["سكري", "ضغط دم", "أنيميا", "غدة درقية", "حساسية"].map(c => (
                <TouchableOpacity
                  key={c}
                  style={[styles.tag, conditions.includes(c) && styles.tagActive]}
                  onPress={() => toggleCondition(c)}
                >
                  <Text style={[styles.tagText, conditions.includes(c) && styles.tagTextActive]}>{c}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        );
      default:
        return null;
    }
  };

  const onboardingInner = (
    <View style={styles.header}>
      <Text style={styles.stepTitle}>{STEPS[currentStep].title}</Text>
      <Text style={styles.stepSubtitle}>{STEPS[currentStep].subtitle}</Text>
      {renderStepContent()}
    </View>
  );

  return (
    <View style={styles.container}>
      {/* ProgressBar */}
      <View style={styles.progressContainer}>
        <View style={[styles.progressBar, { width: `${progress}%` }]} />
      </View>

      <View style={styles.topActions}>
        {STEPS[currentStep].optional && (
          <TouchableOpacity onPress={handleSkip} style={styles.skipBtn}>
            <Text style={styles.skipText}>تخطّي</Text>
          </TouchableOpacity>
        )}
      </View>

      <ScrollWrapper contentContainerStyle={styles.scrollContent}>
        {onboardingInner}
      </ScrollWrapper>

      {/* Footer Navigation */}
      <View style={styles.footerOuter}>
        <View style={styles.footer}>
          <TouchableOpacity
            style={[styles.nextButton, loading && styles.disabledButton]}
            onPress={handleNext}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text style={styles.nextButtonText}>
                {currentStep === STEPS.length - 1 ? "ابدئي الآن" : "التالي"}
              </Text>
            )}
          </TouchableOpacity>

          {currentStep > 0 && (
            <TouchableOpacity style={styles.backButton} onPress={handleBack}>
              <Text style={styles.backButtonText}>رجوع</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: theme.colors.background,
    ...(Platform.OS === "web" ? { height: "calc(100vh - 0px)" as any, overflow: "hidden" as any } : {}),
  },
  progressContainer: {
    height: 6,
    backgroundColor: theme.colors.gray200,
    width: "100%",
    marginTop: Platform.OS === "ios" ? 60 : 30,
    ...(Platform.OS === "web" ? { maxWidth: 600, alignSelf: "center" as any } : {}),
  },
  progressBar: {
    height: "100%",
    backgroundColor: theme.colors.primary,
  },
  topActions: {
    height: 40,
    justifyContent: "center",
    paddingHorizontal: theme.spacing.xl,
    ...(Platform.OS === "web" ? { maxWidth: 600, alignSelf: "center", width: "100%" as any } : {}),
  },
  skipBtn: { alignSelf: "flex-start" },
  skipText: { color: theme.colors.textSecondary, fontWeight: "500" },
  scrollContent: {
    flexGrow: 1,
    padding: theme.spacing.xl,
    paddingTop: theme.spacing.md,
    ...(Platform.OS === "web" ? { maxWidth: 600, alignSelf: "center", width: "100%" as any } : {}),
  },
  header: { marginBottom: theme.spacing.xl },
  stepTitle: {
    fontSize: theme.fontSize["2xl"],
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.textPrimary,
    textAlign: "right",
    lineHeight: 34,
  },
  stepSubtitle: {
    fontSize: theme.fontSize.base,
    color: theme.colors.textSecondary,
    textAlign: "right",
    marginTop: 8,
  },
  stepContent: { flex: 1, gap: theme.spacing.md },
  input: {
    backgroundColor: theme.colors.white,
    borderRadius: 16,
    padding: 16,
    fontSize: theme.fontSize.base,
    color: theme.colors.textPrimary,
    borderWidth: 1,
    borderColor: theme.colors.cardBorder,
  },
  optionCard: {
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: theme.colors.white,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1.5,
    borderColor: theme.colors.cardBorder,
  },
  optionCardActive: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.primaryLight,
  },
  optionLabel: {
    fontSize: theme.fontSize.base,
    color: theme.colors.textPrimary,
    fontWeight: theme.fontWeight.semiBold,
  },
  optionLabelActive: { color: theme.colors.primaryDark },
  optionEmoji: { fontSize: 20 },
  datePickerContainer: {
    backgroundColor: theme.colors.white,
    borderRadius: 18,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: theme.colors.cardBorder,
  },
  datePreview: {
    textAlign: "center",
    color: theme.colors.primary,
    fontWeight: theme.fontWeight.bold,
    marginTop: 10,
    fontSize: theme.fontSize.lg,
  },
  sectionLabel: { fontSize: theme.fontSize.sm, color: theme.colors.textSecondary, textAlign: "right" },
  tagsContainer: { flexDirection: "row", flexWrap: "wrap", gap: 10, justifyContent: "flex-end" },
  tag: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: theme.colors.white,
    borderWidth: 1,
    borderColor: theme.colors.cardBorder,
  },
  tagActive: { backgroundColor: theme.colors.primary, borderColor: theme.colors.primary },
  tagText: { color: theme.colors.textPrimary, fontSize: theme.fontSize.sm },
  tagTextActive: { color: "white", fontWeight: "bold" },
  footerOuter: {
    width: "100%",
    backgroundColor: theme.colors.background,
  },
  footer: {
    padding: theme.spacing.xl,
    paddingBottom: theme.spacing["2xl"] || 32,
    gap: theme.spacing.sm,
    ...(Platform.OS === "web" ? { maxWidth: 600, alignSelf: "center", width: "100%" as any } : {}),
  },
  nextButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: "center",
    ...theme.shadows.md,
  },
  nextButtonText: {
    color: "white",
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.bold,
  },
  backButton: { alignItems: "center", paddingVertical: 8 },
  backButtonText: { color: theme.colors.textSecondary, fontSize: theme.fontSize.base },
  disabledButton: { backgroundColor: theme.colors.gray400 },
});

