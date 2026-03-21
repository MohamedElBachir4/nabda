import React, { useState } from "react";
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

type PregnancyHistoryScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  "PregnancyHistory"
>;

interface Props {
  navigation: PregnancyHistoryScreenNavigationProp;
}

export default function PregnancyHistoryScreen({ navigation }: Props) {
  const [isFirstPregnancy, setIsFirstPregnancy] = useState<boolean | null>(
    null,
  );
  const [previousPregnancies, setPreviousPregnancies] = useState(0);

  const handleContinue = () => {
    if (isFirstPregnancy === null) return;
    navigation.navigate("HealthInfo");
  };

  const selectOption = (isFirst: boolean) => {
    setIsFirstPregnancy(isFirst);
    if (isFirst) {
      setPreviousPregnancies(0);
    }
  };

  return (
    <ScrollWrapper style={styles.container}>
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <Text style={styles.emoji}>👶</Text>
        </View>

        <Text style={styles.title}>هذا أول حمل لي؟</Text>
        <Text style={styles.subtitle}>انتظر مولودي الأول بفارغ الصبر</Text>

        <View style={styles.optionsContainer}>
          <TouchableOpacity
            style={[
              styles.optionCard,
              isFirstPregnancy === true && styles.optionCardSelected,
            ]}
            onPress={() => selectOption(true)}
            activeOpacity={0.8}
          >
            <View style={styles.optionContent}>
              <Text style={styles.optionEmoji}>🤱</Text>
              <Text style={styles.optionTitle}>هذا أول حمل لي 😊</Text>
              <Text style={styles.optionSubtitle}>
                أنتظر مولودي الأول بفارغ الصبر
              </Text>
            </View>
            {isFirstPregnancy === true && (
              <View style={styles.checkmark}>
                <Text style={styles.checkmarkText}>✓</Text>
              </View>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.optionCard,
              isFirstPregnancy === false && styles.optionCardSelected,
            ]}
            onPress={() => selectOption(false)}
            activeOpacity={0.8}
          >
            <View style={styles.optionContent}>
              <Text style={styles.optionEmoji}>👨‍👩‍👧</Text>
              <Text style={styles.optionTitle}>لدي أطفال آخرون</Text>
              <Text style={styles.optionSubtitle}>
                لدي خبرة سابقة في الحمل والولادة
              </Text>
            </View>
            {isFirstPregnancy === false && (
              <View style={styles.checkmark}>
                <Text style={styles.checkmarkText}>✓</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>

        {isFirstPregnancy === false && (
          <View style={styles.countContainer}>
            <Text style={styles.countLabel}>عدد الولادات السابقة</Text>
            <View style={styles.counterRow}>
              <TouchableOpacity
                style={styles.counterButton}
                onPress={() =>
                  setPreviousPregnancies(Math.max(0, previousPregnancies - 1))
                }
              >
                <Text style={styles.counterButtonText}>-</Text>
              </TouchableOpacity>
              <Text style={styles.counterValue}>{previousPregnancies}</Text>
              <TouchableOpacity
                style={styles.counterButton}
                onPress={() => setPreviousPregnancies(previousPregnancies + 1)}
              >
                <Text style={styles.counterButtonText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[
            styles.button,
            isFirstPregnancy === null && styles.buttonDisabled,
          ]}
          onPress={handleContinue}
          disabled={isFirstPregnancy === null}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>التالي</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.6}
        >
          <View style={{flexDirection:"row-reverse",alignItems:"center",backgroundColor:"#ffffff",paddingHorizontal:16,paddingVertical:10,borderRadius:24,shadowColor:"#E8889A",shadowOffset:{width:0,height:4},shadowOpacity:0.12,shadowRadius:12,elevation:4,alignSelf:"flex-start"}}><Text style={{fontSize:18,color:"#E8889A",marginLeft:8}}>❯</Text><Text style={{fontSize:15,fontWeight:"700",color:"#4B5563"}}>رجوع</Text></View>
        </TouchableOpacity>
      </View>
    </ScrollWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    ...(Platform.OS === "web" ? { height: "100%" as any } : {}),
  },
  content: {
    flex: 1,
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
  optionsContainer: {
    marginTop: theme.spacing.lg,
    gap: theme.spacing.md,
  },
  optionCard: {
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.lg,
    borderWidth: 2,
    borderColor: "transparent",
    ...theme.shadows.sm,
  },
  optionCardSelected: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.primaryLight,
  },
  optionContent: {
    alignItems: "center",
  },
  optionEmoji: {
    fontSize: 50,
    marginBottom: theme.spacing.md,
  },
  optionTitle: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.semiBold,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.xs,
    textAlign: "center",
  },
  optionSubtitle: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
    textAlign: "center",
  },
  checkmark: {
    position: "absolute",
    top: theme.spacing.md,
    left: theme.spacing.md,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: theme.colors.primary,
    justifyContent: "center",
    alignItems: "center",
  },
  checkmarkText: {
    color: theme.colors.white,
    fontSize: 18,
    fontWeight: theme.fontWeight.bold,
  },
  countContainer: {
    marginTop: theme.spacing.xl,
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.lg,
    ...theme.shadows.sm,
  },
  countLabel: {
    fontSize: theme.fontSize.base,
    color: theme.colors.textPrimary,
    textAlign: "center",
    marginBottom: theme.spacing.md,
  },
  counterRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: theme.spacing.xl,
  },
  counterButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: theme.colors.primary,
    justifyContent: "center",
    alignItems: "center",
  },
  counterButtonText: {
    color: theme.colors.white,
    fontSize: theme.fontSize["2xl"],
    fontWeight: theme.fontWeight.bold,
  },
  counterValue: {
    fontSize: theme.fontSize["3xl"],
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.primary,
    minWidth: 60,
    textAlign: "center",
  },
  footer: {
    padding: theme.spacing.xl,
  },
  button: {
    backgroundColor: theme.colors.primary,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.borderRadius.xl,
    alignItems: "center",
    marginBottom: theme.spacing.md,
    ...theme.shadows.md,
  },
  buttonDisabled: {
    backgroundColor: theme.colors.gray300,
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
