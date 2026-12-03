import React from "react";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { GridScreen } from "../../components/GridScreen";
import { theme } from "../../constants/theme";

type LaborInfoNavigationProp = StackNavigationProp<RootStackParamList, "LaborInfo">;
interface Props { navigation: LaborInfoNavigationProp; }

export default function LaborInfoScreen({ navigation }: Props) {
  return (
    <GridScreen
      title="فهم الولادة 📖"
      kicker="نَبضة"
      onBack={() => navigation.goBack()}
      buttons={[
        { icon: "🕐", label: "مراحل الولادة", subtitle: "المرحلة الأولى، الثانية، الثالثة", color: theme.colors.lavender, onPress: () => navigation.navigate("Article", { articleId: "labor-stages", title: "مراحل الولادة" }) },
        { icon: "🔴", label: "ولادة حقيقية أم مخاض كاذب؟", subtitle: "كيف تميزين", color: theme.colors.rose, onPress: () => navigation.navigate("Article", { articleId: "true-vs-false-labor", title: "المخاض الحقيقي والكاذب" }) },
        { icon: "💦", label: "علامات بدء الولادة", subtitle: "متى يبدأ المخاض", color: theme.colors.secondary, onPress: () => navigation.navigate("Article", { articleId: "labor-signs", title: "علامات بدء الولادة" }) },
        { icon: "🏥", label: "متى تذهبين للمستشفى؟", subtitle: "القاعدة 5-1-1", color: theme.colors.skyBlue, onPress: () => navigation.navigate("Article", { articleId: "when-hospital", title: "متى تذهبين للمستشفى" }) },
      ]}
    />
  );
}
