import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { PageTemplate } from "../../components/PageTemplate";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";
import { postpartumNutritionFoods } from "../../data/postpartumData";

type PostpartumNutritionNavigationProp = StackNavigationProp<RootStackParamList, "PostpartumNutrition">;
interface Props { navigation: PostpartumNutritionNavigationProp; }

const mealIdeas = [
  {
    time: "الإفطار",
    emoji: "🌅",
    ideas: ["شوفان مع الموز والعسل", "بيض مسلوق مع توست أسمر", "زبادي طبيعي مع فواكه طازجة"],
  },
  {
    time: "الغداء",
    emoji: "🌞",
    ideas: ["شوربة عدس مع خبز", "دجاج مشوي مع خضروات", "سمك بالبخار مع أرز"],
  },
  {
    time: "العشاء",
    emoji: "🌙",
    ideas: ["سلطة خضراء مع تونا", "شوربة دافئة خفيفة", "بيض مقلي مع جبن"],
  },
];

export default function PostpartumNutritionScreen({ navigation }: Props) {
  return (
    <PageTemplate
      title="تغذية ما بعد الولادة"
      subtitle="أطعمة تشفي جسمك وتدعم حليبك"
      kicker="نَبضة"
      onBack={() => navigation.goBack()}
    >
      {/* Water reminder */}
      <View style={styles.waterCard}>
        <Text style={styles.waterEmoji}>💧</Text>
        <View style={styles.waterText}>
          <Text style={styles.waterTitle}>الماء أوّلًا</Text>
          <Text style={styles.waterDesc}>8-10 أكواب يوميًا — اشربي كوبًا مع كل رضعة</Text>
        </View>
      </View>

      {/* Power foods */}
      <Text style={styles.sectionTitle}>أطعمة التعافي والحليب</Text>
      <View style={styles.foodsGrid}>
        {postpartumNutritionFoods.map((food) => (
          <View key={food.id} style={styles.foodCard}>
            <Text style={styles.foodEmoji}>{food.emoji}</Text>
            <Text style={styles.foodTitle}>{food.title}</Text>
            <Text style={styles.foodDesc}>{food.description}</Text>
          </View>
        ))}
      </View>

      {/* Meal ideas */}
      <Text style={[styles.sectionTitle, { marginTop: theme.spacing.xl }]}>
        أفكار وجبات بسيطة
      </Text>
      {mealIdeas.map((meal) => (
        <View key={meal.time} style={styles.mealCard}>
          <View style={styles.mealHeader}>
            <Text style={styles.mealEmoji}>{meal.emoji}</Text>
            <Text style={styles.mealTime}>{meal.time}</Text>
          </View>
          {meal.ideas.map((idea, i) => (
            <View key={i} style={styles.ideaRow}>
              <Text style={styles.ideaBullet}>•</Text>
              <Text style={styles.ideaText}>{idea}</Text>
            </View>
          ))}
        </View>
      ))}

      {/* Avoid */}
      <View style={styles.avoidCard}>
        <Text style={styles.avoidTitle}>⚠️ خففي من:</Text>
        <Text style={styles.avoidText}>
          الكافيين (لا أكثر من كوبين قهوة) • المشروبات الغازية • الأطعمة المصنعة والحارة جدًا
        </Text>
      </View>
    </PageTemplate>
  );
}

const styles = StyleSheet.create({
  waterCard: {
    backgroundColor: "#E3F2FD",
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.md,
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.md,
    marginBottom: theme.spacing.xl,
  },
  waterEmoji: { fontSize: 36 },
  waterText: { flex: 1, alignItems: "flex-end" },
  waterTitle: { fontSize: theme.fontSize.base, fontWeight: theme.fontWeight.bold, color: "#1565C0" },
  waterDesc: { fontSize: theme.fontSize.sm, color: "#1565C0", textAlign: "right" },
  sectionTitle: {
    fontSize: theme.fontSize.xl,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.textPrimary,
    textAlign: "right",
    marginBottom: theme.spacing.md,
  },
  foodsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: theme.spacing.md,
  },
  foodCard: {
    width: "47%",
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.md,
    alignItems: "center",
    ...theme.shadows.sm,
  },
  foodEmoji: { fontSize: 36, marginBottom: theme.spacing.sm },
  foodTitle: { fontSize: theme.fontSize.sm, fontWeight: theme.fontWeight.semiBold, color: theme.colors.textPrimary, textAlign: "center", marginBottom: 4 },
  foodDesc: { fontSize: theme.fontSize.xs, color: theme.colors.textSecondary, textAlign: "center", lineHeight: 16 },
  mealCard: {
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
    ...theme.shadows.sm,
  },
  mealHeader: { flexDirection: "row", alignItems: "center", justifyContent: "flex-end", gap: theme.spacing.sm, marginBottom: theme.spacing.sm },
  mealEmoji: { fontSize: 20 },
  mealTime: { fontSize: theme.fontSize.base, fontWeight: theme.fontWeight.semiBold, color: theme.colors.textPrimary },
  ideaRow: { flexDirection: "row", justifyContent: "flex-end", gap: theme.spacing.sm, paddingVertical: 3 },
  ideaBullet: { color: theme.colors.primary },
  ideaText: { fontSize: theme.fontSize.sm, color: theme.colors.textSecondary, textAlign: "right" },
  avoidCard: {
    backgroundColor: "#FFF3E0",
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.md,
    marginTop: theme.spacing.md,
    borderLeftWidth: 3,
    borderLeftColor: "#FF9800",
  },
  avoidTitle: { fontSize: theme.fontSize.base, fontWeight: theme.fontWeight.bold, color: "#E65100", textAlign: "right", marginBottom: 6 },
  avoidText: { fontSize: theme.fontSize.sm, color: "#BF360C", textAlign: "right", lineHeight: 22 },
});
