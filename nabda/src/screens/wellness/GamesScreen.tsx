import React from "react";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { GridScreen } from "../../components/GridScreen";
import { theme } from "../../constants/theme";

type GamesNavigationProp = StackNavigationProp<RootStackParamList, "Games">;
interface Props { navigation: GamesNavigationProp; }

export default function GamesScreen({ navigation }: Props) {
  return (
    <GridScreen
      title="ألعاب الاسترخاء 🎮"
      kicker="نَبضة"
      onBack={() => navigation.goBack()}
      buttons={[
        {
          icon: "🧩",
          label: "لعبة الأحجية",
          subtitle: "هدّئي عقلك بلطف",
          color: theme.colors.lavender,
          onPress: () => navigation.navigate("PuzzleGame"),
        },
        {
          icon: "🎁",
          label: "صندوق الحظ",
          subtitle: "مفاجأة إيجابية يومية",
          color: theme.colors.creamGold,
          onPress: () => navigation.navigate("LuckyBox"),
        },
      ]}
    />
  );
}
