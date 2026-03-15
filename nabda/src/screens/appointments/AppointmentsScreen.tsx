import React from "react";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { GridScreen } from "../../components/GridScreen";
import { theme } from "../../constants/theme";

type AppointmentsNavigationProp = StackNavigationProp<RootStackParamList, "Appointments">;
interface Props { navigation: AppointmentsNavigationProp; }

export default function AppointmentsScreen({ navigation }: Props) {
  return (
    <GridScreen
      title="المواعيد الطبية 📅"
      onBack={() => navigation.goBack()}
      buttons={[
        {
          icon: "🗓️",
          label: "التقويم",
          subtitle: "جميع مواعيدك",
          color: theme.colors.lavender,
          onPress: () => navigation.navigate("CalendarView"),
        },
        {
          icon: "➕",
          label: "إضافة موعد",
          subtitle: "زيارة، تحليل، دواء",
          color: theme.colors.rose,
          onPress: () => navigation.navigate("AddAppointment"),
        },
        {
          icon: "🔔",
          label: "التذكيرات الذكية",
          subtitle: "ماء، فيتامينات، ضغط",
          color: theme.colors.peach,
          onPress: () => navigation.navigate("Reminders"),
        },
        {
          icon: "💊",
          label: "الأدوية",
          subtitle: "قريبًا",
          color: theme.colors.mint,
          onPress: () => {},
          disabled: true,
        },
      ]}
    />
  );
}
