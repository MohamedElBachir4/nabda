import React from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator } from "react-native";
import { NavigationContainer, createNavigationContainerRef } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { useAuth } from "../hooks/useAuth";
import { useProfile } from "../hooks/useProfile";
import { AppShell, NavKey } from "../components/AppShell";
import { ReminderBootstrap } from "../components/ReminderBootstrap";
import { PageTemplate } from "../components/PageTemplate";

const navigationRef = createNavigationContainerRef<any>();

// ── Auth ──────────────────────────────────────────────────────────────────
import SignInScreen from "../screens/auth/SignInScreen";
import SignUpScreen from "../screens/auth/SignUpScreen";

// ── Onboarding ──────────────────────────────────────────────────────────────
import WelcomeScreen from "../screens/onboarding/WelcomeScreen";
import FirstVisitScreen from "../screens/onboarding/FirstVisitScreen";
import OnboardingScreen from "../screens/onboarding/OnboardingScreen";
import NameScreen from "../screens/onboarding/NameScreen";
import LMPDateScreen from "../screens/onboarding/LMPDateScreen";
import PregnancyHistoryScreen from "../screens/onboarding/PregnancyHistoryScreen";
import HealthInfoScreen from "../screens/onboarding/HealthInfoScreen";
import PrivacyPolicyScreen from "../screens/legal/PrivacyPolicyScreen";
import TermsOfServiceScreen from "../screens/legal/TermsOfServiceScreen";

// ── Core / Dashboard ────────────────────────────────────────────────────────
import DashboardScreen from "../screens/dashboard/DashboardScreen";
import AccountScreen from "../screens/account/AccountScreen";

// ── Tracking ────────────────────────────────────────────────────────────────
import TrackingScreen from "../screens/tracking/TrackingScreen";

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
import PostBirthScreen from "../screens/birthprep/PostBirthScreen";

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
import GamesScreen from "../screens/wellness/GamesScreen";
import PuzzleGameScreen from "../screens/wellness/PuzzleGameScreen";
import LuckyBoxScreen from "../screens/wellness/LuckyBoxScreen";
import NurseryScreen from "../screens/wellness/NurseryScreen";
import BeautyCareScreen from "../screens/wellness/BeautyCareScreen";
// Wellness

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
import AIChatScreen from "../screens/ai/AIChatScreen";
import SymptomCheckerScreen from "../screens/ai/SymptomCheckerScreen";

// ── Postpartum ──────────────────────────────────────────────────────────────
import PostpartumScreen from "../screens/postpartum/PostpartumScreen";
import PhysicalRecoveryScreen from "../screens/postpartum/PhysicalRecoveryScreen";
import EmotionalRecoveryScreen from "../screens/postpartum/EmotionalRecoveryScreen";
import PostpartumNutritionScreen from "../screens/postpartum/PostpartumNutritionScreen";
import VisitScheduleScreen from "../screens/postpartum/VisitScheduleScreen";

export type RootStackParamList = {
  // Auth
  SignIn: undefined;
  SignUp: undefined;
  FirstVisit: undefined;
  // Onboarding (kept for legacy)
  Welcome: undefined;
  Onboarding: undefined;
  Name: undefined;
  LMPDate: undefined;
  PregnancyHistory: undefined;
  HealthInfo: undefined;
  // Dashboard
  Dashboard: undefined;
  Account: undefined;
  // Tracking
  Tracking: undefined;
  // Library
  Library: undefined;
  Article: { articleId: string; title?: string };
  SmartSearch: undefined;
  Nutrition: undefined;
  HealthMind: undefined;
  CommonIssues: undefined;
  Myths: undefined;
  FamilySupport: undefined;
  Religious: undefined;
  Relationship: undefined;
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
  PostBirth: undefined;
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
  AIChat: undefined;
  SymptomChecker: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();

// Stub screens for routes that navigate to existing screens under a different name
function MeasurementsScreen(props: any) {
  return <MedicalRecordsScreen {...props} />;
}

// Named hub screens (extracted to avoid inline component warning)
// Named hub screens (extracted to avoid inline component warning)
function NutritionScreen(p: any) {
  return <GridHubProxy {...p} title="التغذية 🥗" items={[
    { icon: "🥗", label: "دليل المسموح والممنوع", color: "#A8C5A0", id: "nut-1" },
    { icon: "🧠", label: "أطعمة ذكاء الجنين", color: "#E11D48", id: "nut-4" },
    { icon: "🤢", label: "نصائح الغثيان", color: "#F5C9A0", id: "nut-2" },
    { icon: "💧", label: "دليل شرب الماء", color: "#90CAF9", id: "nut-5" },
    { icon: "🥩", label: "وجبات غنية بالحديد", color: "#CE93D8", id: "nut-3" },
    { icon: "🍓", label: "بدائل الحلويات", color: "#80CBC4", id: "nut-6" },
  ]} />;
}
function HealthMindScreen(p: any) {
  return <GridHubProxy {...p} title="الصحة والنفس 🧠" items={[
    { icon: "🧘‍♀️", label: "تخفيف القلق والتوتر", color: "#CE93D8", id: "health-1", image: require("../../assets/sections/health-anxiety.jpg") },
    { icon: "🌬️", label: "تمارين التنفس", color: "#80CBC4", id: "health-2", image: require("../../assets/sections/health-breathing.jpg") },
    { icon: "🏃‍♀️", label: "رياضة الثلث الثالث", color: "#A8C5A0", id: "health-6", image: require("../../assets/sections/health-exercise.jpg") },
    { icon: "😴", label: "وضعيات النوم", color: "#C9B8E8", id: "health-3", image: require("../../assets/sections/health-sleep.jpg") },
    { icon: "✨", label: "تمارين الكيجل", color: "#F0D080", id: "health-4", image: require("../../assets/sections/health-kegel.jpg") },
    { icon: "💖", label: "الثقة بالنفس", color: "#90CAF9", id: "health-5", image: require("../../assets/sections/health-confidence.jpg") },
  ]} />;
}
function CommonIssuesScreen(p: any) {
  return <GridHubProxy {...p} title="مشاكل شائعة 💊" items={[
    { icon: "🥱", label: "التعب والإرهاق", color: "#A8C5A0", id: "common-1" },
    { icon: "🔙", label: "آلام الظهر", color: "#C9B8E8", id: "common-2" },
    { icon: "🔥", label: "حرقة المعدة", color: "#F5C9A0", id: "common-3" },
    { icon: "🦶", label: "تورم القدمين", color: "#E11D48", id: "common-4" },
    { icon: "🦷", label: "نزيف اللثة", color: "#90CAF9", id: "common-5" },
    { icon: "⚡", label: "تشنجات الساق", color: "#80CBC4", id: "common-6" },
  ]} />;
}
function FamilySupportScreen(p: any) {
  return <GridHubProxy {...p} title="الأسرة والدعم 👨‍👩‍👧" items={[
    { icon: "👨", label: "دور الزوج", color: "#90CAF9", id: "fam-1" },
    { icon: "👧", label: "تحضير الأشقاء", color: "#CE93D8", id: "fam-2" },
    { icon: "📝", label: "اختيار الاسم", color: "#A8C5A0", id: "fam-3" },
    { icon: "👵", label: "دعم الجدات", color: "#E11D48", id: "fam-4" },
  ]} />;
}
function ReligiousScreen(p: any) {
  return <GridHubProxy {...p} title="المحتوى الديني 🤲" items={[
    { icon: "📖", label: "سورة مريم", color: "#CE93D8", id: "rel-1" },
    { icon: "🌅", label: "أذكار وأدعية وحفظ", color: "#80CBC4", id: "rel-2" },
    { icon: "🤲", label: "أدعية من السنة", color: "#F0D080", id: "rel-3" },
    { icon: "✨", label: "تأملات قرآنية", color: "#90CAF9", id: "rel-4" },
  ]} />;
}
function RelationshipScreen(p: any) {
  return <GridHubProxy {...p} title="نصائح العلاقة 💑" items={[
    { icon: "💑", label: "وقت مستقطع للزوجين", color: "#90CAF9", id: "rel-tip-1" },
    { icon: "🏥", label: "المشاركة في المواعيد", color: "#CE93D8", id: "rel-tip-2" },
    { icon: "🙏", label: "التعبير عن الامتنان", color: "#A8C5A0", id: "rel-tip-3" },
    { icon: "💆‍♀️", label: "التدليك المتبادل", color: "#F5C9A0", id: "rel-tip-4" },
    { icon: "🏠", label: "التخطيط معاً", id: "rel-tip-5", color: "#E11D48" },
  ]} />;
}


export default function RootNavigator() {
  const { user, loading, signOut } = useAuth();
  const { profile, loading: profileLoading } = useProfile(user ?? null);
  const [currentRoute, setCurrentRoute] = React.useState<string | undefined>();
  const [firstVisitDone, setFirstVisitDone] = React.useState<boolean | null>(null);

  React.useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const { loadData, STORAGE_KEYS } = await import("../utils/storage");
        const done = await loadData<boolean>(STORAGE_KEYS.FIRST_VISIT_DONE);
        if (alive) setFirstVisitDone(Boolean(done));
      } catch {
        if (alive) setFirstVisitDone(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  const syncRoute = React.useCallback(() => {
    if (navigationRef.isReady()) {
      setCurrentRoute(navigationRef.getCurrentRoute()?.name);
    }
  }, []);

  const goTo = React.useCallback((key: NavKey) => {
    if (!navigationRef.isReady()) return;
    // Top-level destinations behave like tabs: reset the stack to that screen.
    navigationRef.reset({ index: 0, routes: [{ name: key }] });
  }, []);

  if (loading || firstVisitDone === null || (profileLoading && !!user && !profile)) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: theme.colors.background }}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  const isLoggedIn = !!user;
  const isOnboarded = profile?.onboarding_completed;

  return (
    <AppShell
      enabled={isLoggedIn && !!isOnboarded}
      currentRoute={currentRoute}
      userName={profile?.name}
      onNavigate={goTo}
      onSignOut={signOut}
    >
    <View style={{ flex: 1, minHeight: 0 }}>
      {isLoggedIn && isOnboarded ? <ReminderBootstrap /> : null}
      <NavigationContainer
        ref={navigationRef}
        onReady={syncRoute}
        onStateChange={syncRoute}
      >
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          cardStyle: { backgroundColor: theme.colors.background },
          cardOverlayEnabled: false,
          cardShadowEnabled: false,
        }}
      >
        {!isLoggedIn ? (
          <>
            {!firstVisitDone ? (
              <Stack.Screen name="FirstVisit" component={FirstVisitScreen} />
            ) : null}
            <Stack.Screen name="SignIn" component={SignInScreen} />
            <Stack.Screen name="SignUp" component={SignUpScreen} />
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
            <Stack.Screen name="Account" component={AccountScreen} />

            {/* Onboarding screens for editing LMP */}
            <Stack.Screen name="LMPDate" component={LMPDateScreen} />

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
              <Stack.Screen name="Religious" component={ReligiousScreen} />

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
            <Stack.Screen name="PostBirth" component={PostBirthScreen} />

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
            <Stack.Screen name="AIChat" component={AIChatScreen} />
            <Stack.Screen name="SymptomChecker" component={SymptomCheckerScreen} />

            {/* Postpartum sub-screens */}
            <Stack.Screen name="Postpartum" component={PostpartumScreen} />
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
    </AppShell>
  );
}

// ── Inline helper screens ────────────────────────────────────────────────────

import { GridScreen } from "../components/GridScreen";
import { colors, theme } from "../constants/theme";

function GridHubProxy({
  navigation,
  title,
  items,
}: {
  navigation: any;
  title: string;
  items: { icon: string; label: string; color: string; id: string; image?: any }[];
}) {
  return (
    <GridScreen
      title={title}
      onBack={() => navigation.goBack()}
      buttons={items.map((item) => ({
        icon: item.icon,
        image: item.image,
        label: item.label,
        color: item.color,
        onPress: () =>
          navigation.navigate("Article", { articleId: item.id, title: item.label }),
      }))}
    />
  );
}

const MYTHS = [
  { myth: "حجم أو شكل البطن يحدد جنس الجنين", truth: "لا علاقة لشكل البطن بالجنس؛ الأمر يعتمد على بنية الأم ووضعية الجنين وقوة عضلاتها." },
  { myth: "يجب على الحامل أن تأكل لشخصين", truth: "تحتاجين فقط لـ 300-500 سعرة إضافية يومياً في الثلثين الأخيرين. الجودة أهم من الكمية." },
  { myth: "صبغة الشعر والمكياج خطر مطلق", truth: "معظم الصبغات والمكياج آمنة، لكن يفضل تجنب الأمونيا والريتينول والانتظار للثلث الثاني." },
  { myth: "الحرقة (حموضة المعدة) تعني أن الطفل كثيف الشعر", truth: "الحرقة ناتجة عن ضغط الرحم على المعدة وتغير الهرمونات، ولا علاقة لها بشعر الجنين." },
  { myth: "الرياضة قد تسبب الإجهاض", truth: "الرياضة المعتدلة كالمشي واليوغا تحسن الصحة وتسهل الولادة. استشيري طبيبتك دائماً." },
  { myth: "رفع اليدين للأعلى يلف الحبل السري حول الجنين", truth: "الحبل السري يتحرك استجابة لحركة الجنين نفسه ولا يتأثر بحركات يد الأم العلوية." },
  { myth: "القطط تسبب العقم أو تسقط الجنين فوراً", truth: "الخطر هو طفيل التوكسوبلازما في فضلات القطط. تجنبي تنظيف الصندوق وستكونين بخير." },
  { myth: "الحمام الساخن جداً مفيد لراحة الحامل", truth: "الحرارة العالية جداً ترفع درجة حرارة الجنين وقد تكون خطرة في الثلث الأول." },
  { myth: "شرب الحليب البارد يجعل بشرة الطفل بيضاء", truth: "لون البشرة وراثي 100%. الحليب مفيد للكالسيوم وليس لتغيير الجينات!" },
  { myth: "التمر يسبب الإجهاض في الثلث الأول", truth: "التمر غذاء ممتاز للحامل، ولا يسبب الطلق إلا بكميات هائلة جداً في نهاية الحمل." },
];

function MythsScreen({ navigation }: { navigation: any }) {
  const [flipped, setFlipped] = React.useState<Record<number, boolean>>({});
  const toggle = (i: number) => setFlipped((prev) => ({ ...prev, [i]: !prev[i] }));

  return (
    <PageTemplate
      title="خرافة أم حقيقة؟"
      subtitle="اضغطي على البطاقة لكشف الحقيقة"
      onBack={() => navigation.goBack()}
    >
      {MYTHS.map((item, i) => (
        <TouchableOpacity key={i} style={[ms.card, flipped[i] && ms.cardFlipped]} onPress={() => toggle(i)} activeOpacity={0.82}>
          {!flipped[i] ? (
            <>
              <Text style={ms.mythLabel}>خرافة</Text>
              <Text style={ms.mythText}>{item.myth}</Text>
              <Text style={ms.tapHint}>اضغطي لكشف الحقيقة</Text>
            </>
          ) : (
            <>
              <Text style={ms.truthLabel}>الحقيقة</Text>
              <Text style={ms.truthText}>{item.truth}</Text>
              <Text style={ms.sourceLabel}>المصدر: WHO</Text>
            </>
          )}
        </TouchableOpacity>
      ))}
    </PageTemplate>
  );
}

const ms = StyleSheet.create({
  card: { backgroundColor: colors.white, borderRadius: 20, borderWidth: 0.5, borderColor: colors.cardBorder, padding: 24, marginBottom: 16, minHeight: 120, justifyContent: "center", shadowColor: "#E11D48", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.08, shadowRadius: 12, elevation: 3 },
  cardFlipped: { backgroundColor: "#E8F5E9", borderColor: colors.success },
  mythLabel: { fontSize: 12, color: "#F0A860", fontWeight: "600", textAlign: "right", marginBottom: 8 },
  mythText: { fontSize: 16, color: colors.textPrimary, textAlign: "right", lineHeight: 26 },
  tapHint: { fontSize: 11, color: colors.textLight, textAlign: "left", marginTop: 12 },
  truthLabel: { fontSize: 12, color: colors.success, fontWeight: "600", textAlign: "right", marginBottom: 8 },
  truthText: { fontSize: 16, color: "#2E7D32", textAlign: "right", lineHeight: 26, fontWeight: "500" },
  sourceLabel: { fontSize: 11, color: colors.textLight, textAlign: "left", marginTop: 12 },
});

