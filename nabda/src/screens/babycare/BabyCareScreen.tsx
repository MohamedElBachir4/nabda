import React from "react";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { GridScreen } from "../../components/GridScreen";
import { theme } from "../../constants/theme";

type BabyCareNavigationProp = StackNavigationProp<RootStackParamList, "BabyCare">;
interface Props { navigation: BabyCareNavigationProp; }

export default function BabyCareScreen({ navigation }: Props) {
  return (
    <GridScreen
      title="بوابة العناية بالرضيع 👶"
      kicker="نَبضة"
      onBack={() => navigation.goBack()}
      buttons={[
        {
          icon: "🤱",
          label: "الرضاعة الطبيعية",
          subtitle: "وضعيات، مشاكل، تغذية",
          color: theme.colors.rose,
          onPress: () => navigation.navigate("Breastfeeding"),
        },
        {
          icon: "🐣",
          label: "الأيام الأولى",
          subtitle: "دليل خطوة بخطوة",
          color: theme.colors.peach,
          onPress: () => navigation.navigate("FirstDays"),
        },
        {
          icon: "🍼",
          label: "ما بعد الولادة",
          subtitle: "جسديًا ونفسيًا",
          color: theme.colors.lavender,
          onPress: () => navigation.navigate("PostpartumCare"),
        },
        {
          icon: "💉",
          label: "جدول التطعيمات",
          subtitle: "برنامج التلقيح الوطني",
          color: theme.colors.secondary,
          onPress: () => navigation.navigate("Vaccines"),
        },
        {
          icon: "📝",
          label: "سجل الرعاية",
          subtitle: "حفاضات، استحمام، نوم",
          color: theme.colors.peach,
          onPress: () => navigation.navigate("BabyCareLogs"),
        },
      ]}
    />
  );
}
