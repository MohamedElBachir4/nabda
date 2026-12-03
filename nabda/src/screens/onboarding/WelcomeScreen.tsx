import React from "react";
import { View, Text, StyleSheet, Platform, I18nManager } from "react-native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";
import { Screen } from "../../components/Screen";
import { Button } from "../../ui";

I18nManager.forceRTL(true);
I18nManager.allowRTL(true);

type Props = {
  navigation: StackNavigationProp<RootStackParamList, "Welcome">;
};

export default function WelcomeScreen({ navigation }: Props) {
  return (
    <Screen variant="auth">
      <View style={styles.content}>
        <View style={styles.logo}>
          <Text style={styles.logoLetter}>ن</Text>
        </View>
        <Text style={styles.brand}>نَبضة</Text>
        <Text style={styles.tagline}>تسعة أشهر… بوضوح وهدوء</Text>
        <Text style={styles.desc}>
          رفيقة حمل حديثة تجمع المتابعة الطبية، المواعيد، والمساعدة الذكية في تجربة واحدة بسيطة.
        </Text>
      </View>
      <View style={styles.footer}>
        <Button title="ابدئي الآن" onPress={() => navigation.navigate("SignIn")} />
        <Text style={styles.legal}>بالمتابعة توافقين على الشروط وسياسة الخصوصية</Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: theme.spacing.xl,
    ...(Platform.OS === "web"
      ? { maxWidth: 480, alignSelf: "center", width: "100%" as any }
      : {}),
  },
  logo: {
    width: 88,
    height: 88,
    borderRadius: 28,
    backgroundColor: theme.colors.white,
    borderWidth: 1,
    borderColor: theme.colors.hairline,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 18,
    ...theme.shadows.md,
  },
  logoLetter: { fontSize: 40, fontWeight: "800", color: theme.colors.primary },
  brand: { fontSize: 48, fontWeight: "800", color: theme.colors.textPrimary },
  tagline: {
    marginTop: 8,
    fontSize: theme.fontSize.lg,
    color: theme.colors.primaryDark,
    fontWeight: theme.fontWeight.semiBold,
  },
  desc: {
    marginTop: 16,
    textAlign: "center",
    color: theme.colors.textSecondary,
    lineHeight: 26,
    fontSize: theme.fontSize.base,
  },
  footer: {
    padding: theme.spacing.xl,
    ...(Platform.OS === "web"
      ? { maxWidth: 480, alignSelf: "center", width: "100%" as any }
      : {}),
  },
  legal: {
    marginTop: 14,
    textAlign: "center",
    color: theme.colors.textLight,
    fontSize: 11,
    lineHeight: 18,
  },
});
