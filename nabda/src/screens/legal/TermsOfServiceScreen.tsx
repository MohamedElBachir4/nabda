import React from "react";
import { Text, StyleSheet } from "react-native";
import { PageTemplate } from "../../components/PageTemplate";
import { theme } from "../../constants/theme";

export default function TermsOfServiceScreen({ navigation }: any) {
  return (
    <PageTemplate title="شروط الاستخدام" kicker="نَبضة" onBack={() => navigation.goBack()}>
        <Text style={styles.sectionTitle}>1. قبول الشروط</Text>
        <Text style={styles.text}>
          باستخدامك لتطبيق "نَبضة"، فإنك توافقين على الالتزام بهذه الشروط. هذا التطبيق مخصص لأغراض تعليمية وتثقيفية فقط.
        </Text>

        <Text style={styles.sectionTitle}>2. إخلاء مسؤولية طبية</Text>
        <Text style={styles.text}>
          المعلومات الواردة في التطبيق لا تغني عن استشارة الطبيب المختص. نحن لسنا مقدمي رعاية طبية، ويجب عليك دائماً اتباع نصائح طبيبك الخاص في حالات الطوارئ أو الاستفسارات الطبية الدقيقة.
        </Text>

        <Text style={styles.sectionTitle}>3. حساب المستخدم</Text>
        <Text style={styles.text}>
          أنت مسؤولة عن الحفاظ على سرية حسابك وكلمة المرور. التطبيق يتطلب تسجيل الدخول عبر جوجل لتأمين بياناتك.
        </Text>

        <Text style={styles.sectionTitle}>4. التغييرات في الخدمة</Text>
        <Text style={styles.text}>
          نحتفظ بالحق في تعديل أو إيقاف الخدمة في أي وقت. سنقوم بإخطارك بأي تغييرات جوهرية في هذه الشروط.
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