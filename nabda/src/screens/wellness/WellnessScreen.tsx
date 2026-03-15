import React from "react";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { GridScreen } from "../../components/GridScreen";
import { theme } from "../../constants/theme";

type WellnessNavigationProp = StackNavigationProp<RootStackParamList, "Wellness">;
interface Props { navigation: WellnessNavigationProp; }

export default function WellnessScreen({ navigation }: Props) {
  return (
    <GridScreen
      title="الرفاهية 🌸"
      onBack={() => navigation.goBack()}
      buttons={[
        {
          icon: "👶",
          label: "أسماء المولود",
          subtitle: "معاني وأصول الأسماء",
          color: theme.colors.rose,
          onPress: () => navigation.navigate("BabyNames"),
        },
        {
          icon: "📖",
          label: "قصص الأمهات",
          subtitle: "تجارب حقيقية ملهمة",
          color: theme.colors.lavender,
          onPress: () => navigation.navigate("Stories"),
        },
        {
          icon: "🎮",
          label: "ألعاب الاسترخاء",
          subtitle: "لحظات هادئة لك",
          color: theme.colors.mint,
          onPress: () => navigation.navigate("Games"),
        },
        {
          icon: "🛏️",
          label: "إلهام غرفة الطفل",
          subtitle: "أفكار ديكور جميلة",
          color: theme.colors.secondary,
          onPress: () => navigation.navigate("Nursery"),
        },
        {
          icon: "💄",
          label: "الجمال والعناية",
          subtitle: "روتين آمن أثناء الحمل",
          color: theme.colors.peach,
          onPress: () => navigation.navigate("BeautyCare"),
        },
        {
          icon: "💑",
          label: "نصائح العلاقة",
          subtitle: "للزوج والعائلة",
          color: theme.colors.skyBlue,
          onPress: () => navigation.navigate("Relationship"),
        },
      ]}
    />
  );
}
