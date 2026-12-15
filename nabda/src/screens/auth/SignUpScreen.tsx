import React, { useState } from "react";
import { View, Text, StyleSheet, Platform } from "react-native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";
import { brand } from "../../constants/brand";
import { useAuth } from "../../hooks/useAuth";
import { ApiError } from "../../lib/api";
import { ScrollWrapper } from "../../components/ScrollWrapper";
import { Screen } from "../../components/Screen";
import { Button, Input, Card, notify } from "../../ui";
import { saveData, STORAGE_KEYS } from "../../utils/storage";

type Props = { navigation: StackNavigationProp<RootStackParamList, "SignUp"> };

export default function SignUpScreen({ navigation }: Props) {
  const { signUp } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSignUp = async () => {
    setError(null);
    if (!name.trim()) {
      setError("يرجى إدخال اسم المستخدم.");
      return;
    }
    if (!email.trim() || !password) {
      setError("يرجى إدخال البريد وكلمة المرور.");
      return;
    }
    if (password.length < 6) {
      setError("الرقم السري يجب أن يكون 6 أحرف على الأقل.");
      return;
    }
    if (password !== confirm) {
      setError("كلمتا المرور غير متطابقتين.");
      return;
    }

    setLoading(true);
    try {
      await signUp(email.trim(), password, name.trim());
      // بعد التسجيل لا تظهر شاشات أول زيارة مجددًا على هذا الجهاز
      await saveData(STORAGE_KEYS.FIRST_VISIT_DONE, true);
    } catch (err: any) {
      if (err instanceof ApiError && err.status === 409) {
        setError("هذا البريد مسجّل مسبقًا. انتقلي لتسجيل الدخول.");
        notify("الحساب موجود", "هذا البريد مستخدم من قبل.");
        navigation.navigate("SignIn");
      } else {
        const msg = err.message || "حدث خطأ غير متوقع.";
        setError(msg);
        notify("فشل إنشاء الحساب", msg);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen variant="auth">
      <ScrollWrapper contentContainerStyle={styles.content}>
        <View style={styles.hero}>
          <Text style={styles.brand}>ابدئي مع {brand.name}</Text>
          <Text style={styles.tagline}>حساب واحد يحفظ متابعتكِ ومواعيدكِ ونصائحكِ</Text>
        </View>

        <Card style={styles.panel}>
          {error ? <Text style={styles.banner}>{error}</Text> : null}

          <Input
            label="اسم المستخدم"
            placeholder="اسمكِ"
            value={name}
            onChangeText={(v) => {
              setError(null);
              setName(v);
            }}
          />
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
            label="الرقم السري"
            placeholder="6 أحرف على الأقل"
            secureTextEntry
            value={password}
            onChangeText={(v) => {
              setError(null);
              setPassword(v);
            }}
          />
          <Input
            label="تأكيد الرقم السري"
            placeholder="أعيدي الرقم السري"
            secureTextEntry
            value={confirm}
            onChangeText={(v) => {
              setError(null);
              setConfirm(v);
            }}
          />

          <Button title="إنشاء الحساب" onPress={handleSignUp} loading={loading} />
          <Button
            title="لديكِ حساب؟ سجّلي الدخول"
            variant="ghost"
            onPress={() => navigation.navigate("SignIn")}
            style={{ marginTop: 8 }}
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
    padding: theme.layout.pagePadding,
    ...(Platform.OS === "web"
      ? { maxWidth: theme.layout.authMaxWidth, alignSelf: "center", width: "100%" as any }
      : {}),
  },
  hero: { alignItems: "center", marginBottom: theme.spacing.xl },
  brand: {
    fontSize: theme.fontSize["3xl"],
    fontWeight: "800",
    color: theme.colors.textPrimary,
    textAlign: "center",
  },
  tagline: {
    marginTop: 8,
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
    textAlign: "center",
    lineHeight: 22,
  },
  panel: { ...theme.shadows.md },
  banner: {
    backgroundColor: "#FEF2F2",
    color: theme.colors.danger,
    borderRadius: theme.borderRadius.md,
    padding: 12,
    marginBottom: 12,
    textAlign: "center",
    fontSize: theme.fontSize.sm,
    lineHeight: 20,
  },
});
