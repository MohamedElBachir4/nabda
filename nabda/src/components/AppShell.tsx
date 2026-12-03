import React from "react";
import { View, Text, StyleSheet, ScrollView, Pressable, Platform } from "react-native";
import { theme, gradient } from "../constants/theme";
import { Icon } from "../ui/Icon";
import { useLayout } from "../hooks/useLayout";

export type NavKey =
  | "Dashboard"
  | "Tracking"
  | "Appointments"
  | "MedicalRecord"
  | "BirthPrep"
  | "Postpartum"
  | "Library"
  | "Wellness"
  | "Journal"
  | "AIChat";

interface NavItem {
  key: NavKey;
  label: string;
  short?: string;
  icon: string;
}

const SIDEBAR_ITEMS: NavItem[] = [
  { key: "Dashboard", label: "الرئيسية", icon: "home" },
  { key: "Tracking", label: "متابعة الحمل", icon: "activity" },
  { key: "Appointments", label: "المواعيد والتذكيرات", icon: "calendar" },
  { key: "MedicalRecord", label: "السجل الطبي", icon: "file" },
  { key: "BirthPrep", label: "استعدي للولادة", icon: "box" },
  { key: "Postpartum", label: "ما بعد الولادة", icon: "baby" },
  { key: "Library", label: "المكتبة", icon: "book" },
  { key: "Wellness", label: "الرفاهية", icon: "smile" },
  { key: "Journal", label: "يومياتك", icon: "edit" },
];

const TAB_ITEMS: NavItem[] = [
  { key: "Dashboard", label: "الرئيسية", icon: "home" },
  { key: "Tracking", label: "المتابعة", icon: "activity" },
  { key: "Appointments", label: "المواعيد", icon: "calendar" },
  { key: "Library", label: "المكتبة", icon: "book" },
  { key: "AIChat", label: "المساعد", icon: "chat" },
];

const GROUPS: Record<NavKey, string[]> = {
  Dashboard: ["Dashboard", "LMPDate"],
  Tracking: ["Tracking"],
  Appointments: ["Appointments", "CalendarView", "AddAppointment", "Reminders"],
  MedicalRecord: [
    "MedicalRecord",
    "Measurements",
    "LabResults",
    "Ultrasound",
    "ExportPDF",
    "AddReading",
    "AddLabResult",
    "AddUltrasound",
  ],
  BirthPrep: [
    "BirthPrep",
    "LaborInfo",
    "BirthPreparation",
    "DeliveryDay",
    "HospitalBag",
    "PostBirth",
  ],
  Postpartum: [
    "Postpartum",
    "PhysicalRecovery",
    "EmotionalRecovery",
    "PostpartumNutrition",
    "VisitSchedule",
    "BabyCare",
    "Breastfeeding",
    "NursingLog",
    "FirstDays",
    "PostpartumCare",
    "Vaccines",
    "PostpartumVisits",
    "BabyCareLogs",
  ],
  Library: [
    "Library",
    "Article",
    "SmartSearch",
    "Nutrition",
    "HealthMind",
    "CommonIssues",
    "Myths",
    "FamilySupport",
    "Religious",
  ],
  Wellness: [
    "Wellness",
    "BabyNames",
    "Stories",
    "Games",
    "PuzzleGame",
    "LuckyBox",
    "Nursery",
    "BeautyCare",
    "Relationship",
  ],
  Journal: ["Journal", "NewEntry", "EntryDetail", "JournalPrompts", "BabyLetters", "VoiceRecorder"],
  AIChat: ["AIChat", "SymptomChecker"],
};

/** Routes on which the mobile bottom bar is visible (top-level destinations only). */
const ROOT_ROUTES = new Set<string>([
  "Dashboard",
  "Tracking",
  "Appointments",
  "Library",
  "AIChat",
  "MedicalRecord",
  "BirthPrep",
  "Postpartum",
  "Wellness",
  "Journal",
]);

export function groupForRoute(route?: string): NavKey | null {
  if (!route) return null;
  for (const key of Object.keys(GROUPS) as NavKey[]) {
    if (GROUPS[key].includes(route)) return key;
  }
  return null;
}

interface Props {
  enabled: boolean;
  currentRoute?: string;
  userName?: string | null;
  onNavigate: (key: NavKey) => void;
  onSignOut: () => void;
  children: React.ReactNode;
}

export function AppShell({
  enabled,
  currentRoute,
  userName,
  onNavigate,
  onSignOut,
  children,
}: Props) {
  const { isDesktop } = useLayout();
  const active = groupForRoute(currentRoute);
  const showSidebar = enabled && isDesktop;
  const showTabs = enabled && !isDesktop && !!currentRoute && ROOT_ROUTES.has(currentRoute);

  return (
    <View style={styles.root}>
      <View style={styles.body}>
        {showSidebar ? (
          <Sidebar
            active={active}
            userName={userName}
            onNavigate={onNavigate}
            onSignOut={onSignOut}
          />
        ) : null}
        <View style={styles.content}>{children}</View>
      </View>
      {showTabs ? <TabBar active={active} onNavigate={onNavigate} /> : null}
    </View>
  );
}

// ── Sidebar (desktop web) ───────────────────────────────────────────────────

function Sidebar({
  active,
  userName,
  onNavigate,
  onSignOut,
}: {
  active: NavKey | null;
  userName?: string | null;
  onNavigate: (k: NavKey) => void;
  onSignOut: () => void;
}) {
  const initial = (userName?.trim()?.[0] || "ن").toUpperCase();
  return (
    <View style={styles.sidebar}>
      <View style={styles.brandRow}>
        <View style={styles.brandText}>
          <Text style={styles.brandName}>نَبضة</Text>
          <Text style={styles.brandTag}>رفيقتكِ في رحلة الحمل</Text>
        </View>
        <View style={[styles.brandMark, gradient(theme.colors.heroFrom, theme.colors.heroTo)]}>
          <Text style={styles.brandMarkTxt}>ن</Text>
        </View>
      </View>

      <ScrollView style={styles.navScroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.navCaption}>القائمة</Text>
        {SIDEBAR_ITEMS.map((item) => {
          const isActive = active === item.key;
          return (
            <Pressable
              key={item.key}
              onPress={() => onNavigate(item.key)}
              style={((state: any) => [
                styles.navItem,
                isActive && styles.navItemActive,
                !isActive && state?.hovered && styles.navItemHover,
              ]) as any}
            >
              <Text style={[styles.navLabel, isActive && styles.navLabelActive]}>
                {item.label}
              </Text>
              <View style={[styles.navIcon, isActive && styles.navIconActive]}>
                <Icon
                  name={item.icon}
                  size={18}
                  color={isActive ? theme.colors.primary : theme.colors.gray500}
                />
              </View>
              {isActive ? <View style={styles.navBar} /> : null}
            </Pressable>
          );
        })}
      </ScrollView>

      <Pressable
        onPress={() => onNavigate("AIChat")}
        style={[styles.aiCard, gradient(theme.colors.secondary, "#0B4F4A")]}
      >
        <View style={styles.aiIcon}>
          <Icon name="sparkles" size={18} color="#fff" />
        </View>
        <Text style={styles.aiTitle}>اسألي نَبضة الذكية</Text>
        <Text style={styles.aiSub}>إجابات فورية عن حملكِ وأعراضكِ</Text>
      </Pressable>

      <View style={styles.userRow}>
        <Pressable onPress={onSignOut} style={styles.signOut} hitSlop={8}>
          <Icon name="logout" size={16} color={theme.colors.gray500} />
          <Text style={styles.signOutTxt}>خروج</Text>
        </Pressable>
        <View style={styles.userInfo}>
          <Text style={styles.userName} numberOfLines={1}>
            {userName?.trim() || "حسابي"}
          </Text>
          <Text style={styles.userRole}>مرحبًا بكِ</Text>
        </View>
        <View style={styles.avatar}>
          <Text style={styles.avatarTxt}>{initial}</Text>
        </View>
      </View>
    </View>
  );
}

// ── Bottom tab bar (mobile) ─────────────────────────────────────────────────

function TabBar({
  active,
  onNavigate,
}: {
  active: NavKey | null;
  onNavigate: (k: NavKey) => void;
}) {
  return (
    <View style={styles.tabBar}>
      {TAB_ITEMS.map((item) => {
        const isActive = active === item.key;
        return (
          <Pressable key={item.key} style={styles.tabItem} onPress={() => onNavigate(item.key)}>
            <View style={[styles.tabPill, isActive && styles.tabPillActive]}>
              <Icon
                name={item.icon}
                size={21}
                color={isActive ? theme.colors.primary : theme.colors.gray400}
                strokeWidth={isActive ? 2.2 : 1.8}
              />
            </View>
            <Text style={[styles.tabLabel, isActive && styles.tabLabelActive]}>{item.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    minHeight: 0,
    backgroundColor: theme.colors.background,
    ...(Platform.OS === "web" ? { height: "100%" as any } : {}),
  },
  body: {
    flex: 1,
    minHeight: 0,
    flexDirection: "row-reverse",
  },
  content: { flex: 1, minWidth: 0, minHeight: 0 },

  // Sidebar
  sidebar: {
    width: theme.layout.sidebarWidth,
    backgroundColor: theme.colors.surface,
    borderLeftWidth: 1,
    borderLeftColor: theme.colors.hairline,
    paddingTop: 22,
    paddingBottom: 16,
    paddingHorizontal: 16,
    ...(Platform.OS === "web" ? { height: "100%" as any } : {}),
  },
  brandRow: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 6,
    marginBottom: 22,
  },
  brandMark: {
    width: 46,
    height: 46,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    ...theme.shadows.md,
  },
  brandMarkTxt: { color: "#fff", fontSize: 24, fontWeight: "800" },
  brandText: { flex: 1, alignItems: "flex-end" },
  brandName: {
    fontSize: 22,
    fontWeight: "800",
    color: theme.colors.ink,
    ...(Platform.OS === "web" ? ({ fontFamily: theme.fonts.brand } as any) : {}),
  },
  brandTag: { fontSize: 11, color: theme.colors.textSecondary, marginTop: 1 },
  navScroll: { flex: 1 },
  navCaption: {
    fontSize: 11,
    fontWeight: "700",
    color: theme.colors.textLight,
    textAlign: "right",
    marginBottom: 8,
    paddingHorizontal: 8,
    letterSpacing: 0.6,
  },
  navItem: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 12,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 14,
    marginBottom: 4,
    ...(Platform.OS === "web" ? ({ cursor: "pointer", transition: "background-color 140ms ease" } as any) : {}),
  },
  navItemActive: { backgroundColor: theme.colors.roseSoft },
  navItemHover: { backgroundColor: theme.colors.surfaceMuted },
  navIcon: {
    width: 34,
    height: 34,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.surfaceMuted,
  },
  navIconActive: { backgroundColor: "#fff" },
  navLabel: {
    flex: 1,
    fontSize: 14,
    fontWeight: "600",
    color: theme.colors.textSecondary,
    textAlign: "right",
  },
  navLabelActive: { color: theme.colors.primaryDark, fontWeight: "800" },
  navBar: {
    position: "absolute",
    right: -16,
    top: 10,
    bottom: 10,
    width: 4,
    borderTopLeftRadius: 4,
    borderBottomLeftRadius: 4,
    backgroundColor: theme.colors.primary,
  },

  aiCard: {
    borderRadius: 18,
    padding: 14,
    marginTop: 10,
    marginBottom: 14,
    alignItems: "flex-end",
    ...(Platform.OS === "web" ? ({ cursor: "pointer" } as any) : {}),
  },
  aiIcon: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: "rgba(255,255,255,0.18)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  aiTitle: { color: "#fff", fontWeight: "800", fontSize: 14 },
  aiSub: { color: "rgba(255,255,255,0.78)", fontSize: 11, marginTop: 2, textAlign: "right" },

  userRow: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 10,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: theme.colors.hairline,
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: theme.colors.primaryLight,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarTxt: { color: theme.colors.primaryDark, fontWeight: "800", fontSize: 16 },
  userInfo: { flex: 1, alignItems: "flex-end" },
  userName: { fontWeight: "700", color: theme.colors.ink, fontSize: 13 },
  userRole: { fontSize: 11, color: theme.colors.textSecondary },
  signOut: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 10,
    ...(Platform.OS === "web" ? ({ cursor: "pointer" } as any) : {}),
  },
  signOutTxt: { fontSize: 12, color: theme.colors.gray500, fontWeight: "600" },

  // Tab bar
  tabBar: {
    flexDirection: "row-reverse",
    backgroundColor: theme.colors.surface,
    borderTopWidth: 1,
    borderTopColor: theme.colors.hairline,
    paddingTop: 8,
    paddingBottom: Platform.OS === "ios" ? 22 : 10,
    paddingHorizontal: 6,
    ...theme.shadows.lg,
  },
  tabItem: {
    flex: 1,
    alignItems: "center",
    gap: 3,
    ...(Platform.OS === "web" ? ({ cursor: "pointer" } as any) : {}),
  },
  tabPill: {
    width: 56,
    height: 30,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  tabPillActive: { backgroundColor: theme.colors.roseSoft },
  tabLabel: { fontSize: 11, color: theme.colors.gray400, fontWeight: "600" },
  tabLabelActive: { color: theme.colors.primaryDark, fontWeight: "800" },
});
