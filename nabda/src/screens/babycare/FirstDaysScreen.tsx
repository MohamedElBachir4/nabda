import React from "react";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { GridScreen } from "../../components/GridScreen";
import { theme } from "../../constants/theme";

type FirstDaysNavigationProp = StackNavigationProp<RootStackParamList, "FirstDays">;
interface Props { navigation: FirstDaysNavigationProp; }

export default function FirstDaysScreen({ navigation }: Props) {
  return (
    <GridScreen
      title="الأيام الأولى مع الطفل 🐣"
      kicker="نَبضة"
      onBack={() => navigation.goBack()}
      buttons={[
        { icon: "🩹", label: "العناية بالسرة", subtitle: "خطوات يومية آمنة", color: theme.colors.peach, onPress: () => navigation.navigate("Article", { articleId: "cord-care", title: "العناية بالحبل السري" }) },
        { icon: "🍼", label: "تغيير الحفاضة", subtitle: "دليل خطوة بخطوة", color: theme.colors.lavender, onPress: () => navigation.navigate("Article", { articleId: "diaper", title: "تغيير الحفاضة" }) },
        { icon: "😴", label: "جدول النوم والتغذية", subtitle: "روتين صحي للمولود", color: theme.colors.secondary, onPress: () => navigation.navigate("Article", { articleId: "sleep-feed", title: "النوم والتغذية" }) },
        { icon: "😭", label: "الكوليك والغازات", subtitle: "كيف تهدّئين طفلك", color: theme.colors.rose, onPress: () => navigation.navigate("Article", { articleId: "colic", title: "الكوليك والغازات" }) },
        { icon: "🛁", label: "أول حمام للمولود", subtitle: "خطوات + فيديو", color: theme.colors.skyBlue, onPress: () => navigation.navigate("Article", { articleId: "first-bath", title: "أول حمام للمولود" }) },
      ]}
      footer={
        <></>
      }
    />
  );
}
