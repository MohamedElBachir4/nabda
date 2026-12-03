import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { GridScreen } from "../../components/GridScreen";
import { theme } from "../../constants/theme";

type PostpartumCareNavigationProp = StackNavigationProp<RootStackParamList, "PostpartumCare">;
interface Props { navigation: PostpartumCareNavigationProp; }

export default function PostpartumCareScreen({ navigation }: Props) {
  return (
    <GridScreen
      title="رعاية ما بعد الولادة 🌿"
      kicker="نَبضة"
      onBack={() => navigation.goBack()}
      buttons={[
        {
          icon: "🌿",
          label: "التعافي الجسدي",
          subtitle: "الجرح، النزيف، الرياضة",
          color: theme.colors.secondary,
          onPress: () => navigation.navigate("PhysicalRecovery"),
        },
        {
          icon: "💜",
          label: "التعافي النفسي",
          subtitle: "المشاعر والدعم",
          color: theme.colors.lavender,
          onPress: () => navigation.navigate("EmotionalRecovery"),
        },
        {
          icon: "🥗",
          label: "التغذية بعد الولادة",
          subtitle: "أطعمة الشفاء والحليب",
          color: theme.colors.peach,
          onPress: () => navigation.navigate("PostpartumNutrition"),
        },
        {
          icon: "🤸‍♀️",
          label: "تأهيل قاع الحوض",
          subtitle: "تمارين التعافي",
          color: theme.colors.mint,
          onPress: () => navigation.navigate("Article", { articleId: "pelvic-floor", title: "تأهيل قاع الحوض" }),
        },
        {
          icon: "😔",
          label: "اكتئاب ما بعد الولادة",
          subtitle: "الأعراض والعلاج",
          color: theme.colors.rose,
          onPress: () => navigation.navigate("EmotionalRecovery"),
        },
        {
          icon: "🌟",
          label: "كلمات دعم يومية",
          subtitle: "أنتِ رائعة",
          color: theme.colors.creamGold,
          onPress: () => navigation.navigate("Article", { articleId: "daily-support", title: "كلمات الدعم اليومية" }),
        },
      ]}
    />
  );
}
