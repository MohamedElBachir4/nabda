import React from "react";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";
import { GridScreen } from "../../components/GridScreen";

type LibraryNavigationProp = StackNavigationProp<RootStackParamList, "Library">;
interface Props { navigation: LibraryNavigationProp; }

export default function LibraryScreen({ navigation }: Props) {
  return (
    <GridScreen
      title="المكتبة"
      subtitle="معرفة موثوقة بأسلوب بسيط وواضح"
      kicker="نَبضة"
      heroImage={require("../../../assets/sections/library.jpg")}
      heroCaption="دليلكِ الشامل للتغذية والصحة والنفس والدعم الأسري"
      onBack={() => navigation.goBack()}
      buttons={[
        {
          icon: "droplet",
          image: require("../../../assets/sections/wellness.jpg"),
          label: "التغذية",
          subtitle: "مسموح، ممنوع، وصفات",
          color: theme.colors.secondary,
          onPress: () => navigation.navigate("Nutrition"),
        },
        {
          icon: "heart",
          image: require("../../../assets/sections/tracking.jpg"),
          label: "الصحة والنفس",
          subtitle: "قلق، تنفس، نوم",
          color: theme.colors.lavender,
          onPress: () => navigation.navigate("HealthMind"),
        },
        {
          icon: "activity",
          image: require("../../../assets/sections/quick-reading.jpg"),
          label: "مشاكل شائعة",
          subtitle: "غثيان، تعب، آلام",
          color: theme.colors.peach,
          onPress: () => navigation.navigate("CommonIssues"),
        },
        {
          icon: "sparkles",
          image: require("../../../assets/sections/ai.jpg"),
          label: "خرافة أم حقيقة؟",
          subtitle: "مرجعية OMS",
          color: theme.colors.rose,
          onPress: () => navigation.navigate("Myths"),
        },
        {
          icon: "users",
          image: require("../../../assets/sections/postpartum.jpg"),
          label: "الأسرة والداعم",
          subtitle: "الزوج، الأشقاء، الدعم",
          color: theme.colors.mint,
          onPress: () => navigation.navigate("FamilySupport"),
        },
        {
          icon: "book",
          image: require("../../../assets/sections/library.jpg"),
          label: "المحتوى الديني",
          subtitle: "أدعية، أذكار، قرآن",
          color: theme.colors.rose,
          onPress: () => navigation.navigate("Religious"),
        },
        {
          icon: "search",
          image: require("../../../assets/sections/quick-ai.jpg"),
          label: "بحث ذكي",
          subtitle: "اكتبي عرضًا أو سؤالاً",
          color: theme.colors.skyBlue,
          onPress: () => navigation.navigate("SmartSearch"),
        },
      ]}
    />
  );
}
