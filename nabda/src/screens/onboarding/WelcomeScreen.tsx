import React from "react";
import { View, Text, StyleSheet, Platform, I18nManager, Image } from "react-native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";
import { brand } from "../../constants/brand";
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
        <Image source={brand.logo} style={styles.logo} resizeMode="cover" />
        <Text style={styles.brand}>{brand.name}</Text>
        <Text style={styles.tagline}>{brand.tagline}</Text>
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
    width: 128,
    height: 128,
    borderRadius: 32,
    backgroundColor: theme.colors.white,
    borderWidth: 1,
    borderColor: theme.colors.hairline,
    marginBottom: 18,
    ...theme.shadows.md,
  },
  brand: {
    fontSize: 30,
    fontWeight: "800",
    color: theme.colors.textPrimary,
    textAlign: "center",
  },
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
