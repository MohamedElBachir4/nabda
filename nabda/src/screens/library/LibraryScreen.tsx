import React from "react";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { GridScreen } from "../../components/GridScreen";
import { theme } from "../../constants/theme";

type LibraryNavigationProp = StackNavigationProp<RootStackParamList, "Library">;
interface Props { navigation: LibraryNavigationProp; }

export default function LibraryScreen({ navigation }: Props) {
  return (
    <GridScreen
      title="المكتبة 📚"
      onBack={() => navigation.goBack()}
      buttons={[
        {
          icon: "🥗",
          label: "التغذية",
          subtitle: "أطعمة وصفات مفيدة",
          color: theme.colors.secondary,
          onPress: () => navigation.navigate("Nutrition"),
        },
        {
          icon: "🧠",
          label: "الصحة والنفس",
          subtitle: "قلق، نوم، رياضة",
          color: theme.colors.lavender,
          onPress: () => navigation.navigate("HealthMind"),
        },
        {
          icon: "💊",
          label: "مشاكل شائعة",
          subtitle: "غثيان، ظهر، حرقة",
          color: theme.colors.peach,
          onPress: () => navigation.navigate("CommonIssues"),
        },
        {
          icon: "🃏",
          label: "خرافة أم حقيقة؟",
          subtitle: "بطاقات قابلة للقلب",
          color: theme.colors.rose,
          onPress: () => navigation.navigate("Myths"),
        },
        {
          icon: "👨‍👩‍👧",
          label: "الأسرة والدعم",
          subtitle: "الزوج، الأشقاء",
          color: theme.colors.mint,
          onPress: () => navigation.navigate("FamilySupport"),
        },
        {
          icon: "🔍",
          label: "بحث ذكي",
          subtitle: "اكتبي عرضًا أو سؤالًا",
          color: theme.colors.skyBlue,
          onPress: () => navigation.navigate("SmartSearch"),
        },
      ]}
    />
  );
}
