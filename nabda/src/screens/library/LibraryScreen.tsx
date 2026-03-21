import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";
import { GridScreen } from "../../components/GridScreen";

type LibraryNavigationProp = StackNavigationProp<RootStackParamList, "Library">;
interface Props { navigation: LibraryNavigationProp; }

export default function LibraryScreen({ navigation }: Props) {
  const customHero = (
    <View style={styles.hero}>
      <Text style={styles.heroSub}>مكتبتكِ: المكان الموثوق لمتابعة حملك 🌸</Text>
      <Text style={styles.heroTitle}>دليل المعرفة الشامل</Text>
    </View>
  );

  return (
    <GridScreen
      title="المكتبة"
      onBack={() => navigation.goBack()}
      heroCard={customHero}
      buttons={[
        {
          icon: "🥗",
          label: "التغذية",
          subtitle: "مسموح، ممنوع، وصفات",
          color: theme.colors.secondary,
          onPress: () => navigation.navigate("Nutrition"),
        },
        {
          icon: "🧘‍♀️",
          label: "الصحة والنفس",
          subtitle: "قلق، تنفس، نوم",
          color: theme.colors.lavender,
          onPress: () => navigation.navigate("HealthMind"),
        },
        {
          icon: "💊",
          label: "مشاكل شائعة",
          subtitle: "غثيان، تعب، آلام",
          color: theme.colors.peach,
          onPress: () => navigation.navigate("CommonIssues"),
        },
        {
          icon: "🃏",
          label: "خرافة أم حقيقة؟",
          subtitle: "مرجعية OMS",
          color: theme.colors.rose,
          onPress: () => navigation.navigate("Myths"),
        },
        {
          icon: "👨‍👩‍👧",
          label: "الأسرة والداعم",
          subtitle: "الزوج، الأشقاء، الدعم",
          color: theme.colors.mint,
          onPress: () => navigation.navigate("FamilySupport"),
        },
        {
          icon: "🤲",
          label: "المحتوى الديني",
          subtitle: "أدعية، أذكار، قرآن",
          color: theme.colors.rose,
          onPress: () => navigation.navigate("Religious"),
        },
        {
          icon: "🔍",
          label: "بحث ذكي",
          subtitle: "اكتبي عرضًا أو سؤالاً",
          color: theme.colors.skyBlue,
          onPress: () => navigation.navigate("SmartSearch"),
        },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: theme.colors.white,
    borderRadius: 24,
    padding: 24,
    marginBottom: 16,
    alignItems: "center",
    ...theme.shadows.md,
  },
  heroSub: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    marginBottom: 8,
    fontWeight: "600",
    textAlign: "center",
  },
  heroTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: theme.colors.textPrimary,
  },
});
