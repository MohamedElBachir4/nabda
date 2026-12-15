import React, { useCallback, useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
  Image,
  ImageSourcePropType,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import Svg, { Circle } from "react-native-svg";
import { format } from "date-fns";
import { ar } from "date-fns/locale";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { Screen } from "../../components/Screen";
import { ScrollWrapper } from "../../components/ScrollWrapper";
import { ButtonCard, ButtonCardProps } from "../../components/ButtonCard";
import { theme, gradient } from "../../constants/theme";
import { useAuth } from "../../hooks/useAuth";
import { useProfile } from "../../hooks/useProfile";
import { useAppointments } from "../../hooks/useAppointments";
import { useLayout } from "../../hooks/useLayout";
import { getWeeklyData } from "../../data/pregnancyData";
import { calculatePregnancyWeek, parseLocalDate } from "../../utils/dateCalculations";
import { LoadingState, Card, Icon, confirmAction } from "../../ui";

type DashboardNavigationProp = StackNavigationProp<RootStackParamList, "Dashboard">;
interface Props {
  navigation: DashboardNavigationProp;
}

function greeting(): string {
  const h = new Date().getHours();
  if (h < 12) return "صباح الخير";
  if (h < 18) return "مساء الخير";
  return "مساء النور";
}

function StatTile({
  icon,
  color,
  value,
  label,
  compact = false,
}: {
  icon: string;
  color: string;
  value: string;
  label: string;
  compact?: boolean;
}) {
  return (
    <View style={[styles.stat, compact && styles.statCompact]}>
      <View style={[styles.statIcon, { backgroundColor: color + "1A" }]}>
        <Icon name={icon} size={18} color={color} />
      </View>
      <View style={[styles.statCopy, compact && { alignSelf: "stretch" }]}>
        <Text style={styles.statValue} numberOfLines={1}>
          {value}
        </Text>
        <Text style={styles.statLabel} numberOfLines={compact ? 2 : 1}>
          {label}
        </Text>
      </View>
    </View>
  );
}

function QuickAction({
  icon,
  image,
  label,
  color,
  onPress,
}: {
  icon: string;
  image?: ImageSourcePropType;
  label: string;
  color: string;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity style={styles.quick} onPress={onPress} activeOpacity={0.85}>
      {image ? (
        <View style={[styles.quickImageWrap, { backgroundColor: color + "14" }]}>
          <Image source={image} style={styles.quickImage} resizeMode="cover" />
        </View>
      ) : (
        <View style={[styles.quickIcon, { backgroundColor: color + "1A" }]}>
          <Icon name={icon} size={22} color={color} />
        </View>
      )}
      <Text style={styles.quickLabel} numberOfLines={2}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

export default function DashboardScreen({ navigation }: Props) {
  const { user, signOut } = useAuth();
  const { profile, loading: profileLoading, refetch } = useProfile(user);
  const { appointments } = useAppointments(user);
  const { isWide, contentWidth } = useLayout();

  useFocusEffect(
    useCallback(() => {
      refetch();
    }, [refetch]),
  );

  const week = profile?.lmp_date
    ? calculatePregnancyWeek(parseLocalDate(profile.lmp_date))
    : profile?.current_week ?? 1;
  const name = profile?.name?.trim() || "عزيزتي";
  const data = getWeeklyData(week);
  const trimester = week <= 13 ? "الثلث الأول" : week <= 26 ? "الثلث الثاني" : "الثلث الثالث";

  const daysLeft = useMemo(() => {
    const due = profile?.edd ? parseLocalDate(profile.edd) : null;
    if (!due) return Math.max(0, 280 - (week - 1) * 7);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return Math.max(0, Math.ceil((due.getTime() - today.getTime()) / 86400000));
  }, [profile?.edd, week]);

  const upcoming = useMemo(
    () =>
      appointments
        .filter((a) => !a.completed && new Date(a.date).getTime() >= Date.now() - 60_000)
        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()),
    [appointments],
  );
  const nextAppt = upcoming[0];

  if (profileLoading && !profile) {
    return <LoadingState message="نحضر لوحة المتابعة..." />;
  }

  const ringSize = 108;
  const stroke = 9;
  const radius = (ringSize - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.min(week / 40, 1);
  const dashOffset = circumference - progress * circumference;
  const pct = Math.round(progress * 100);

  const modules: ButtonCardProps[] = [
    {
      icon: "activity",
      image: require("../../../assets/sections/tracking.jpg"),
      label: "متابعة الحمل",
      subtitle: "تطور أسبوعي",
      color: theme.colors.rose,
      onPress: () => navigation.navigate("Tracking"),
    },
    {
      icon: "calendar",
      image: require("../../../assets/sections/appointments.jpg"),
      label: "المواعيد",
      subtitle: "تذكيرات هامة",
      color: theme.colors.lavender,
      onPress: () => navigation.navigate("Appointments"),
    },
    {
      icon: "file",
      image: require("../../../assets/sections/medical.jpg"),
      label: "السجل الطبي",
      subtitle: "وزن · ضغط · سكر",
      color: theme.colors.skyBlue,
      onPress: () => navigation.navigate("MedicalRecord"),
    },
    {
      icon: "box",
      image: require("../../../assets/sections/birthprep.jpg"),
      label: "استعدي للولادة",
      subtitle: "تحضير وعدّ تنازلي",
      color: theme.colors.peach,
      onPress: () => navigation.navigate("BirthPrep"),
    },
    {
      icon: "baby",
      image: require("../../../assets/sections/postpartum.jpg"),
      label: "ما بعد الولادة",
      subtitle: "الأم والرضيع",
      color: theme.colors.mint,
      onPress: () => navigation.navigate("Postpartum"),
    },
    {
      icon: "book",
      image: require("../../../assets/sections/library.jpg"),
      label: "المكتبة",
      subtitle: "معرفة موثوقة",
      color: theme.colors.sage,
      onPress: () => navigation.navigate("Library"),
    },
    {
      icon: "smile",
      image: require("../../../assets/sections/wellness.jpg"),
      label: "الرفاهية",
      subtitle: "عناية وراحة",
      color: theme.colors.lilac,
      onPress: () => navigation.navigate("Wellness"),
    },
    {
      icon: "edit",
      image: require("../../../assets/sections/journal.jpg"),
      label: "يومياتك",
      subtitle: "مذكرات ورسائل",
      color: theme.colors.creamGold,
      onPress: () => navigation.navigate("Journal"),
    },
    {
      icon: "zap",
      image: require("../../../assets/sections/ai.jpg"),
      label: "المساعد الذكي",
      subtitle: "مساعدة مخصصة",
      color: theme.colors.primary,
      onPress: () => navigation.navigate("AIChat" as any),
    },
  ];

  const cols = contentWidth >= 760 ? 3 : 2;
  const moduleRows: ButtonCardProps[][] = [];
  for (let i = 0; i < modules.length; i += cols) moduleRows.push(modules.slice(i, i + cols));

  // ── Hero ──
  const hero = (
    <View style={[styles.hero, gradient(theme.colors.heroFrom, theme.colors.heroTo)]}>
      <View style={styles.heroDecoA} />
      <View style={styles.heroDecoB} />

      <View style={styles.heroTop}>
        <View style={styles.ringBox}>
          <Svg width={ringSize} height={ringSize}>
            <Circle
              cx={ringSize / 2}
              cy={ringSize / 2}
              r={radius}
              stroke="rgba(255,255,255,0.25)"
              strokeWidth={stroke}
              fill="none"
            />
            <Circle
              cx={ringSize / 2}
              cy={ringSize / 2}
              r={radius}
              stroke="#FFFFFF"
              strokeWidth={stroke}
              strokeDasharray={`${circumference}`}
              strokeDashoffset={dashOffset}
              strokeLinecap="round"
              fill="none"
              transform={`rotate(-90 ${ringSize / 2} ${ringSize / 2})`}
            />
          </Svg>
          <View style={styles.ringLabel}>
            <Text style={styles.ringWeek}>{week}</Text>
            <Text style={styles.ringCap}>أسبوع</Text>
          </View>
        </View>

        <View style={styles.heroCopy}>
          <View style={styles.heroPill}>
            <Text style={styles.heroPillTxt}>{trimester}</Text>
          </View>
          <Text style={styles.heroTitle}>أنتِ في الأسبوع {week}</Text>
          <Text style={styles.heroSub}>
            حجم الجنين تقريبًا: {data.fruit} · {data.length}
          </Text>
        </View>
      </View>

      <View style={styles.progressWrap}>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${pct}%` as any }]} />
        </View>
        <View style={styles.progressMeta}>
          <Text style={styles.progressTxt}>باقي {daysLeft} يومًا للولادة</Text>
          <Text style={styles.progressTxt}>{pct}% من الرحلة</Text>
        </View>
      </View>

      <Text style={styles.quote}>«{data.babyMessage}»</Text>

      <TouchableOpacity
        style={styles.heroBtn}
        onPress={() => navigation.navigate("LMPDate")}
        activeOpacity={0.85}
      >
        <Icon name="edit" size={14} color={theme.colors.primaryDark} />
        <Text style={styles.heroBtnTxt}>تعديل تاريخ آخر دورة</Text>
      </TouchableOpacity>
    </View>
  );

  const stats = (
    <View style={isWide ? styles.statsCol : styles.statsRow}>
      <StatTile
        compact={!isWide}
        icon="clock"
        color={theme.colors.rose}
        value={`${daysLeft}`}
        label="يوم متبقٍ للولادة"
      />
      <StatTile
        compact={!isWide}
        icon="heart"
        color={theme.colors.mint}
        value={data.weight}
        label="وزن الجنين تقريبًا"
      />
      <StatTile
        compact={!isWide}
        icon="calendar"
        color={theme.colors.lavender}
        value={nextAppt ? format(new Date(nextAppt.date), "d MMM", { locale: ar }) : "—"}
        label={nextAppt ? nextAppt.title : "لا مواعيد قادمة"}
      />
    </View>
  );

  return (
    <Screen>
      <ScrollWrapper contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Top bar */}
        <View style={styles.topBar}>
          <View style={styles.topActions}>
            <TouchableOpacity
              style={styles.logoutBtn}
              onPress={() =>
                confirmAction(
                  "تسجيل الخروج",
                  "هل تريدين تسجيل الخروج من حسابكِ؟",
                  () => {
                    signOut().catch(() => undefined);
                  },
                  "تسجيل الخروج",
                )
              }
              activeOpacity={0.8}
            >
              <Icon name="logout" size={16} color={theme.colors.primaryDark} />
              <Text style={styles.logoutTxt}>تسجيل الخروج</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.iconBtn}
              onPress={() => navigation.navigate("Reminders")}
              activeOpacity={0.8}
            >
              <Icon name="bell" size={20} color={theme.colors.ink} />
              {upcoming.length > 0 ? <View style={styles.dot} /> : null}
            </TouchableOpacity>
          </View>
          <View style={styles.topCopy}>
            <Text style={styles.date}>{format(new Date(), "EEEE، d MMMM", { locale: ar })}</Text>
            <Text style={styles.hello}>
              {greeting()}، {name}
            </Text>
          </View>
        </View>

        {/* Hero + stats */}
        {isWide ? (
          <View style={styles.heroRow}>
            <View style={{ flex: 1.7 }}>{hero}</View>
            <View style={{ flex: 1 }}>{stats}</View>
          </View>
        ) : (
          <>
            {hero}
            {stats}
          </>
        )}

        {/* Quick actions */}
        <Text style={styles.sectionTitle}>إجراءات سريعة</Text>
        <View style={styles.quickRow}>
          <QuickAction
            icon="plus"
            image={require("../../../assets/sections/quick-appointment.jpg")}
            label="موعد جديد"
            color={theme.colors.lavender}
            onPress={() => navigation.navigate("AddAppointment")}
          />
          <QuickAction
            icon="activity"
            image={require("../../../assets/sections/quick-reading.jpg")}
            label="تسجيل قياس"
            color={theme.colors.skyBlue}
            onPress={() => navigation.navigate("AddReading", { type: "bp" })}
          />
          <QuickAction
            icon="edit"
            image={require("../../../assets/sections/quick-journal.jpg")}
            label="يومية جديدة"
            color={theme.colors.creamGold}
            onPress={() => navigation.navigate("NewEntry", { isLetter: false })}
          />
          <QuickAction
            icon="zap"
            image={require("../../../assets/sections/quick-ai.jpg")}
            label="اسألي المساعد"
            color={theme.colors.primary}
            onPress={() => navigation.navigate("AIChat" as any)}
          />
        </View>

        {/* Modules */}
        <Text style={styles.sectionTitle}>كل الأقسام</Text>
        <View style={styles.grid}>
          {moduleRows.map((row, ri) => (
            <View key={ri} style={styles.gridRow}>
              {row.map((m, ci) => (
                <ButtonCard key={`${ri}-${ci}`} {...m} />
              ))}
              {row.length < cols
                ? Array.from({ length: cols - row.length }).map((_, i) => (
                    <View key={`e-${i}`} style={{ flex: 1 }} />
                  ))
                : null}
            </View>
          ))}
        </View>

        {/* Feed */}
        <Text style={styles.sectionTitle}>اليوم لكِ</Text>
        <View style={isWide ? styles.feedRow : undefined}>
          <Card style={[styles.feed, isWide && { flex: 1 }]}>
            <View style={styles.feedHead}>
              <Text style={styles.feedLabel}>نصيحة اليوم</Text>
              <View style={[styles.feedIcon, { backgroundColor: theme.colors.tealSoft }]}>
                <Icon name="sparkles" size={16} color={theme.colors.secondary} />
              </View>
            </View>
            <Text style={styles.feedText}>{data.tipOfDay}</Text>
          </Card>
          <Card style={[styles.feed, isWide && { flex: 1 }]}>
            <View style={styles.feedHead}>
              <Text style={styles.feedLabel}>موعدكِ القادم</Text>
              <View style={[styles.feedIcon, { backgroundColor: theme.colors.roseSoft }]}>
                <Icon name="calendar" size={16} color={theme.colors.primary} />
              </View>
            </View>
            {nextAppt ? (
              <>
                <Text style={styles.feedTitle}>{nextAppt.title}</Text>
                <Text style={styles.feedText}>
                  {format(new Date(nextAppt.date), "EEEE d MMMM · HH:mm", { locale: ar })}
                </Text>
              </>
            ) : (
              <Text style={styles.feedText}>لا توجد مواعيد قادمة الآن.</Text>
            )}
            <TouchableOpacity
              style={styles.feedLink}
              onPress={() => navigation.navigate(nextAppt ? "Appointments" : "AddAppointment")}
            >
              <Text style={styles.feedLinkTxt}>
                {nextAppt ? "عرض كل المواعيد" : "+ إضافة موعد"}
              </Text>
            </TouchableOpacity>
          </Card>
        </View>

        <View style={{ height: 40 }} />
      </ScrollWrapper>
    </Screen>
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingHorizontal: theme.layout.pagePadding,
    paddingTop: theme.spacing.lg,
    ...(Platform.OS === "web"
      ? { maxWidth: theme.layout.maxWidth, alignSelf: "center", width: "100%" as any }
      : {}),
  },

  // Top bar
  topBar: {
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: theme.spacing.lg,
  },
  topCopy: { alignItems: "flex-end", flex: 1 },
  date: { color: theme.colors.textSecondary, fontSize: 12, fontWeight: "600" },
  hello: {
    marginTop: 2,
    color: theme.colors.ink,
    fontSize: 26,
    fontWeight: "800",
    textAlign: "right",
    ...(Platform.OS === "web" ? ({ fontFamily: theme.fonts.brand } as any) : {}),
  },
  topActions: { flexDirection: "row", gap: 8, alignItems: "center" },
  logoutBtn: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    height: 44,
    borderRadius: 14,
    backgroundColor: theme.colors.primaryLight,
    borderWidth: 1,
    borderColor: theme.colors.hairline,
    ...theme.shadows.sm,
  },
  logoutTxt: {
    fontSize: 12,
    fontWeight: "800",
    color: theme.colors.primaryDark,
  },
  iconBtn: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.hairline,
    alignItems: "center",
    justifyContent: "center",
    ...theme.shadows.sm,
  },
  dot: {
    position: "absolute",
    top: 10,
    right: 11,
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: theme.colors.primary,
    borderWidth: 2,
    borderColor: "#fff",
  },

  // Hero
  heroRow: { flexDirection: "row-reverse", gap: theme.spacing.md, alignItems: "stretch" },
  hero: {
    borderRadius: theme.borderRadius["2xl"],
    padding: theme.spacing.lg,
    overflow: "hidden",
    ...theme.shadows.lg,
  },
  heroDecoA: {
    position: "absolute",
    top: -70,
    left: -50,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: "rgba(255,255,255,0.10)",
  },
  heroDecoB: {
    position: "absolute",
    bottom: -90,
    right: -40,
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: "rgba(255,255,255,0.07)",
  },
  heroTop: { flexDirection: "row-reverse", alignItems: "center", gap: 18 },
  ringBox: { width: 108, height: 108, alignItems: "center", justifyContent: "center" },
  ringLabel: { position: "absolute", alignItems: "center" },
  ringWeek: { color: "#fff", fontSize: 34, fontWeight: "800", lineHeight: 38 },
  ringCap: { color: "rgba(255,255,255,0.85)", fontSize: 12, fontWeight: "600" },
  heroCopy: { flex: 1, alignItems: "flex-end" },
  heroPill: {
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: theme.borderRadius.full,
    marginBottom: 8,
  },
  heroPillTxt: { color: "#fff", fontSize: 12, fontWeight: "700" },
  heroTitle: { color: "#fff", fontSize: 22, fontWeight: "800", textAlign: "right" },
  heroSub: {
    color: "rgba(255,255,255,0.88)",
    fontSize: 13,
    marginTop: 4,
    textAlign: "right",
    lineHeight: 20,
  },
  progressWrap: { marginTop: theme.spacing.lg },
  progressTrack: {
    height: 8,
    borderRadius: 4,
    backgroundColor: "rgba(255,255,255,0.25)",
    overflow: "hidden",
  },
  progressFill: { height: 8, borderRadius: 4, backgroundColor: "#fff" },
  progressMeta: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    marginTop: 8,
  },
  progressTxt: { color: "rgba(255,255,255,0.92)", fontSize: 12, fontWeight: "600" },
  quote: {
    marginTop: theme.spacing.md,
    color: "rgba(255,255,255,0.95)",
    fontSize: 14,
    lineHeight: 24,
    textAlign: "center",
    fontStyle: "italic",
  },
  heroBtn: {
    marginTop: theme.spacing.md,
    alignSelf: "center",
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#fff",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: theme.borderRadius.full,
  },
  heroBtnTxt: { color: theme.colors.primaryDark, fontWeight: "800", fontSize: 13 },

  // Stats
  statsRow: { flexDirection: "row-reverse", gap: theme.spacing.sm, marginTop: theme.spacing.md },
  statsCol: { flex: 1, gap: theme.spacing.sm },
  stat: {
    flex: 1,
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 10,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.xl,
    borderWidth: 1,
    borderColor: theme.colors.hairline,
    padding: 12,
    ...theme.shadows.sm,
  },
  statCompact: {
    flexDirection: "column",
    alignItems: "flex-end",
    gap: 8,
  },
  statIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  statCopy: { flex: 1, alignItems: "flex-end" },
  statValue: { color: theme.colors.ink, fontSize: 15, fontWeight: "800" },
  statLabel: { color: theme.colors.textSecondary, fontSize: 11, marginTop: 1 },

  // Sections
  sectionTitle: {
    textAlign: "right",
    fontSize: 17,
    fontWeight: "800",
    color: theme.colors.ink,
    marginTop: theme.spacing.xl,
    marginBottom: theme.spacing.md,
  },
  quickRow: { flexDirection: "row-reverse", gap: theme.spacing.sm },
  quick: {
    flex: 1,
    alignItems: "center",
    gap: 8,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.xl,
    borderWidth: 1,
    borderColor: theme.colors.hairline,
    paddingTop: 10,
    paddingBottom: 12,
    paddingHorizontal: 8,
    ...theme.shadows.sm,
    ...(Platform.OS === "web" ? ({ cursor: "pointer" } as any) : {}),
  },
  quickImageWrap: {
    width: "100%",
    height: 72,
    borderRadius: 14,
    overflow: "hidden",
  },
  quickImage: {
    width: "100%",
    height: "100%",
  },
  quickIcon: {
    width: 46,
    height: 46,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  quickLabel: {
    color: theme.colors.ink,
    fontSize: 12,
    fontWeight: "700",
    textAlign: "center",
    lineHeight: 18,
  },

  grid: { gap: theme.spacing.md },
  gridRow: { flexDirection: "row", gap: theme.spacing.md },

  // Feed
  feedRow: { flexDirection: "row-reverse", gap: theme.spacing.md },
  feed: { marginBottom: theme.spacing.md },
  feedHead: {
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  feedIcon: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  feedLabel: { color: theme.colors.textSecondary, fontSize: 12, fontWeight: "800" },
  feedTitle: {
    color: theme.colors.ink,
    fontSize: 16,
    fontWeight: "800",
    textAlign: "right",
    marginBottom: 4,
  },
  feedText: {
    textAlign: "right",
    color: theme.colors.textPrimary,
    fontSize: 14,
    lineHeight: 23,
  },
  feedLink: { marginTop: 12, alignSelf: "flex-end" },
  feedLinkTxt: { color: theme.colors.primary, fontWeight: "800", fontSize: 13 },
});
