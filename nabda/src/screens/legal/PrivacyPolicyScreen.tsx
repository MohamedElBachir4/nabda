import React from "react";
import { Text, StyleSheet } from "react-native";
import { PageTemplate } from "../../components/PageTemplate";
import { theme } from "../../constants/theme";

export default function PrivacyPolicyScreen({ navigation }: any) {
  return (
    <PageTemplate title="سياسة الخصوصية" kicker="نَبضة" onBack={() => navigation.goBack()}>
        <Text style={styles.sectionTitle}>1. جمع المعلومات</Text>
        <Text style={styles.text}>
          نحن نجمع المعلومات التي تقدمينها مباشرة إلينا، مثل اسمك، وتفاصيل حملك (تاريخ بداية الحمل)، وبياناتك الصحية (الوزن، الضغط، السكر) لتوفير تجربة مخصصة ومتابعة دقيقة.
        </Text>

        <Text style={styles.sectionTitle}>2. استخدام المعلومات</Text>
        <Text style={styles.text}>
          نستخدم المعلومات لتوفير محتوى تعليمي مناسب لأسبوع حملك، وتذكيرك بمواعيدك وأدويتك، وحساب موعد الولادة المتوقع. لا نقوم ببيع بياناتك لأطراف ثالثة.
        </Text>

        <Text style={styles.sectionTitle}>3. حماية البيانات</Text>
        <Text style={styles.text}>
          نحن نستخدم خدمات "Supabase" لتخزين بياناتك بشكل آمن مع تشفير قوي. بياناتك الصحية خاصة بك وحدك ولا يمكن لأحد سواك الوصول إليها.
        </Text>

        <Text style={styles.sectionTitle}>4. حقوقك</Text>
        <Text style={styles.text}>
          لديك الحق في الوصول إلى بياناتك أو تصحيحها أو حذفها في أي وقت من خلال إعدادات الحساب أو الاتصال بنا.
        </Text>

        <Text style={styles.footer}>آخر تحديث: مارس 2026</Text>
    </PageTemplate>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    fontSize: theme.fontSize.base,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.textPrimary,
    marginTop: theme.spacing.lg,
    marginBottom: theme.spacing.sm,
    textAlign: "right",
  },
  text: {
    fontSize: theme.fontSize.base,
    color: theme.colors.textSecondary,
    lineHeight: 24,
    textAlign: "right",
  },
  footer: {
    marginTop: theme.spacing["2xl"],
    fontSize: theme.fontSize.xs,
    color: theme.colors.textLight,
    textAlign: "center",
  },
});