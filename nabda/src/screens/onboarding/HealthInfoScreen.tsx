import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { ScrollWrapper } from "../../components/ScrollWrapper";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";
import { useAppDispatch } from "../../hooks/useRedux";
import { setUser, setOnboardingCompleted } from "../../store/slices/userSlice";
import {
  calculatePregnancyWeek,
  calculateEDD,
} from "../../utils/dateCalculations";

type HealthInfoScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  "HealthInfo"
>;

interface Props {
  navigation: HealthInfoScreenNavigationProp;
}

const COMMON_CONDITIONS = [
  "سكري",
  "ضغط دم",
  "أنيميا",
  "الغدة الدرقية",
  "الربو",
];

export default function HealthInfoScreen({ navigation }: Props) {
  const dispatch = useAppDispatch();
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [selectedConditions, setSelectedConditions] = useState<string[]>([]);

  const toggleCondition = (condition: string) => {
    if (selectedConditions.includes(condition)) {
      setSelectedConditions(selectedConditions.filter((c) => c !== condition));
    } else {
      setSelectedConditions([...selectedConditions, condition]);
    }
  };

  const handleComplete = () => {
    // Create user object with all collected data
    // In a real app, we would collect this data from previous screens
    const lmpDate = new Date(); // This should come from LMPDateScreen
    lmpDate.setDate(lmpDate.getDate() - 70); // Example: 10 weeks ago

    const user = {
      name: undefined, // From NameScreen
      lmpDate,
      edd: calculateEDD(lmpDate),
      currentWeek: calculatePregnancyWeek(lmpDate),
      isFirstPregnancy: true, // From PregnancyHistoryScreen
      previousPregnancies: 0,
      weight: weight ? parseFloat(weight) : undefined,
      height: height ? parseFloat(height) : undefined,
      medicalConditions: selectedConditions,
    };

    dispatch(setUser(user));
    dispatch(setOnboardingCompleted(true));
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollWrapper style={styles.scrollView}>
        <View style={styles.content}>
          <View style={styles.iconContainer}>
            <Text style={styles.emoji}>💪</Text>
          </View>

          <Text style={styles.title}>معلومات صحية</Text>
          <Text style={styles.subtitle}>ساعدينا لنقدم لكِ نصائح مخصصة</Text>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>القياسات (اختياري)</Text>

            <View style={styles.inputRow}>
              <View style={styles.inputGroup}>
                <Text style={styles.label}>الوزن (كغ)</Text>
                <TextInput
                  style={styles.input}
                  placeholder="60"
                  placeholderTextColor={theme.colors.textLight}
                  value={weight}
                  onChangeText={setWeight}
                  keyboardType="numeric"
                  textAlign="center"
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>الطول (سم)</Text>
                <TextInput
                  style={styles.input}
                  placeholder="165"
                  placeholderTextColor={theme.colors.textLight}
                  value={height}
                  onChangeText={setHeight}
                  keyboardType="numeric"
                  textAlign="center"
                />
              </View>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>حالات طبية مزمنة</Text>
            <Text style={styles.sectionSubtitle}>
              اختاري ما ينطبق عليكِ (اختياري)
            </Text>

            <View style={styles.conditionsContainer}>
              {COMMON_CONDITIONS.map((condition) => (
                <TouchableOpacity
                  key={condition}
                  style={[
                    styles.conditionChip,
                    selectedConditions.includes(condition) &&
                      styles.conditionChipSelected,
                  ]}
                  onPress={() => toggleCondition(condition)}
                  activeOpacity={0.7}
                >
                  <Text
                    style={[
                      styles.conditionText,
                      selectedConditions.includes(condition) &&
                        styles.conditionTextSelected,
                    ]}
                  >
                    {condition}
                  </Text>
                  {selectedConditions.includes(condition) && (
                    <Text style={styles.conditionCheck}>✓</Text>
                  )}
                </TouchableOpacity>
              ))}
            </View>

            <TouchableOpacity
              style={styles.noneButton}
              onPress={() => setSelectedConditions([])}
              activeOpacity={0.7}
            >
              <Text style={styles.noneButtonText}>لا يوجد</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollWrapper>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.button}
          onPress={handleComplete}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>ابدئي رحلتك ✨</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.6}
        >
          <View style={{flexDirection:"row-reverse",alignItems:"center",backgroundColor:"#ffffff",paddingHorizontal:16,paddingVertical:10,borderRadius:24,shadowColor:"#E8889A",shadowOffset:{width:0,height:4},shadowOpacity:0.12,shadowRadius:12,elevation:4,alignSelf:"flex-start"}}><Text style={{fontSize:18,color:"#E8889A",marginLeft:8}}>❯</Text><Text style={{fontSize:15,fontWeight:"700",color:"#4B5563"}}>رجوع</Text></View>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    ...(Platform.OS === "web" ? { height: "100%" as any } : {}),
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: theme.spacing.xl,
    paddingTop: theme.spacing["3xl"],
    paddingBottom: theme.spacing.xl,
  },
  iconContainer: {
    alignItems: "center",
    marginBottom: theme.spacing.xl,
  },
  emoji: {
    fontSize: 80,
  },
  title: {
    fontSize: theme.fontSize["3xl"],
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.textPrimary,
    textAlign: "center",
    marginBottom: theme.spacing.sm,
  },
  subtitle: {
    fontSize: theme.fontSize.base,
    color: theme.colors.textSecondary,
    textAlign: "center",
    marginBottom: theme.spacing["2xl"],
  },
  section: {
    marginBottom: theme.spacing.xl,
  },
  sectionTitle: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.semiBold,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.sm,
    textAlign: "right",
  },
  sectionSubtitle: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.md,
    textAlign: "right",
  },
  inputRow: {
    flexDirection: "row",
    gap: theme.spacing.md,
  },
  inputGroup: {
    flex: 1,
  },
  label: {
    fontSize: theme.fontSize.base,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.sm,
    textAlign: "center",
  },
  input: {
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.lg,
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    fontSize: theme.fontSize.base,
    color: theme.colors.textPrimary,
    ...theme.shadows.sm,
  },
  conditionsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.md,
  },
  conditionChip: {
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.lg,
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    borderWidth: 2,
    borderColor: "transparent",
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.xs,
    ...theme.shadows.sm,
  },
  conditionChipSelected: {
    backgroundColor: theme.colors.primaryLight,
    borderColor: theme.colors.primary,
  },
  conditionText: {
    fontSize: theme.fontSize.base,
    color: theme.colors.textPrimary,
  },
  conditionTextSelected: {
    color: theme.colors.primary,
    fontWeight: theme.fontWeight.semiBold,
  },
  conditionCheck: {
    fontSize: 16,
    color: theme.colors.primary,
  },
  noneButton: {
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.lg,
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    alignSelf: "flex-start",
    ...theme.shadows.sm,
  },
  noneButtonText: {
    fontSize: theme.fontSize.base,
    color: theme.colors.textSecondary,
  },
  footer: {
    padding: theme.spacing.xl,
    backgroundColor: theme.colors.background,
  },
  button: {
    backgroundColor: theme.colors.primary,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.borderRadius.xl,
    alignItems: "center",
    marginBottom: theme.spacing.md,
    ...theme.shadows.md,
  },
  buttonText: {
    color: theme.colors.white,
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.semiBold,
  },
  backButton: {
    paddingVertical: theme.spacing.sm,
    alignItems: "center",
  },
  backText: {
    color: theme.colors.textSecondary,
    fontSize: theme.fontSize.base,
  },
});
