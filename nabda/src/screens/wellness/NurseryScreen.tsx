import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
} from "react-native";
import { ScrollWrapper } from "../../components/ScrollWrapper";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";
import { nurseryThemes } from "../../data/wellnessData";

type NurseryScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  "Nursery"
>;

interface Props {
  navigation: NurseryScreenNavigationProp;
}

const essentialItems = [
  { emoji: "🛏️", name: "سرير المولود", tip: "اختاري سريرًا ذو قضبان لضمان السلامة" },
  { emoji: "🚗", name: "كرسي السيارة", tip: "ضروري قبل مغادرة المستشفى" },
  { emoji: "🪑", name: "كرسي الهزاز", tip: "يساعد على تهدئة الطفل" },
  { emoji: "🌡️", name: "جهاز مراقبة", tip: "شاشة أطفال للمراقبة عن بعد" },
  { emoji: "💡", name: "إضاءة خافتة", tip: "تساعد على الرضاعة الليلية بهدوء" },
  { emoji: "🎵", name: "مشغل أصوات", tip: "أصوات بيضاء مهدئة لنوم الطفل" },
];

export default function NurseryScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <View style={{flexDirection:"row-reverse",alignItems:"center",backgroundColor:"#ffffff",paddingHorizontal:16,paddingVertical:10,borderRadius:24,shadowColor:"#E8889A",shadowOffset:{width:0,height:4},shadowOpacity:0.12,shadowRadius:12,elevation:4,alignSelf:"flex-start"}}><Text style={{fontSize:18,color:"#E8889A",marginLeft:8}}>❯</Text><Text style={{fontSize:15,fontWeight:"700",color:"#4B5563"}}>رجوع</Text></View>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>إلهام غرفة الطفل 🛏️</Text>
        <Text style={styles.headerSubtitle}>أفكار لخلق عشّ دافئ لمولودك</Text>
      </View>

      <ScrollWrapper style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Themes */}
        <Text style={styles.sectionTitle}>أفكار الديكور</Text>
        {nurseryThemes.map((theme_item) => (
          <View key={theme_item.id} style={styles.themeCard}>
            <View style={styles.themeLeft}>
              <Text style={styles.themeEmoji}>{theme_item.emoji}</Text>
            </View>
            <View style={styles.themeRight}>
              <Text style={styles.themeTitle}>{theme_item.title}</Text>
              <Text style={styles.themeDesc}>{theme_item.description}</Text>
              <View style={styles.colorsRow}>
                {theme_item.colors.map((color, i) => (
                  <View
                    key={i}
                    style={[styles.colorSwatch, { backgroundColor: color }]}
                  />
                ))}
              </View>
            </View>
          </View>
        ))}

        {/* Essentials checklist */}
        <Text style={[styles.sectionTitle, { marginTop: theme.spacing.lg }]}>
          القائمة الأساسية للغرفة
        </Text>
        {essentialItems.map((item) => (
          <View key={item.name} style={styles.essentialCard}>
            <Text style={styles.essentialEmoji}>{item.emoji}</Text>
            <View style={styles.essentialText}>
              <Text style={styles.essentialName}>{item.name}</Text>
              <Text style={styles.essentialTip}>{item.tip}</Text>
            </View>
          </View>
        ))}

        {/* Safety tips */}
        <View style={styles.safetyCard}>
          <Text style={styles.safetyTitle}>⚠️ نصائح السلامة</Text>
          <Text style={styles.safetyText}>
            • لا وسائد أو ألحفة ثقيلة في سرير المولود{"\n"}
            • يجب أن يكون المرتبة صلبة ومناسبة{"\n"}
            • ضعي السرير بعيدًا عن الحبال والستائر{"\n"}
            • درجة حرارة الغرفة المثالية: 18-20 درجة
          </Text>
        </View>

        <View style={{ height: 40 }} />
      </ScrollWrapper>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: theme.colors.background,
    ...(Platform.OS === "web" ? { height: "100%" as any } : {}),
  },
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
  headerTitle: {
    fontSize: theme.fontSize["2xl"],
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.xs,
  },
  headerSubtitle: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
    textAlign: "center",
  },
  content: { flex: 1, padding: theme.spacing.xl },
  sectionTitle: {
    fontSize: theme.fontSize.xl,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.textPrimary,
    textAlign: "right",
    marginBottom: theme.spacing.md,
  },
  themeCard: {
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
    flexDirection: "row",
    alignItems: "center",
    ...theme.shadows.sm,
  },
  themeLeft: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: theme.colors.gray100,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: theme.spacing.md,
  },
  themeEmoji: { fontSize: 32 },
  themeRight: { flex: 1, alignItems: "flex-end" },
  themeTitle: {
    fontSize: theme.fontSize.base,
    fontWeight: theme.fontWeight.semiBold,
    color: theme.colors.textPrimary,
    marginBottom: 4,
  },
  themeDesc: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
    textAlign: "right",
    marginBottom: theme.spacing.sm,
  },
  colorsRow: { flexDirection: "row", gap: 6 },
  colorSwatch: { width: 20, height: 20, borderRadius: 10 },
  essentialCard: {
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    flexDirection: "row",
    alignItems: "center",
    ...theme.shadows.sm,
  },
  essentialEmoji: { fontSize: 28, marginLeft: theme.spacing.md },
  essentialText: { flex: 1, alignItems: "flex-end" },
  essentialName: {
    fontSize: theme.fontSize.base,
    fontWeight: theme.fontWeight.semiBold,
    color: theme.colors.textPrimary,
  },
  essentialTip: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
    textAlign: "right",
  },
  safetyCard: {
    backgroundColor: "#FFF8E1",
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.lg,
    marginTop: theme.spacing.md,
    borderLeftWidth: 4,
    borderLeftColor: "#FFB74D",
  },
  safetyTitle: {
    fontSize: theme.fontSize.base,
    fontWeight: theme.fontWeight.bold,
    color: "#E65100",
    textAlign: "right",
    marginBottom: theme.spacing.sm,
  },
  safetyText: {
    fontSize: theme.fontSize.sm,
    color: "#4E342E",
    textAlign: "right",
    lineHeight: 24,
  },
});
