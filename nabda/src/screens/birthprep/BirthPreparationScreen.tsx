import React from "react";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { GridScreen } from "../../components/GridScreen";
import { theme } from "../../constants/theme";

type BirthPreparationNavigationProp = StackNavigationProp<RootStackParamList, "BirthPreparation">;
interface Props { navigation: BirthPreparationNavigationProp; }

export default function BirthPreparationScreen({ navigation }: Props) {
  return (
    <GridScreen
      title="التحضير الجسدي والنفسي 🧘‍♀️"
      kicker="نَبضة"
      onBack={() => navigation.goBack()}
      buttons={[
        { icon: "💨", label: "تقنيات التنفس", subtitle: "فيديو + شرح", color: theme.colors.mint, onPress: () => navigation.navigate("Article", { articleId: "breathing", title: "تقنيات التنفس" }) },
        { icon: "🤸‍♀️", label: "وضعيات تخفيف الألم", subtitle: "صور توضيحية", color: theme.colors.peach, onPress: () => navigation.navigate("Article", { articleId: "pain-positions", title: "وضعيات تخفيف الألم" }) },
        { icon: "☁️", label: "تمارين الاسترخاء", subtitle: "لجسمك وعقلك", color: theme.colors.lavender, onPress: () => navigation.navigate("Article", { articleId: "relaxation", title: "تمارين الاسترخاء" }) },
        { icon: "🌟", label: "تأكيدات إيجابية", subtitle: "أنتِ قادرة", color: theme.colors.creamGold, onPress: () => navigation.navigate("Article", { articleId: "affirmations", title: "التأكيدات الإيجابية" }) },
      ]}
    />
  );
}
