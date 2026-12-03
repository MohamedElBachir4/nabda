import React from "react";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { GridScreen } from "../../components/GridScreen";
import { theme } from "../../constants/theme";

type BreastfeedingNavigationProp = StackNavigationProp<RootStackParamList, "Breastfeeding">;
interface Props { navigation: BreastfeedingNavigationProp; }

export default function BreastfeedingScreen({ navigation }: Props) {
  return (
    <GridScreen
      title="الرضاعة الطبيعية 🤱"
      kicker="نَبضة"
      onBack={() => navigation.goBack()}
      buttons={[
        {
          icon: "🧘‍♀️",
          label: "وضعيات صحيحة",
          subtitle: "صور تفصيلية",
          color: theme.colors.rose,
          onPress: () => navigation.navigate("Article", { articleId: "bf-positions", title: "وضعيات الرضاعة" }),
        },
        {
          icon: "😣",
          label: "مشاكل شائعة",
          subtitle: "تشقق، احتقان، نقص",
          color: theme.colors.peach,
          onPress: () => navigation.navigate("Article", { articleId: "bf-issues", title: "مشاكل الرضاعة" }),
        },
        {
          icon: "🥗",
          label: "تغذية الأم المرضع",
          subtitle: "أطعمة تزيد الحليب",
          color: theme.colors.secondary,
          onPress: () => navigation.navigate("Article", { articleId: "bf-nutrition", title: "تغذية المرضع" }),
        },
        {
          icon: "📋",
          label: "سجل الرضاعة اليومي",
          subtitle: "تتبع الجلسات",
          color: theme.colors.lavender,
          onPress: () => navigation.navigate("NursingLog"),
        },
        {
          icon: "❤️",
          label: "فوائد الرضاعة",
          subtitle: "للأم والطفل",
          color: theme.colors.mint,
          onPress: () => navigation.navigate("Article", { articleId: "bf-benefits", title: "فوائد الرضاعة" }),
        },
      ]}
    />
  );
}
