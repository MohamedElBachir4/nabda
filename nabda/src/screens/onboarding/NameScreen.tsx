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
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";

type NameScreenNavigationProp = StackNavigationProp<RootStackParamList, "Name">;

interface Props {
  navigation: NameScreenNavigationProp;
}

export default function NameScreen({ navigation }: Props) {
  const [name, setName] = useState("");

  const handleContinue = () => {
    // Name is optional, so we can continue regardless
    navigation.navigate("LMPDate");
  };

  const handleSkip = () => {
    navigation.navigate("LMPDate");
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <Text style={styles.emoji}>🤰</Text>
        </View>

        <Text style={styles.title}>أخبرينا عن نفسك</Text>
        <Text style={styles.subtitle}>لنقدم لكِ تجربة مخصصة</Text>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>الاسم</Text>
          <TextInput
            style={styles.input}
            placeholder="أدخلي اسمك"
            placeholderTextColor={theme.colors.textLight}
            value={name}
            onChangeText={setName}
            textAlign="right"
          />
          <Text style={styles.hint}>(اختياري)</Text>
        </View>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.button}
          onPress={handleContinue}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>التالي</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={handleSkip} activeOpacity={0.6}>
          <Text style={styles.skipText}>تخطي</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: theme.spacing.xl,
    paddingTop: theme.spacing["3xl"],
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
  inputContainer: {
    marginTop: theme.spacing.xl,
  },
  label: {
    fontSize: theme.fontSize.base,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.sm,
    textAlign: "right",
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
  hint: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textLight,
    marginTop: theme.spacing.xs,
    textAlign: "right",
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
  buttonText: {
    color: theme.colors.white,
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.semiBold,
  },
  skipText: {
    color: theme.colors.textSecondary,
    fontSize: theme.fontSize.base,
    textAlign: "center",
  },
});
