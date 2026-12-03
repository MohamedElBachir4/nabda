import React from "react";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { GridScreen } from "../../components/GridScreen";
import { theme } from "../../constants/theme";

type DeliveryDayNavigationProp = StackNavigationProp<RootStackParamList, "DeliveryDay">;
interface Props { navigation: DeliveryDayNavigationProp; }

export default function DeliveryDayScreen({ navigation }: Props) {
  return (
    <GridScreen
      title="يوم الولادة 🏥"
      kicker="نَبضة"
      onBack={() => navigation.goBack()}
      buttons={[
        { icon: "🚪", label: "الوصول للمستشفى", subtitle: "الخطوات الأولى", color: theme.colors.skyBlue, onPress: () => navigation.navigate("Article", { articleId: "arriving-hospital", title: "الوصول للمستشفى" }) },
        { icon: "👶", label: "الولادة طبيعية", subtitle: "كيف تسير العملية", color: theme.colors.secondary, onPress: () => navigation.navigate("Article", { articleId: "vaginal-delivery", title: "الولادة الطبيعية" }) },
        { icon: "🔪", label: "الولادة القيصرية", subtitle: "ما تحتاجين معرفته", color: theme.colors.peach, onPress: () => navigation.navigate("Article", { articleId: "csection", title: "الولادة القيصرية" }) },
        { icon: "💉", label: "الإجراءات الطبية", subtitle: "تحقن، مراقبة، IV", color: theme.colors.lavender, onPress: () => navigation.navigate("Article", { articleId: "medical-procedures", title: "الإجراءات الطبية" }) },
      ]}
    />
  );
}
