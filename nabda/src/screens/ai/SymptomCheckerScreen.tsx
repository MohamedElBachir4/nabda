import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Platform,
} from "react-native";
import { ScrollWrapper } from "../../components/ScrollWrapper";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";
import { analyzeSymptom, Symptom, AIInsight } from "../../utils/aiInsights";

type SymptomCheckerScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  "SymptomChecker"
>;

interface Props {
  navigation: SymptomCheckerScreenNavigationProp;
}

const COMMON_SYMPTOMS = [
  { name: "غثيان", icon: "🤢", severity: "mild" as const },
  { name: "صداع", icon: "🤕", severity: "mild" as const },
  { name: "ألم في الظهر", icon: "🔙", severity: "mild" as const },
  { name: "تورم القدمين", icon: "🦶", severity: "mild" as const },
  { name: "حرقة المعدة", icon: "🔥", severity: "mild" as const },
  { name: "تعب وإرهاق", icon: "😴", severity: "mild" as const },
  { name: "دوخة", icon: "😵", severity: "moderate" as const },
  { name: "نزيف خفيف", icon: "🩸", severity: "moderate" as const },
  { name: "ألم في البطن", icon: "🤰", severity: "moderate" as const },
  { name: "صعوبة في التنفس", icon: "😮‍💨", severity: "severe" as const },
];

export default function SymptomCheckerScreen({ navigation }: Props) {
  const [selectedSymptom, setSelectedSymptom] = useState<string>("");
  const [customSymptom, setCustomSymptom] = useState("");
  const [severity, setSeverity] = useState<"mild" | "moderate" | "severe">(
    "mild",
  );
  const [duration, setDuration] = useState<"minutes" | "hours" | "days">(
    "hours",
  );
  const [analysis, setAnalysis] = useState<AIInsight | null>(null);

  const handleAnalyze = () => {
    const symptomName = selectedSymptom || customSymptom;
    if (!symptomName) return;

    const symptom: Symptom = {
      name: symptomName,
      severity,
      duration,
    };

    const result = analyzeSymptom(symptom);
    setAnalysis(result);
  };

  const handleReset = () => {
    setSelectedSymptom("");
    setCustomSymptom("");
    setSeverity("mild");
    setDuration("hours");
    setAnalysis(null);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <View style={{flexDirection:"row-reverse",alignItems:"center",backgroundColor:"#ffffff",paddingHorizontal:16,paddingVertical:10,borderRadius:24,shadowColor:"#E8889A",shadowOffset:{width:0,height:4},shadowOpacity:0.12,shadowRadius:12,elevation:4,alignSelf:"flex-start"}}><Text style={{fontSize:18,color:"#E8889A",marginLeft:8}}>❯</Text><Text style={{fontSize:15,fontWeight:"700",color:"#4B5563"}}>رجوع</Text></View>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>فاحص الأعراض</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollWrapper style={styles.content}>
        {!analysis ? (
          <>
            {/* Disclaimer */}
            <View style={styles.disclaimer}>
              <Text style={styles.disclaimerIcon}>⚕️</Text>
              <Text style={styles.disclaimerText}>
                هذا الفاحص للإرشاد فقط ولا يغني عن استشارة الطبيبة. في حالة
                الطوارئ، اتصلي بطبيبتك فورًا.
              </Text>
            </View>

            {/* Common Symptoms */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>الأعراض الشائعة</Text>
              <View style={styles.symptomsGrid}>
                {COMMON_SYMPTOMS.map((symptom) => (
                  <TouchableOpacity
                    key={symptom.name}
                    style={[
                      styles.symptomCard,
                      selectedSymptom === symptom.name &&
                        styles.symptomCardSelected,
                    ]}
                    onPress={() => {
                      setSelectedSymptom(symptom.name);
                      setSeverity(symptom.severity);
                      setCustomSymptom("");
                    }}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.symptomIcon}>{symptom.icon}</Text>
                    <Text style={styles.symptomName}>{symptom.name}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Custom Symptom */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>أو اكتبي العرض</Text>
              <TextInput
                style={styles.input}
                placeholder="مثال: ألم في أسفل البطن"
                value={customSymptom}
                onChangeText={(text) => {
                  setCustomSymptom(text);
                  setSelectedSymptom("");
                }}
                textAlign="right"
              />
            </View>

            {/* Severity */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>شدة العرض</Text>
              <View style={styles.optionsRow}>
                {[
                  { value: "mild" as const, label: "خفيف", color: "#4CAF50" },
                  {
                    value: "moderate" as const,
                    label: "متوسط",
                    color: "#FF9800",
                  },
                  { value: "severe" as const, label: "شديد", color: "#EF5350" },
                ].map((option) => (
                  <TouchableOpacity
                    key={option.value}
                    style={[
                      styles.optionButton,
                      severity === option.value && {
                        backgroundColor: option.color,
                        borderColor: option.color,
                      },
                    ]}
                    onPress={() => setSeverity(option.value)}
                    activeOpacity={0.7}
                  >
                    <Text
                      style={[
                        styles.optionText,
                        severity === option.value && styles.optionTextSelected,
                      ]}
                    >
                      {option.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Duration */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>منذ متى</Text>
              <View style={styles.optionsRow}>
                {[
                  { value: "minutes" as const, label: "دقائق" },
                  { value: "hours" as const, label: "ساعات" },
                  { value: "days" as const, label: "أيام" },
                ].map((option) => (
                  <TouchableOpacity
                    key={option.value}
                    style={[
                      styles.optionButton,
                      duration === option.value && styles.optionButtonSelected,
                    ]}
                    onPress={() => setDuration(option.value)}
                    activeOpacity={0.7}
                  >
                    <Text
                      style={[
                        styles.optionText,
                        duration === option.value && styles.optionTextSelected,
                      ]}
                    >
                      {option.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Analyze Button */}
            <TouchableOpacity
              style={[
                styles.analyzeButton,
                !selectedSymptom &&
                  !customSymptom &&
                  styles.analyzeButtonDisabled,
              ]}
              onPress={handleAnalyze}
              disabled={!selectedSymptom && !customSymptom}
              activeOpacity={0.7}
            >
              <Text style={styles.analyzeButtonText}>تحليل العرض</Text>
            </TouchableOpacity>
          </>
        ) : (
          <>
            {/* Analysis Result */}
            <View
              style={[
                styles.resultCard,
                {
                  borderColor:
                    analysis.priority === "urgent"
                      ? "#EF5350"
                      : analysis.priority === "high"
                        ? "#FF9800"
                        : analysis.priority === "medium"
                          ? "#FFC107"
                          : "#4CAF50",
                },
              ]}
            >
              <Text style={styles.resultIcon}>{analysis.icon}</Text>
              <Text style={styles.resultTitle}>{analysis.title}</Text>
              <Text style={styles.resultDescription}>
                {analysis.description}
              </Text>

              {analysis.priority === "urgent" && (
                <View style={styles.urgentBanner}>
                  <Text style={styles.urgentText}>
                    ⚠️ يتطلب عناية طبية فورية
                  </Text>
                </View>
              )}

              {analysis.actionable && analysis.action && (
                <TouchableOpacity
                  style={[
                    styles.actionButton,
                    {
                      backgroundColor:
                        analysis.priority === "urgent" ||
                        analysis.priority === "high"
                          ? "#EF5350"
                          : theme.colors.primary,
                    },
                  ]}
                  activeOpacity={0.7}
                >
                  <Text style={styles.actionButtonText}>
                    {analysis.action.label}
                  </Text>
                </TouchableOpacity>
              )}
            </View>

            {/* Additional Info */}
            <View style={styles.infoCard}>
              <Text style={styles.infoTitle}>نصائح عامة:</Text>
              <Text style={styles.infoText}>
                • احصلي على قسط كافٍ من الراحة
              </Text>
              <Text style={styles.infoText}>• اشربي الكثير من الماء</Text>
              <Text style={styles.infoText}>• سجلي العرض في يومياتك</Text>
              <Text style={styles.infoText}>
                • إذا استمر العرض أو ازداد سوءًا، استشيري طبيبتك
              </Text>
            </View>

            {/* Check Another Symptom */}
            <TouchableOpacity
              style={styles.resetButton}
              onPress={handleReset}
              activeOpacity={0.7}
            >
              <Text style={styles.resetButtonText}>فحص عرض آخر</Text>
            </TouchableOpacity>
          </>
        )}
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
    paddingBottom: theme.spacing.md,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    ...theme.shadows.sm,
  },
  backButton: {
    padding: theme.spacing.xs,
  },
  backIcon: {
    fontSize: 24,
    color: theme.colors.textPrimary,
  },
  headerTitle: {
    fontSize: theme.fontSize.xl,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.textPrimary,
  },
  placeholder: {
    width: 40,
  },
  content: {
    flex: 1,
    padding: theme.spacing.xl,
    ...(Platform.OS === "web" ? { maxWidth: 600, alignSelf: "center", width: "100%" as any } : {}),
  },
  disclaimer: {
    backgroundColor: "#FFF3E0",
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: theme.spacing.lg,
  },
  disclaimerIcon: {
    fontSize: 24,
    marginLeft: theme.spacing.sm,
  },
  disclaimerText: {
    flex: 1,
    fontSize: theme.fontSize.sm,
    color: "#E65100",
    textAlign: "right",
    lineHeight: 20,
  },
  section: {
    marginBottom: theme.spacing.lg,
  },
  sectionTitle: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.semiBold,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.md,
    textAlign: "right",
  },
  symptomsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: theme.spacing.sm,
  },
  symptomCard: {
    width: "31%",
    backgroundColor: theme.colors.white,
    padding: theme.spacing.sm,
    borderRadius: theme.borderRadius.lg,
    alignItems: "center",
    borderWidth: 2,
    borderColor: "transparent",
    ...theme.shadows.sm,
  },
  symptomCardSelected: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.primaryLight,
  },
  symptomIcon: {
    fontSize: 32,
    marginBottom: theme.spacing.xs,
  },
  symptomName: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.textPrimary,
    textAlign: "center",
  },
  input: {
    backgroundColor: theme.colors.white,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    fontSize: theme.fontSize.base,
    color: theme.colors.textPrimary,
    borderWidth: 1,
    borderColor: theme.colors.gray200,
  },
  optionsRow: {
    flexDirection: "row",
    gap: theme.spacing.sm,
  },
  optionButton: {
    flex: 1,
    backgroundColor: theme.colors.white,
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    borderWidth: 2,
    borderColor: theme.colors.gray200,
    alignItems: "center",
  },
  optionButtonSelected: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  optionText: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textPrimary,
    fontWeight: theme.fontWeight.medium,
  },
  optionTextSelected: {
    color: theme.colors.white,
    fontWeight: theme.fontWeight.semiBold,
  },
  analyzeButton: {
    backgroundColor: theme.colors.primary,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    alignItems: "center",
    marginTop: theme.spacing.md,
  },
  analyzeButtonDisabled: {
    backgroundColor: theme.colors.gray300,
  },
  analyzeButtonText: {
    color: theme.colors.white,
    fontSize: theme.fontSize.base,
    fontWeight: theme.fontWeight.semiBold,
  },
  resultCard: {
    backgroundColor: theme.colors.white,
    padding: theme.spacing.xl,
    borderRadius: theme.borderRadius.xl,
    alignItems: "center",
    borderWidth: 3,
    marginBottom: theme.spacing.lg,
    ...theme.shadows.md,
  },
  resultIcon: {
    fontSize: 64,
    marginBottom: theme.spacing.md,
  },
  resultTitle: {
    fontSize: theme.fontSize.xl,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.sm,
    textAlign: "center",
  },
  resultDescription: {
    fontSize: theme.fontSize.base,
    color: theme.colors.textSecondary,
    textAlign: "center",
    lineHeight: 24,
    marginBottom: theme.spacing.md,
  },
  urgentBanner: {
    backgroundColor: "#FFEBEE",
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.md,
  },
  urgentText: {
    color: "#C62828",
    fontSize: theme.fontSize.sm,
    fontWeight: theme.fontWeight.semiBold,
    textAlign: "center",
  },
  actionButton: {
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.xl,
    borderRadius: theme.borderRadius.lg,
    marginTop: theme.spacing.sm,
  },
  actionButtonText: {
    color: theme.colors.white,
    fontSize: theme.fontSize.base,
    fontWeight: theme.fontWeight.semiBold,
  },
  infoCard: {
    backgroundColor: theme.colors.white,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing.lg,
    ...theme.shadows.sm,
  },
  infoTitle: {
    fontSize: theme.fontSize.base,
    fontWeight: theme.fontWeight.semiBold,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.sm,
    textAlign: "right",
  },
  infoText: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.xs,
    textAlign: "right",
    lineHeight: 20,
  },
  resetButton: {
    backgroundColor: theme.colors.primaryLight,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    alignItems: "center",
  },
  resetButtonText: {
    color: theme.colors.primary,
    fontSize: theme.fontSize.base,
    fontWeight: theme.fontWeight.semiBold,
  },
});
