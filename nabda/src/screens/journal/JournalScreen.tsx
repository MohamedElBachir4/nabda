import React from "react";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { GridScreen } from "../../components/GridScreen";
import { theme } from "../../constants/theme";

type JournalNavigationProp = StackNavigationProp<RootStackParamList, "Journal">;
interface Props { navigation: JournalNavigationProp; }

export default function JournalScreen({ navigation }: Props) {
  return (
    <GridScreen
      title="تجربتي 📖"
      onBack={() => navigation.goBack()}
      buttons={[
        {
          icon: "✍️",
          label: "اكتبي اليوم",
          subtitle: "يومية مع تتبع المزاج",
          color: theme.colors.creamGold,
          onPress: () => navigation.navigate("NewEntry", { isLetter: false }),
        },
        {
          icon: "💡",
          label: "أسئلة للتأمل",
          subtitle: "4 أسئلة ملهمة",
          color: theme.colors.lavender,
          onPress: () => navigation.navigate("JournalPrompts"),
        },
        {
          icon: "💌",
          label: "رسائل لطفلي",
          subtitle: "تسجيل لحظات تاريخية",
          color: theme.colors.rose,
          onPress: () => navigation.navigate("BabyLetters"),
        },
        {
          icon: "🎙️",
          label: "ملاحظات صوتية",
          subtitle: "سجّلي بصوتك",
          color: theme.colors.mint,
          onPress: () => navigation.navigate("VoiceRecorder"),
        },
      ]}
    />
  );
}
