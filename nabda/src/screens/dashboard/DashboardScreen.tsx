import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { GridScreen } from "../../components/GridScreen";
import { theme } from "../../constants/theme";
import { useAuth } from "../../hooks/useAuth";
import { useProfile } from "../../hooks/useProfile";
import { useAppointments } from "../../hooks/useAppointments";
import { ActivityIndicator } from "react-native";
import { getWeeklyData } from "../../data/pregnancyData";
import Svg, { Circle } from "react-native-svg";

type DashboardNavigationProp = StackNavigationProp<RootStackParamList, "Dashboard">;
interface Props { navigation: DashboardNavigationProp; }

export default function DashboardScreen({ navigation }: Props) {
  const { user } = useAuth();
  const { profile, loading: profileLoading } = useProfile(user);
  const { appointments, loading: apptLoading } = useAppointments(user);
  
  const week = profile?.current_week ?? 1;
  const name = profile?.name ?? "بكِ";
  const data = getWeeklyData(week);

  if (profileLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: theme.colors.background }}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  // Progress Ring Logic
  const size = 80;
  const strokeWidth = 6;
  const center = size / 2;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = week / 40;
  const strokeDashoffset = circumference - progress * circumference;

  const heroCard = (
    <View style={styles.heroWrapper}>
      <View style={styles.heroCard}>
        <View style={styles.heroTop}>
          <View style={styles.ringContainer}>
            <Svg width={size} height={size}>
              <Circle
                cx={center}
                cy={center}
                r={radius}
                stroke={theme.colors.gray200}
                strokeWidth={strokeWidth}
                fill="none"
              />
              <Circle
                cx={center}
                cy={center}
                r={radius}
                stroke={theme.colors.primary}
                strokeWidth={strokeWidth}
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                fill="none"
                transform={`rotate(-90 ${center} ${center})`}
              />
            </Svg>
            <View style={styles.ringContent}>
              <Text style={styles.progressWeek}>{week}</Text>
              <Text style={styles.progressLabel}>أسبوع</Text>
            </View>
          </View>
          
          <View style={styles.heroInfo}>
            <View style={styles.greetingRow}>
              <Text style={styles.heroGreeting}>مرحبًا {name} 🌸</Text>
              <TouchableOpacity
                onPress={() => navigation.navigate("LMPDate")}
                style={styles.editButton}
              >
                <Text style={styles.editButtonText}>✏️ تعديل</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.heroStatus}>أنتِ في الأسبوع {week} من رحلتكِ</Text>
            <View style={styles.trimesterBadge}>
              <Text style={styles.trimesterText}>
                {week <= 13 ? "الثلث الأول" : week <= 26 ? "الثلث الثاني" : "الثلث الثالث"}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.babyCard}>
          <Text style={styles.babyFruitEmoji}>{data.fruitEmoji}</Text>
          <View style={styles.babyDetails}>
            <Text style={styles.babySizeTitle}>جنينكِ الآن بحجم {data.fruit}</Text>
            <Text style={styles.babyStats}>{data.length} · {data.weight}</Text>
          </View>
        </View>

        <View style={styles.babyQuoteCard}>
          <Text style={styles.babyQuoteText}>
            " {data.babyMessage} "
          </Text>
          <Text style={styles.babyQuoteSign}>— طفلكِ الصغير ❤️</Text>
        </View>
      </View>
    </View>
  );

  const buttons = [
    { icon: "🤰", label: "متابعة الحمل", subtitle: "تطور أسبوعي", color: theme.colors.rose, onPress: () => navigation.navigate("Tracking") },
    { icon: "🏥", label: "استعدي للولادة", subtitle: "عد تنازلي وتحضير", color: theme.colors.peach, onPress: () => navigation.navigate("BirthPrep") },
    { icon: "🍼", label: "ما بعد الولادة", subtitle: "الأم والرضيع", color: theme.colors.mint, onPress: () => navigation.navigate("Postpartum") },
    { icon: "📋", label: "السجل الطبي", subtitle: "وزن وضغط وسكر", color: theme.colors.skyBlue, onPress: () => navigation.navigate("MedicalRecord") },
    { icon: "📚", label: "المكتبة", subtitle: "نصائح WHO", color: theme.colors.sage, onPress: () => navigation.navigate("Library") },
    { icon: "📅", label: "المواعيد", subtitle: "تذكيرات هامة", color: theme.colors.lavender, onPress: () => navigation.navigate("Appointments") },
    { icon: "🌸", label: "الرفاهية", subtitle: "عناية وراحة", color: theme.colors.lilac, onPress: () => navigation.navigate("Wellness") },
    { icon: "📖", label: "تجربتك", subtitle: "يوميات ورسائل", color: theme.colors.creamGold, onPress: () => navigation.navigate("Journal") },
    { icon: "✨", label: "نبضة AI", subtitle: "مساعدتكِ الذكية", color: theme.colors.primary, onPress: () => navigation.navigate("AIChat" as any) },
  ];

  const dashboardFooter = (
    <View style={styles.feedContainer}>
      <Text style={styles.feedTitle}>تحديثات لكِ 💡</Text>
      
      {/* Tip of the day */}
      <View style={[styles.feedCard, { borderRightColor: theme.colors.primary, borderRightWidth: 4 }]}>
        <Text style={styles.feedLabel}>نصيحة اليوم</Text>
        <Text style={styles.feedText}>{data.tipOfDay}</Text>
      </View>

      {/* Upcoming notification placeholder */}
      {appointments.filter(a => !a.completed).slice(0, 1).map(appt => (
        <View key={appt.id} style={[styles.feedCard, { borderRightColor: theme.colors.skyBlue, borderRightWidth: 4 }]}>
          <Text style={styles.feedLabel}>موعد قادم</Text>
          <Text style={styles.feedText}>{appt.title} — {new Date(appt.date).toLocaleDateString("ar-EG")}</Text>
        </View>
      ))}

      {appointments.filter(a => !a.completed).length === 0 && (
        <View style={[styles.feedCard, { borderRightColor: theme.colors.sage, borderRightWidth: 4 }]}>
          <Text style={styles.feedLabel}>الإشعارات</Text>
          <Text style={styles.feedText}>لا توجد مواعيد قادمة اليوم. استمتعي بوقتكِ!</Text>
        </View>
      )}
    </View>
  );

  return (
    <GridScreen
      title="نَبضة · رفيقتكِ"
      heroCard={heroCard}
      buttons={buttons}
      footer={dashboardFooter}
    />
  );
}

const styles = StyleSheet.create({
  heroWrapper: {
    paddingBottom: theme.spacing.sm,
  },
  heroCard: {
    backgroundColor: theme.colors.white,
    borderRadius: 24,
    padding: theme.spacing.lg,
    ...theme.shadows.md,
    borderWidth: 1,
    borderColor: theme.colors.gray200,
  },
  heroTop: {
    flexDirection: "row-reverse",
    alignItems: "center",
    marginBottom: theme.spacing.lg,
  },
  ringContainer: {
    width: 80,
    height: 80,
    justifyContent: "center",
    alignItems: "center",
  },
  ringContent: {
    position: "absolute",
    alignItems: "center",
  },
  progressWeek: {
    fontSize: 24,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.primary,
    marginBottom: -4,
  },
  progressLabel: {
    fontSize: 10,
    color: theme.colors.textSecondary,
  },
  heroInfo: {
    flex: 1,
    marginRight: theme.spacing.md,
    alignItems: "flex-end",
  },
  greetingRow: {
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
  },
  heroGreeting: {
    fontSize: 20,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.textPrimary,
    marginBottom: 4,
  },
  editButton: {
    backgroundColor: theme.colors.primaryLight,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  editButtonText: {
    fontSize: 12,
    color: theme.colors.primary,
    fontWeight: theme.fontWeight.semiBold,
  },
  heroStatus: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    marginBottom: 8,
  },
  trimesterBadge: {
    backgroundColor: theme.colors.primaryLight,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  trimesterText: {
    color: theme.colors.primaryDark,
    fontSize: 12,
    fontWeight: theme.fontWeight.semiBold,
  },
  babyCard: {
    flexDirection: "row-reverse",
    backgroundColor: theme.colors.gray100,
    borderRadius: 16,
    padding: 12,
    alignItems: "center",
    marginBottom: theme.spacing.md,
  },
  babyFruitEmoji: {
    fontSize: 32,
    marginLeft: 12,
  },
  babyDetails: {
    flex: 1,
    alignItems: "flex-end",
  },
  babySizeTitle: {
    fontSize: 15,
    fontWeight: theme.fontWeight.semiBold,
    color: theme.colors.textPrimary,
  },
  babyStats: {
    fontSize: 13,
    color: theme.colors.textSecondary,
    marginTop: 2,
  },
  babyQuoteCard: {
    backgroundColor: "#FFF9F9",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#FFE4E8",
  },
  babyQuoteText: {
    fontSize: 14,
    fontStyle: "italic",
    color: theme.colors.primaryDark,
    textAlign: "center",
    lineHeight: 22,
  },
  babyQuoteSign: {
    fontSize: 11,
    color: theme.colors.textSecondary,
    textAlign: "center",
    marginTop: 8,
  },
  feedContainer: {
    marginTop: theme.spacing.lg,
  },
  feedTitle: {
    fontSize: 18,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.textPrimary,
    textAlign: "right",
    marginBottom: theme.spacing.md,
  },
  feedCard: {
    backgroundColor: theme.colors.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: theme.spacing.md,
    ...theme.shadows.sm,
  },
  feedLabel: {
    fontSize: 12,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.textSecondary,
    textAlign: "right",
    marginBottom: 4,
  },
  feedText: {
    fontSize: 14,
    color: theme.colors.textPrimary,
    textAlign: "right",
    lineHeight: 20,
  },
});
