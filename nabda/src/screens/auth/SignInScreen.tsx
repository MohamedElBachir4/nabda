import React, { useState } from "react";
import { View, Text, StyleSheet, Platform } from "react-native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";
import { useAuth } from "../../hooks/useAuth";
import { ScrollWrapper } from "../../components/ScrollWrapper";
import { Screen } from "../../components/Screen";
import { Button, Input, Card, notify } from "../../ui";

type Props = { navigation: StackNavigationProp<RootStackParamList, "SignIn"> };

export default function SignInScreen({ navigation }: Props) {
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSignIn = async () => {
    setError(null);
    if (!email.trim() || !password) {
      setError("يرجى إدخال البريد وكلمة المرور.");
      return;
    }
    setLoading(true);
    try {
      await signIn(email.trim(), password);
    } catch (err: any) {
      const msg = err.message || "تعذر تسجيل الدخول.";
      setError(msg);
      notify("فشل تسجيل الدخول", msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen variant="auth">
      <ScrollWrapper contentContainerStyle={styles.content}>
        <View style={styles.hero}>
          <View style={styles.logoMark}>
            <Text style={styles.logoLetter}>ن</Text>
          </View>
          <Text style={styles.brand}>نَبضة</Text>
          <Text style={styles.tagline}>متابعة حمل أوضح، وأكثر هدوءًا وذكاءً</Text>
        </View>

        <Card style={styles.panel}>
          <Text style={styles.title}>مرحبًا بعودتكِ</Text>
          <Text style={styles.desc}>سجّلي دخولكِ للمتابعة من حيث توقفتِ.</Text>

          {error ? <Text style={styles.banner}>{error}</Text> : null}

          <Input
            label="البريد الإلكتروني"
            placeholder="name@example.com"
            autoCapitalize="none"
            keyboardType="email-address"
            value={email}
            onChangeText={(v) => {
              setError(null);
              setEmail(v);
            }}
          />
          <Input
            label="كلمة المرور"
            placeholder="••••••••"
            secureTextEntry
            value={password}
            onChangeText={(v) => {
              setError(null);
              setPassword(v);
            }}
          />

          <Button title="تسجيل الدخول" onPress={handleSignIn} loading={loading} />

          <Button
            title="إنشاء حساب جديد"
            variant="ghost"
            onPress={() => navigation.navigate("SignUp")}
            style={{ marginTop: 8 }}
          />

          <Text style={styles.legal}>
            بالمتابعة توافقين على{" "}
            <Text style={styles.link} onPress={() => navigation.navigate("Terms" as any)}>
              الشروط
            </Text>{" "}
            و
            <Text style={styles.link} onPress={() => navigation.navigate("Privacy" as any)}>
              الخصوصية
            </Text>
          </Text>
        </Card>
      </ScrollWrapper>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    justifyContent: "center",
    padding: theme.layout.pagePadding,
    ...(Platform.OS === "web"
      ? { maxWidth: theme.layout.authMaxWidth, alignSelf: "center", width: "100%" as any }
      : {}),
  },
  hero: { alignItems: "center", marginBottom: theme.spacing.xl },
  logoMark: {
    width: 72,
    height: 72,
    borderRadius: 22,
    backgroundColor: theme.colors.white,
    borderWidth: 1,
    borderColor: theme.colors.hairline,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
    ...theme.shadows.md,
  },
  logoLetter: {
    fontSize: 34,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.primary,
  },
  brand: {
    fontSize: 42,
    fontWeight: "800",
    color: theme.colors.textPrimary,
  },
  tagline: {
    marginTop: 8,
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
    textAlign: "center",
    lineHeight: 22,
    maxWidth: 280,
  },
  panel: { ...theme.shadows.md },
  title: {
    fontSize: theme.fontSize.xl,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.textPrimary,
    textAlign: "center",
    marginBottom: 6,
  },
  desc: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
    textAlign: "center",
    marginBottom: theme.spacing.lg,
    lineHeight: 22,
  },
  banner: {
    backgroundColor: "#FEF2F2",
    color: theme.colors.danger,
    borderRadius: theme.borderRadius.md,
    padding: 12,
    marginBottom: 12,
    textAlign: "center",
    fontSize: theme.fontSize.sm,
  },
  legal: {
    marginTop: theme.spacing.md,
    fontSize: 11,
    color: theme.colors.textLight,
    textAlign: "center",
    lineHeight: 18,
  },
  link: { color: theme.colors.primaryDark, fontWeight: theme.fontWeight.semiBold },
});
