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
      title="المواعيد الطبية"
      subtitle="نظّمي زياراتكِ وتحاليلكِ واستلمي تذكيرات في وقتها"
      kicker="نَبضة"
      heroImage={require("../../../assets/sections/appointments.jpg")}
      heroCaption="كل مواعيدكِ وتذكيراتكِ في مكان واحد واضح وهادئ"
      onBack={() => navigation.goBack()}
      buttons={[
        {
          icon: "calendar",
          image: require("../../../assets/sections/appointments.jpg"),
          label: "التقويم",
          subtitle: "جميع مواعيدك",
          color: theme.colors.lavender,
          onPress: () => navigation.navigate("CalendarView"),
        },
        {
          icon: "plus",
          image: require("../../../assets/sections/quick-appointment.jpg"),
          label: "إضافة موعد",
          subtitle: "زيارة، تحليل، دواء",
          color: theme.colors.rose,
          onPress: () => navigation.navigate("AddAppointment"),
        },
        {
          icon: "bell",
          image: require("../../../assets/sections/quick-reading.jpg"),
          label: "التذكيرات الذكية",
          subtitle: "ماء، فيتامينات، ضغط",
          color: theme.colors.peach,
          onPress: () => navigation.navigate("Reminders"),
        },
        {
          icon: "droplet",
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
