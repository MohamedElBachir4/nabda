import React from "react";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { GridScreen } from "../../components/GridScreen";
import { theme } from "../../constants/theme";

type PostBirthNavigationProp = StackNavigationProp<RootStackParamList, "PostBirth">;
interface Props { navigation: PostBirthNavigationProp; }

export default function PostBirthScreen({ navigation }: Props) {
  return (
    <GridScreen
      title="ما بعد الولادة فوراً ❤️"
      kicker="نَبضة"
      onBack={() => navigation.goBack()}
      buttons={[
        { 
          icon: "📊", 
          label: "اختبار أبغار", 
          subtitle: "ماذا يعني التقييم؟", 
          color: theme.colors.skyBlue, 
          onPress: () => navigation.navigate("Article", { articleId: "apgar-vitk", title: "أبغار وفيتامين K" }) 
        },
        { 
          icon: "🫂", 
          label: "الساعة الذهبية", 
          subtitle: "أول تلامس جسدي", 
          color: theme.colors.rose, 
          onPress: () => navigation.navigate("Article", { articleId: "skin-to-skin", title: "الساعة الذهبية" }) 
        },
        { 
          icon: "🍼", 
          label: "أول رضعة", 
          subtitle: "اللبأ (الذهب السائل)", 
          color: theme.colors.peach, 
          onPress: () => navigation.navigate("Article", { articleId: "bf-benefits", title: "فوائد الرضاعة الأولى" }) 
        },
        { 
          icon: "💉", 
          label: "فيتامين K وقطرة العين", 
          subtitle: "إجراءات روتينية هامة", 
          color: theme.colors.lavender, 
          onPress: () => navigation.navigate("Article", { articleId: "apgar-vitk", title: "فيتامين K وقطرة العين" }) 
        },
      ]}
    />
  );
}
