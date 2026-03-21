import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { ScrollWrapper } from "../../components/ScrollWrapper";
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
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <View style={{flexDirection:"row-reverse",alignItems:"center",backgroundColor:"#ffffff",paddingHorizontal:16,paddingVertical:10,borderRadius:24,shadowColor:"#E8889A",shadowOffset:{width:0,height:4},shadowOpacity:0.12,shadowRadius:12,elevation:4,alignSelf:"flex-start"}}><Text style={{fontSize:18,color:"#E8889A",marginLeft:8}}>❯</Text><Text style={{fontSize:15,fontWeight:"700",color:"#4B5563"}}>رجوع</Text></View>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>تغذية ما بعد الولادة 🥗</Text>
        <Text style={styles.headerSubtitle}>أطعمة تشفي جسمك وتدعم حليبك</Text>
      </View>

      <ScrollWrapper style={styles.content} showsVerticalScrollIndicator={false}>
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

        <View style={{ height: 40 }} />
      </ScrollWrapper>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  header: {
    backgroundColor: theme.colors.white,
    paddingTop: theme.spacing["3xl"],
    paddingHorizontal: theme.spacing.xl,
    paddingBottom: theme.spacing.lg,
    borderBottomLeftRadius: theme.borderRadius["2xl"],
    borderBottomRightRadius: theme.borderRadius["2xl"],
    ...theme.shadows.md,
    alignItems: "center",
  },
  backButton: { alignSelf: "flex-start", paddingBottom: theme.spacing.sm },
  backText: { color: theme.colors.textSecondary, fontSize: theme.fontSize.base },
  headerTitle: { fontSize: theme.fontSize["2xl"], fontWeight: theme.fontWeight.bold, color: theme.colors.textPrimary, marginBottom: theme.spacing.xs },
  headerSubtitle: { fontSize: theme.fontSize.sm, color: theme.colors.textSecondary, textAlign: "center" },
  content: { flex: 1, padding: theme.spacing.xl },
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
