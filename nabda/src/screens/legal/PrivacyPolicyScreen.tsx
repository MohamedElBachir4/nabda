import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, Platform } from "react-native";
import { ScrollWrapper } from "../../components/ScrollWrapper";
import { theme } from "../../constants/theme";

export default function PrivacyPolicyScreen({ navigation }: any) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <View style={{flexDirection:"row-reverse",alignItems:"center",backgroundColor:"#ffffff",paddingHorizontal:16,paddingVertical:10,borderRadius:24,shadowColor:"#E8889A",shadowOffset:{width:0,height:4},shadowOpacity:0.12,shadowRadius:12,elevation:4,alignSelf:"flex-start"}}><Text style={{fontSize:18,color:"#E8889A",marginLeft:8}}>❯</Text><Text style={{fontSize:15,fontWeight:"700",color:"#4B5563"}}>رجوع</Text></View>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>سياسة الخصوصية</Text>
      </View>
      <ScrollWrapper contentContainerStyle={styles.content}>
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
      </ScrollWrapper>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: theme.colors.background,
    ...(Platform.OS === "web" ? { height: "100vh" as any } : {}),
  },
  header: {
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "space-between",
    padding: theme.spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.cardBorder,
  },
  headerTitle: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.primary,
  },
  backText: { color: theme.colors.textSecondary },
  content: { padding: theme.spacing.xl },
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
