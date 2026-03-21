import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { useAuth } from "../hooks/useAuth";
import { useProfile } from "../hooks/useProfile";

// ── Auth ──────────────────────────────────────────────────────────────────
import SignInScreen from "../screens/auth/SignInScreen";

// ── Onboarding ──────────────────────────────────────────────────────────────
import WelcomeScreen from "../screens/onboarding/WelcomeScreen";
import OnboardingScreen from "../screens/onboarding/OnboardingScreen";
import NameScreen from "../screens/onboarding/NameScreen";
import LMPDateScreen from "../screens/onboarding/LMPDateScreen";
import PregnancyHistoryScreen from "../screens/onboarding/PregnancyHistoryScreen";
import HealthInfoScreen from "../screens/onboarding/HealthInfoScreen";
import PrivacyPolicyScreen from "../screens/legal/PrivacyPolicyScreen";
import TermsOfServiceScreen from "../screens/legal/TermsOfServiceScreen";
import { runDiagnostics } from "../diagnostics";

// ── Core / Dashboard ────────────────────────────────────────────────────────
import DashboardScreen from "../screens/dashboard/DashboardScreen";

// ── Tracking ────────────────────────────────────────────────────────────────
import TrackingScreen from "../screens/tracking/TrackingScreen";
import PregnancyTrackingScreen from "../screens/tracking/PregnancyTrackingScreen"; // baby dev content
import MomChangesScreen from "../screens/tracking/MomChangesScreen";
import DailyTipsScreen from "../screens/tracking/DailyTipsScreen";
import DangerSignsScreen from "../screens/tracking/DangerSignsScreen";

// ── Library ─────────────────────────────────────────────────────────────────
import LibraryScreen from "../screens/library/LibraryScreen";
import ArticleDetailScreen from "../screens/library/ArticleDetailScreen";
import SmartSearchScreen from "../screens/library/SmartSearchScreen";

// ── Appointments ─────────────────────────────────────────────────────────────
import AppointmentsScreen from "../screens/appointments/AppointmentsScreen";
import AddAppointmentScreen from "../screens/appointments/AddAppointmentScreen";
import RemindersScreen from "../screens/appointments/RemindersScreen";
import CalendarScreen from "../screens/appointments/CalendarScreen";

// ── Birth Prep ────────────────────────────────────────────────────────────────
import BirthPrepScreen from "../screens/birthprep/BirthPrepScreen";
import LaborInfoScreen from "../screens/birthprep/LaborInfoScreen";
import BirthPreparationScreen from "../screens/birthprep/BirthPreparationScreen";
import DeliveryDayScreen from "../screens/birthprep/DeliveryDayScreen";
import HospitalBagScreen from "../screens/birthprep/HospitalBagScreen";

// ── Medical Record ─────────────────────────────────────────────────────────
import MedicalRecordScreen from "../screens/medical/MedicalRecordScreen";
import MedicalRecordsScreen from "../screens/medical/MedicalRecordsScreen";
import AddReadingScreen from "../screens/medical/AddReadingScreen";
import AddLabResultScreen from "../screens/medical/AddLabResultScreen";
import AddUltrasoundScreen from "../screens/medical/AddUltrasoundScreen";

// ── Wellness ───────────────────────────────────────────────────────────────
import WellnessScreen from "../screens/wellness/WellnessScreen";
import BabyNamesScreen from "../screens/wellness/BabyNamesScreen";
import StoriesScreen from "../screens/wellness/StoriesScreen";
import { ScrollWrapper } from "../components/ScrollWrapper";
import GamesScreen from "../screens/wellness/GamesScreen";
import PuzzleGameScreen from "../screens/wellness/PuzzleGameScreen";
import LuckyBoxScreen from "../screens/wellness/LuckyBoxScreen";
import NurseryScreen from "../screens/wellness/NurseryScreen";
import BeautyCareScreen from "../screens/wellness/BeautyCareScreen";
import RelationshipScreen from "../screens/wellness/RelationshipScreen";

// ── Journal ────────────────────────────────────────────────────────────────
import JournalScreen from "../screens/journal/JournalScreen";
import NewEntryScreen from "../screens/journal/NewEntryScreen";
import EntryDetailScreen from "../screens/journal/EntryDetailScreen";
import JournalPromptsScreen from "../screens/journal/JournalPromptsScreen";
import BabyLettersScreen from "../screens/journal/BabyLettersScreen";
import VoiceRecorderScreen from "../screens/journal/VoiceRecorderScreen";

// ── Baby Care ──────────────────────────────────────────────────────────────
import BabyCareScreen from "../screens/babycare/BabyCareScreen";
import BreastfeedingScreen from "../screens/postpartum/BreastfeedingScreen";
import NursingLogScreen from "../screens/babycare/NursingLogScreen";
import FirstDaysScreen from "../screens/babycare/FirstDaysScreen";
import PostpartumCareScreen from "../screens/babycare/PostpartumCareScreen";
import BabyCareLogsScreen from "../screens/babycare/BabyCareLogsScreen";

// ── Postpartum ──────────────────────────────────────────────────────────────
import PhysicalRecoveryScreen from "../screens/postpartum/PhysicalRecoveryScreen";
import EmotionalRecoveryScreen from "../screens/postpartum/EmotionalRecoveryScreen";
import PostpartumNutritionScreen from "../screens/postpartum/PostpartumNutritionScreen";
import VisitScheduleScreen from "../screens/postpartum/VisitScheduleScreen";

export type RootStackParamList = {
  // Auth
  SignIn: undefined;
  // Onboarding (kept for legacy)
  Welcome: undefined;
  Onboarding: undefined;
  Name: undefined;
  LMPDate: undefined;
  PregnancyHistory: undefined;
  HealthInfo: undefined;
  // Dashboard
  Dashboard: undefined;
  // Tracking
  Tracking: undefined;
  BabyDevelopment: undefined;
  MomChanges: undefined;
  DailyTips: undefined;
  DangerSigns: undefined;
  // Library
  Library: undefined;
  Article: { articleId: string; title?: string };
  SmartSearch: undefined;
  Nutrition: undefined;
  HealthMind: undefined;
  CommonIssues: undefined;
  Myths: undefined;
  FamilySupport: undefined;
  // Appointments
  Appointments: undefined;
  CalendarView: undefined;
  AddAppointment: undefined;
  Reminders: undefined;
  // Birth Prep
  BirthPrep: undefined;
  LaborInfo: undefined;
  BirthPreparation: undefined;
  DeliveryDay: undefined;
  HospitalBag: undefined;
  // Medical
  MedicalRecord: undefined;
  Measurements: undefined;
  LabResults: undefined;
  Ultrasound: undefined;
  ExportPDF: undefined;
  AddReading: { type: "bp" | "sugar" | "weight" };
  AddLabResult: undefined;
  AddUltrasound: undefined;
  // Wellness
  Wellness: undefined;
  BabyNames: undefined;
  Stories: undefined;
  Games: undefined;
  PuzzleGame: undefined;
  LuckyBox: undefined;
  Nursery: undefined;
  BeautyCare: undefined;
  Relationship: undefined;
  // Journal
  Journal: undefined;
  NewEntry: { isLetter?: boolean; promptText?: string };
  EntryDetail: { entryId: string; isLetter?: boolean };
  JournalPrompts: undefined;
  BabyLetters: undefined;
  VoiceRecorder: undefined;
  // Baby Care
  BabyCare: undefined;
  Breastfeeding: undefined;
  NursingLog: undefined;
  FirstDays: undefined;
  Vaccines: undefined;
  PostpartumCare: undefined;
  PostpartumVisits: undefined;
  BabyCareLogs: undefined;
  // Postpartum sub-screens
  Postpartum: undefined;
  PhysicalRecovery: undefined;
  EmotionalRecovery: undefined;
  PostpartumNutrition: undefined;
  VisitSchedule: undefined;
  Privacy: undefined;
  Terms: undefined;
  // Legacy names (kept for compatibility)
  MedicalRecords: undefined;
  BabyFirstDays: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();

// Stub screens for routes that navigate to existing screens under a different name
function BabyDevelopmentScreen(props: any) {
  return <PregnancyTrackingScreen {...props} />;
}
function MeasurementsScreen(props: any) {
  return <MedicalRecordsScreen {...props} />;
}

// Named hub screens (extracted to avoid inline component warning)
function NutritionScreen(p: any) {
  return <GridHubProxy {...p} title="التغذية 🥗" items={[
    { icon: "✅", label: "مسموح هذا الأسبوع", color: "#A8C5A0", id: "nutrition-allowed" },
    { icon: "🚫", label: "أطعمة ممنوعة", color: "#E8889A", id: "nutrition-avoid" },
    { icon: "🤢", label: "نصائح الغثيان", color: "#F5C9A0", id: "nausea-tips" },
    { icon: "🍳", label: "وصفات سهلة", color: "#90CAF9", id: "easy-recipes" },
    { icon: "🥩", label: "وجبات غنية بالحديد", color: "#CE93D8", id: "iron-meals" },
    { icon: "💊", label: "نصائح الإمساك", color: "#80CBC4", id: "constipation" },
  ]} />;
}
function HealthMindScreen(p: any) {
  return <GridHubProxy {...p} title="الصحة والنفس 🧠" items={[
    { icon: "😰", label: "القلق والتوتر", color: "#CE93D8", id: "anxiety" },
    { icon: "💨", label: "تمارين التنفس", color: "#80CBC4", id: "breathing-lib" },
    { icon: "🏃‍♀️", label: "رياضة آمنة", color: "#A8C5A0", id: "safe-workout" },
    { icon: "😴", label: "وضعيات النوم", color: "#C9B8E8", id: "sleep-positions" },
    { icon: "🕌", label: "الركن الديني", color: "#F0D080", id: "religious" },
    { icon: "▶️", label: "مقاطع قصيرة", color: "#90CAF9", id: "videos" },
  ]} />;
}
function CommonIssuesScreen(p: any) {
  return <GridHubProxy {...p} title="مشاكل شائعة 💊" items={[
    { icon: "🤢", label: "الغثيان", color: "#A8C5A0", id: "nausea" },
    { icon: "😴", label: "الإرهاق", color: "#C9B8E8", id: "fatigue" },
    { icon: "🔙", label: "آلام الظهر", color: "#F5C9A0", id: "backpain" },
    { icon: "🔥", label: "حرقة المعدة", color: "#E8889A", id: "heartburn" },
    { icon: "💧", label: "كثرة اللعاب", color: "#90CAF9", id: "saliva" },
    { icon: "🦶", label: "تورم القدمين", color: "#80CBC4", id: "swelling" },
    { icon: "💫", label: "الدوار", color: "#CE93D8", id: "dizziness" },
    { icon: "🚽", label: "الإمساك", color: "#F0D080", id: "constipation2" },
  ]} />;
}
function FamilySupportScreen(p: any) {
  return <GridHubProxy {...p} title="الأسرة والدعم 👨‍👩‍👧" items={[
    { icon: "👨", label: "دور الزوج بحسب الثلثي", color: "#90CAF9", id: "partner-role" },
    { icon: "💬", label: "التواصل بين الزوجين", color: "#CE93D8", id: "couple-comm" },
    { icon: "👧", label: "تحضير الأشقاء", color: "#A8C5A0", id: "siblings" },
    { icon: "❤️", label: "دعم العائلة", color: "#E8889A", id: "family-tips" },
  ]} />;
}

export default function RootNavigator() {
  const { session, user, loading } = useAuth();
  const { profile, loading: profileLoading } = useProfile(user ?? null);

  useEffect(() => {
    runDiagnostics();
  }, []);

  if (loading || profileLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#FDF6EC" }}>
        <ActivityIndicator size="large" color="#E8889A" />
      </View>
    );
  }

  const isLoggedIn = !!user;
  const isOnboarded = profile?.onboarding_completed;

  return (
    <View style={{ flex: 1, minHeight: 0 }}>
      <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          cardStyle: { backgroundColor: "#FDF6EC" },
          cardOverlayEnabled: false,
          cardShadowEnabled: false,
        }}
      >
        {!isLoggedIn ? (
          <>
            <Stack.Screen name="SignIn" component={SignInScreen} />
            <Stack.Screen name="Welcome" component={WelcomeScreen} />
            <Stack.Screen name="Onboarding" component={OnboardingScreen} />
            <Stack.Screen name="Privacy" component={PrivacyPolicyScreen} />
            <Stack.Screen name="Terms" component={TermsOfServiceScreen} />
          </>
        ) : !isOnboarded ? (
          <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        ) : (
          <>
            <Stack.Screen name="Dashboard" component={DashboardScreen} />

            {/* Tracking */}
            <Stack.Screen name="Tracking" component={TrackingScreen} />

            {/* Library */}
            <Stack.Screen name="Library" component={LibraryScreen} />
            <Stack.Screen name="Article" component={ArticleDetailScreen} />
            <Stack.Screen name="SmartSearch" component={SmartSearchScreen} />
            {/* Library sub-hubs — reuse Article with section as articleId */}
            <Stack.Screen name="Nutrition" component={NutritionScreen} />
            <Stack.Screen name="HealthMind" component={HealthMindScreen} />
            <Stack.Screen name="CommonIssues" component={CommonIssuesScreen} />
            <Stack.Screen name="Myths" component={MythsScreen} />
            <Stack.Screen name="FamilySupport" component={FamilySupportScreen} />

            {/* Appointments */}
            <Stack.Screen name="Appointments" component={AppointmentsScreen} />
            <Stack.Screen name="CalendarView" component={CalendarScreen} />
            <Stack.Screen name="AddAppointment" component={AddAppointmentScreen} />
            <Stack.Screen name="Reminders" component={RemindersScreen} />

            {/* Birth Prep */}
            <Stack.Screen name="BirthPrep" component={BirthPrepScreen} />
            <Stack.Screen name="LaborInfo" component={LaborInfoScreen} />
            <Stack.Screen name="BirthPreparation" component={BirthPreparationScreen} />
            <Stack.Screen name="DeliveryDay" component={DeliveryDayScreen} />
            <Stack.Screen name="HospitalBag" component={HospitalBagScreen} />

            {/* Medical */}
            <Stack.Screen name="MedicalRecord" component={MedicalRecordScreen} />
            <Stack.Screen name="Measurements" component={MeasurementsScreen} />
            <Stack.Screen name="LabResults" component={MeasurementsScreen} />
            <Stack.Screen name="Ultrasound" component={MeasurementsScreen} />
            <Stack.Screen name="ExportPDF" component={MeasurementsScreen} />
            <Stack.Screen name="AddReading" component={AddReadingScreen} />
            <Stack.Screen name="AddLabResult" component={AddLabResultScreen} />
            <Stack.Screen name="AddUltrasound" component={AddUltrasoundScreen} />

            {/* Wellness */}
            <Stack.Screen name="Wellness" component={WellnessScreen} />
            <Stack.Screen name="BabyNames" component={BabyNamesScreen} />
            <Stack.Screen name="Stories" component={StoriesScreen} />
            <Stack.Screen name="Games" component={GamesScreen} />
            <Stack.Screen name="PuzzleGame" component={PuzzleGameScreen} />
            <Stack.Screen name="LuckyBox" component={LuckyBoxScreen} />
            <Stack.Screen name="Nursery" component={NurseryScreen} />
            <Stack.Screen name="BeautyCare" component={BeautyCareScreen} />
            <Stack.Screen name="Relationship" component={RelationshipScreen} />

            {/* Journal */}
            <Stack.Screen name="Journal" component={JournalScreen} />
            <Stack.Screen name="NewEntry" component={NewEntryScreen} />
            <Stack.Screen name="EntryDetail" component={EntryDetailScreen} />
            <Stack.Screen name="JournalPrompts" component={JournalPromptsScreen} />
            <Stack.Screen name="BabyLetters" component={BabyLettersScreen} />
            <Stack.Screen name="VoiceRecorder" component={VoiceRecorderScreen} />

            {/* Baby Care */}
            <Stack.Screen name="BabyCare" component={BabyCareScreen} />
            <Stack.Screen name="Breastfeeding" component={BreastfeedingScreen} />
            <Stack.Screen name="NursingLog" component={NursingLogScreen} />
            <Stack.Screen name="FirstDays" component={FirstDaysScreen} />
            <Stack.Screen name="PostpartumCare" component={PostpartumCareScreen} />
            <Stack.Screen name="Vaccines" component={VisitScheduleScreen} />
            <Stack.Screen name="PostpartumVisits" component={VisitScheduleScreen} />
            <Stack.Screen name="BabyCareLogs" component={BabyCareLogsScreen} />

            {/* Postpartum sub-screens */}
            <Stack.Screen name="PhysicalRecovery" component={PhysicalRecoveryScreen} />
            <Stack.Screen name="EmotionalRecovery" component={EmotionalRecoveryScreen} />
            <Stack.Screen name="PostpartumNutrition" component={PostpartumNutritionScreen} />
            <Stack.Screen name="VisitSchedule" component={VisitScheduleScreen} />
            <Stack.Screen name="Privacy" component={PrivacyPolicyScreen} />
            <Stack.Screen name="Terms" component={TermsOfServiceScreen} />
          </>
        )}
      </Stack.Navigator>
      </NavigationContainer>
    </View>
  );
}

// ── Inline helper screens ────────────────────────────────────────────────────

import { GridScreen } from "../components/GridScreen";
import { colors } from "../constants/theme";

function GridHubProxy({
  navigation,
  title,
  items,
}: {
  navigation: any;
  title: string;
  items: { icon: string; label: string; color: string; id: string }[];
}) {
  return (
    <GridScreen
      title={title}
      onBack={() => navigation.goBack()}
      buttons={items.map((item) => ({
        icon: item.icon,
        label: item.label,
        color: item.color,
        onPress: () =>
          navigation.navigate("Article", { articleId: item.id, title: item.label }),
      }))}
    />
  );
}

const MYTHS = [
  { myth: "الشاي الأخضر آمن تمامًا أثناء الحمل", truth: "الكافيين في الشاي الأخضر يجب تقليله — لا أكثر من 200مغ يوميًا من جميع المصادر" },
  { myth: "يجب على الحامل أن تأكل لاثنين", truth: "الحامل تحتاج فقط 300-500 سعرة إضافية يوميًا — الجودة أهم من الكمية" },
  { myth: "الرياضة خطر على الجنين", truth: "الرياضة الخفيفة آمنة ومفيدة جدًا للأم والجنين وفق إرشادات WHO" },
  { myth: "مظهر البطن يحدد جنس الطفل", truth: "لا أساس علمي لهذا — الطريقة الوحيدة هي الإيكو" },
  { myth: "الحرقة تعني أن الطفل شعره كثيف", truth: "الحرقة تسببها الهرمونات والضغط على المعدة — لا علاقة لها بشعر الجنين" },
  { myth: "رفع اليدين يلف الحبل السري", truth: "الحركة الطبيعية لا تؤثر على وضع الحبل السري" },
  { myth: "القطط خطر مطلق أثناء الحمل", truth: "الخطر هو فضلات القطط (Toxoplasma) — تجنبي تنظيف صندوق الرمال فقط" },
  { myth: "الحمام الساخن جدًا مفيد للاسترخاء", truth: "الحمام الساخن جدًا يرفع حرارة الجسم بشكل قد يضر بالجنين في الثلث الأول" },
  { myth: "الألم أثناء الولادة يضر الجنين", truth: "الولادة الطبيعية لا تضر الجنين — يكيّف جسمه نفسه" },
  { myth: "الزعفران يجعل الطفل أبيض البشرة", truth: "لون البشرة يتحدد وراثيًا فقط — لا تأثير للزعفران" },
];

function MythsScreen({ navigation }: { navigation: any }) {
  const [flipped, setFlipped] = React.useState<Record<number, boolean>>({});
  const toggle = (i: number) => setFlipped((prev) => ({ ...prev, [i]: !prev[i] }));

  const mythsInner = (
    <>
      <Text style={ms.title}>خرافة أم حقيقة؟ 🃏</Text>
      <Text style={ms.sub}>اضغطي على البطاقة لكشف الحقيقة</Text>
      {MYTHS.map((item, i) => (
        <TouchableOpacity key={i} style={[ms.card, flipped[i] && ms.cardFlipped]} onPress={() => toggle(i)} activeOpacity={0.82}>
          {!flipped[i] ? (
            <>
              <Text style={ms.mythLabel}>🤔 خرافة</Text>
              <Text style={ms.mythText}>{item.myth}</Text>
              <Text style={ms.tapHint}>اضغطي لكشف الحقيقة</Text>
            </>
          ) : (
            <>
              <Text style={ms.truthLabel}>✅ الحقيقة</Text>
              <Text style={ms.truthText}>{item.truth}</Text>
              <Text style={ms.sourceLabel}>المصدر: WHO</Text>
            </>
          )}
        </TouchableOpacity>
      ))}
      <View style={{ height: 40 }} />
    </>
  );

  return (
    <View style={ms.container}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={ms.back}>
        <Text style={ms.backTxt}>← رجوع</Text>
      </TouchableOpacity>
      <ScrollWrapper contentContainerStyle={ms.content} showsVerticalScrollIndicator={false}>
        {mythsInner}
      </ScrollWrapper>
    </View>
  );
}

const ms = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, paddingTop: 64,
    ...(require("react-native").Platform.OS === "web" ? { height: "100%" as any } : {}),
  },
  back: { paddingHorizontal: 32, marginBottom: 8 },
  backTxt: { fontSize: 13, color: colors.textSecondary },
  content: { padding: 32 },
  title: { fontSize: 24, fontWeight: "700", color: colors.textPrimary, textAlign: "right", marginBottom: 4 },
  sub: { fontSize: 14, color: colors.textSecondary, textAlign: "right", marginBottom: 24 },
  card: { backgroundColor: colors.white, borderRadius: 20, borderWidth: 0.5, borderColor: colors.cardBorder, padding: 24, marginBottom: 16, minHeight: 120, justifyContent: "center", shadowColor: "#E8889A", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.08, shadowRadius: 12, elevation: 3 },
  cardFlipped: { backgroundColor: "#E8F5E9", borderColor: colors.success },
  mythLabel: { fontSize: 12, color: "#F0A860", fontWeight: "600", textAlign: "right", marginBottom: 8 },
  mythText: { fontSize: 16, color: colors.textPrimary, textAlign: "right", lineHeight: 26 },
  tapHint: { fontSize: 11, color: colors.textLight, textAlign: "left", marginTop: 12 },
  truthLabel: { fontSize: 12, color: colors.success, fontWeight: "600", textAlign: "right", marginBottom: 8 },
  truthText: { fontSize: 16, color: "#2E7D32", textAlign: "right", lineHeight: 26, fontWeight: "500" },
  sourceLabel: { fontSize: 11, color: colors.textLight, textAlign: "left", marginTop: 12 },
});

