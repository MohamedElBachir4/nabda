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
      title="السجل الطبي"
      subtitle="قياساتكِ وتحاليلكِ وصور الإيكو محفوظة في حسابكِ"
      kicker="نَبضة"
      heroImage={require("../../../assets/sections/medical.jpg")}
      heroCaption="حقيبة طبية رقمية لمتابعة وزنكِ وضغطكِ وسكركِ بسهولة"
      onBack={() => navigation.goBack()}
      buttons={[
        {
          icon: "activity",
          image: require("../../../assets/sections/quick-reading.jpg"),
          label: "القياسات",
          subtitle: "ضغط، سكر، وزن",
          color: theme.colors.skyBlue,
          onPress: () => navigation.navigate("Measurements"),
        },
        {
          icon: "file",
          image: require("../../../assets/sections/medical.jpg"),
          label: "نتائج التحاليل",
          subtitle: "رفع ومتابعة",
          color: theme.colors.lavender,
          onPress: () => navigation.navigate("LabResults"),
        },
        {
          icon: "heart",
          image: require("../../../assets/sections/tracking.jpg"),
          label: "معرض الإيكو",
          subtitle: "صور السونار",
          color: theme.colors.peach,
          onPress: () => navigation.navigate("Ultrasound"),
        },
        {
          icon: "file",
          label: "تصدير PDF",
          subtitle: "لمشاركة طبيبتك",
          color: theme.colors.secondary,
          onPress: () => navigation.navigate("ExportPDF"),
        },
      ]}
    />
  );
}
