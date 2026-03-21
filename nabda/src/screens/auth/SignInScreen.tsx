import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ActivityIndicator,
  ScrollView,
} from "react-native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";
import { useAuth } from "../../hooks/useAuth";
import { ScrollWrapper } from "../../components/ScrollWrapper";

type Props = { navigation: StackNavigationProp<RootStackParamList, "SignIn"> };

export default function SignInScreen({ navigation }: Props) {
  const { signInWithGoogle } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleGoogleSignIn = async () => {
    setLoading(true);
    try {
      await signInWithGoogle();
      // On web, this redirects. On mobile, it opens a browser/in-app-browser.
    } catch (err: any) {
      Alert.alert("فشل تسجيل الدخول", err.message || "حدث خطأ أثناء الاتصال بجوجل.");
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollWrapper contentContainerStyle={styles.content}>
        {/* Logo / Hero */}
        <View style={styles.hero}>
          <Text style={styles.logo}>🤰</Text>
          <Text style={styles.appName}>نَبضة</Text>
          <Text style={styles.tagline}>رفيقتك في رحلة الأمومة</Text>
        </View>

        {/* Card */}
        <View style={styles.card}>
          <Text style={styles.title}>تسجيل الدخول</Text>
          
          <Text style={styles.description}>
            سجلي الدخول باستخدام حساب جوجل للمتابعة والحفاظ على بياناتك آمنة.
          </Text>

          <TouchableOpacity
            style={[styles.googleBtn, loading && styles.btnDisabled]}
            onPress={handleGoogleSignIn}
            disabled={loading}
            activeOpacity={0.82}
          >
            {loading ? (
              <ActivityIndicator color={theme.colors.primary} />
            ) : (
              <>
                <Text style={styles.googleBtnIcon}>🌐</Text>
                <Text style={styles.googleBtnText}>المتابعة باستخدام جوجل</Text>
              </>
            )}
          </TouchableOpacity>

          <View style={styles.footerNote}>
            <Text style={styles.footerNoteText}>
              من خلال المتابعة، فإنك توافقين على{" "}
              <Text 
                style={styles.link} 
                onPress={() => navigation.navigate("Terms" as any)}
              >
                شروط الاستخدام
              </Text>{" "}
              و
              <Text 
                style={styles.link} 
                onPress={() => navigation.navigate("Privacy" as any)}
              >
                سياسة الخصوصية
              </Text>
              .
            </Text>
          </View>
        </View>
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
  content: {
    flex: 1,
    justifyContent: "center",
    padding: theme.spacing.xl,
    ...(Platform.OS === "web" ? { maxWidth: 600, alignSelf: "center", width: "100%" as any } : {}),
  },
  hero: { alignItems: "center", marginBottom: theme.spacing["2xl"] },
  logo: { fontSize: 72, marginBottom: theme.spacing.sm },
  appName: {
    fontSize: 40,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.primary,
    letterSpacing: 2,
  },
  tagline: {
    fontSize: theme.fontSize.base,
    color: theme.colors.textSecondary,
    marginTop: 6,
  },
  card: {
    backgroundColor: theme.colors.white,
    borderRadius: 24,
    borderWidth: 0.5,
    borderColor: theme.colors.cardBorder,
    padding: theme.spacing.xl,
    shadowColor: "#E8889A",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
    elevation: 6,
    alignItems: "center",
  },
  title: {
    fontSize: theme.fontSize["2xl"],
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.textPrimary,
    textAlign: "center",
    marginBottom: theme.spacing.md,
  },
  description: {
    fontSize: theme.fontSize.base,
    color: theme.colors.textSecondary,
    textAlign: "center",
    marginBottom: theme.spacing.xl,
    lineHeight: 24,
  },
  googleBtn: {
    flexDirection: "row",
    backgroundColor: theme.colors.white,
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 24,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
    borderColor: theme.colors.primary,
    width: "100%",
    shadowColor: theme.colors.rose,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 2,
  },
  btnDisabled: { opacity: 0.6 },
  googleBtnIcon: { fontSize: 20, marginRight: 12 },
  googleBtnText: {
    color: theme.colors.primary,
    fontSize: theme.fontSize.base,
    fontWeight: theme.fontWeight.bold,
  },
  footerNote: {
    marginTop: theme.spacing.xl,
    paddingHorizontal: theme.spacing.md,
  },
  footerNoteText: {
    fontSize: theme.fontSize.xs - 1,
    color: theme.colors.textLight,
    textAlign: "center",
    lineHeight: 18,
  },
  link: {
    color: theme.colors.primary,
    fontWeight: "bold",
    textDecorationLine: "underline",
  },
});
