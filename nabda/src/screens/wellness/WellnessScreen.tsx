import React from "react";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { GridScreen } from "../../components/GridScreen";
import { theme } from "../../constants/theme";

type WellnessNavigationProp = StackNavigationProp<RootStackParamList, "Wellness">;
interface Props { navigation: WellnessNavigationProp; }

export default function WellnessScreen({ navigation }: Props) {
  return (
    <GridScreen
      title="الرفاهية"
      subtitle="مساحة هادئة للعناية بنفسكِ وبروحيّتكِ"
      kicker="نَبضة"
      heroImage={require("../../../assets/sections/wellness.jpg")}
      heroCaption="لحظات راحة صغيرة تُحدث فرقًا كبيرًا في يومكِ"
      onBack={() => navigation.goBack()}
      buttons={[
        {
          icon: "baby",
          image: require("../../../assets/sections/wellness-names.jpg"),
          label: "أسماء المولود",
          subtitle: "معاني وأصول الأسماء",
          color: theme.colors.rose,
          onPress: () => navigation.navigate("BabyNames"),
        },
        {
          icon: "book",
          image: require("../../../assets/sections/wellness-stories.jpg"),
          label: "قصص الأمهات",
          subtitle: "تجارب حقيقية ملهمة",
          color: theme.colors.lavender,
          onPress: () => navigation.navigate("Stories"),
        },
        {
          icon: "smile",
          image: require("../../../assets/sections/wellness-games.jpg"),
          label: "ألعاب الاسترخاء",
          subtitle: "لحظات هادئة لك",
          color: theme.colors.mint,
          onPress: () => navigation.navigate("Games"),
        },
        {
          icon: "box",
          image: require("../../../assets/sections/wellness-nursery.jpg"),
          label: "إلهام غرفة الطفل",
          subtitle: "أفكار ديكور جميلة",
          color: theme.colors.secondary,
          onPress: () => navigation.navigate("Nursery"),
        },
        {
          icon: "heart",
          image: require("../../../assets/sections/wellness-beauty.jpg"),
          label: "الجمال والعناية",
          subtitle: "روتين آمن أثناء الحمل",
          color: theme.colors.peach,
          onPress: () => navigation.navigate("BeautyCare"),
        },
        {
          icon: "users",
          image: require("../../../assets/sections/wellness-relationship.jpg"),
          label: "نصائح العلاقة",
          subtitle: "للزوج والعائلة",
          color: theme.colors.skyBlue,
          onPress: () => navigation.navigate("Relationship"),
        },
      ]}
    />
  );
}
