import React from "react";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { GridScreen } from "../../components/GridScreen";
import { theme } from "../../constants/theme";
import { useAppSelector } from "../../hooks/useRedux";

type TrackingNavigationProp = StackNavigationProp<RootStackParamList, "Tracking">;
interface Props { navigation: TrackingNavigationProp; }

export default function TrackingScreen({ navigation }: Props) {
  const user = useAppSelector((s) => s.user.user);
  const week = user?.currentWeek ?? 22;

  return (
    <GridScreen
      title="متابعة الحمل 🤰"
      onBack={() => navigation.goBack()}
      buttons={[
        {
          icon: "👶",
          label: "تطور الجنين",
          subtitle: `الأسبوع ${week}`,
          color: theme.colors.rose,
          onPress: () => navigation.navigate("BabyDevelopment"),
        },
        {
          icon: "🌸",
          label: "تغيرات الأم",
          subtitle: "الأعراض هذا الأسبوع",
          color: theme.colors.peach,
          onPress: () => navigation.navigate("MomChanges"),
        },
        {
          icon: "💡",
          label: "نصائح يومية",
          subtitle: "مخصصة لأسبوعك",
          color: theme.colors.secondary,
          onPress: () => navigation.navigate("DailyTips"),
        },
        {
          icon: "⚠️",
          label: "علامات الخطر",
          subtitle: "متى تتصلين بالطبيبة",
          color: theme.colors.danger,
          onPress: () => navigation.navigate("DangerSigns"),
        },
      ]}
    />
  );
}
