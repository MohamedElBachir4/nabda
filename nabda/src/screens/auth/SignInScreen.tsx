import React, { useState } from "react";
import { View, Text, StyleSheet, Platform, Image } from "react-native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";
import { brand } from "../../constants/brand";
import { useAuth } from "../../hooks/useAuth";
import { ScrollWrapper } from "../../components/ScrollWrapper";
import { Screen } from "../../components/Screen";
import { Button, Input, Card, notify } from "../../ui";
import { saveData, STORAGE_KEYS } from "../../utils/storage";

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
      await saveData(STORAGE_KEYS.FIRST_VISIT_DONE, true);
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
          <Image source={brand.logo} style={styles.logoMark} resizeMode="cover" />
          <Text style={styles.brand}>{brand.name}</Text>
          <Text style={styles.tagline}>{brand.tagline}</Text>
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
          />
        </Card>
      </ScrollWrapper>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    justifyContent: "center",
    padding: theme.spacing.xl,
    ...(Platform.OS === "web"
      ? { maxWidth: theme.layout.authMaxWidth, alignSelf: "center", width: "100%" as any }
      : {}),
  },
  hero: { alignItems: "center", marginBottom: theme.spacing.xl },
  logoMark: {
    width: 112,
    height: 112,
    borderRadius: 28,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: theme.colors.hairline,
    ...theme.shadows.md,
  },
  brand: {
    fontSize: 28,
    fontWeight: "800",
    color: theme.colors.ink,
    textAlign: "center",
  },
  tagline: {
    marginTop: 6,
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
    textAlign: "center",
  },
  panel: { gap: 4 },
  title: {
    fontSize: theme.fontSize.xl,
    fontWeight: "800",
    color: theme.colors.ink,
    textAlign: "right",
    marginBottom: 4,
  },
  desc: {
    color: theme.colors.textSecondary,
    textAlign: "right",
    marginBottom: theme.spacing.md,
    lineHeight: 22,
  },
  banner: {
    backgroundColor: theme.colors.primaryLight,
    color: theme.colors.primaryDark,
    padding: 10,
    borderRadius: 12,
    textAlign: "right",
    marginBottom: 8,
    overflow: "hidden",
  },
});
