import React from "react";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { GridScreen } from "../../components/GridScreen";
import { theme } from "../../constants/theme";
import { postpartumSections } from "../../data/postpartumData";

type PostpartumScreenNavigationProp = StackNavigationProp<RootStackParamList, "Postpartum">;
interface Props {
  navigation: PostpartumScreenNavigationProp;
}

export default function PostpartumScreen({ navigation }: Props) {
  const screenMap: Record<string, keyof RootStackParamList> = {
    PhysicalRecovery: "PhysicalRecovery",
    EmotionalRecovery: "EmotionalRecovery",
    Breastfeeding: "Breastfeeding",
    BabyCare: "BabyCare",
    PostpartumNutrition: "PostpartumNutrition",
    VisitSchedule: "VisitSchedule",
  };

  const images = [
    require("../../../assets/sections/wellness.jpg"),
    require("../../../assets/sections/ai.jpg"),
    require("../../../assets/sections/postpartum.jpg"),
    require("../../../assets/sections/tracking.jpg"),
    require("../../../assets/sections/library.jpg"),
    require("../../../assets/sections/appointments.jpg"),
  ];

  return (
    <GridScreen
      title="رعاية ما بعد الولادة"
      subtitle="دليلك الشامل لأسابيعك الأولى بعد الولادة"
      kicker="نَبضة"
      heroImage={require("../../../assets/sections/postpartum.jpg")}
      heroCaption="مبروك لكِ! كل أم تتعلم تدريجيًا — لا أحد يُولد خبيرة من اليوم الأول"
      onBack={() => navigation.goBack()}
      buttons={postpartumSections.map((section, i) => ({
        icon: "heart",
        image: images[i % images.length],
        label: section.title,
        subtitle: section.description,
        color: section.color,
        onPress: () => {
          const target = screenMap[section.screen];
          if (target) navigation.navigate(target as any);
        },
      }))}
    />
  );
}
