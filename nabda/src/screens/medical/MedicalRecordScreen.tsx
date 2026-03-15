import React from "react";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { GridScreen } from "../../components/GridScreen";
import { theme } from "../../constants/theme";

type MedicalRecordNavigationProp = StackNavigationProp<RootStackParamList, "MedicalRecord">;
interface Props { navigation: MedicalRecordNavigationProp; }

export default function MedicalRecordScreen({ navigation }: Props) {
  return (
    <GridScreen
      title="السجل الطبي 📋"
      onBack={() => navigation.goBack()}
      buttons={[
        {
          icon: "📊",
          label: "القياسات",
          subtitle: "ضغط، سكر، وزن",
          color: theme.colors.skyBlue,
          onPress: () => navigation.navigate("Measurements"),
        },
        {
          icon: "🧪",
          label: "نتائج التحاليل",
          subtitle: "رفع ومتابعة",
          color: theme.colors.lavender,
          onPress: () => navigation.navigate("LabResults"),
        },
        {
          icon: "🖼️",
          label: "معرض الإيكو",
          subtitle: "صور السونار",
          color: theme.colors.peach,
          onPress: () => navigation.navigate("Ultrasound"),
        },
        {
          icon: "📄",
          label: "تصدير PDF",
          subtitle: "لمشاركة طبيبتك",
          color: theme.colors.secondary,
          onPress: () => navigation.navigate("ExportPDF"),
        },
      ]}
    />
  );
}
