import React, { useState } from "react";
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
import { vaccinationSchedule } from "../../data/postpartumData";

type VisitScheduleNavigationProp = StackNavigationProp<RootStackParamList, "VisitSchedule">;
interface Props { navigation: VisitScheduleNavigationProp; }

type TabType = "mother" | "baby" | "vaccines";

const motherVisits = [
  { timing: "بعد 24-48 ساعة", emoji: "🏥", desc: "فحص الجرح أو التقاطب — التأكد من استقرارك" },
  { timing: "بعد 7-10 أيام", emoji: "🩺", desc: "فحص التعافي — النزيف، الجرح، الضغط والسكر" },
  { timing: "بعد 4-6 أسابيع", emoji: "👩‍⚕️", desc: "الفحص الشامل — موعد التعافي التام ومناقشة تنظيم الأسرة" },
];

const babyVisits = [
  { timing: "قبل مغادرة المستشفى", emoji: "👶", desc: "فحص السمع، اليرقان، وزن مبدئي" },
  { timing: "بعد 3-5 أيام", emoji: "📊", desc: "وزن الطفل — التأكد من تقدم الرضاعة" },
  { timing: "الشهر الأول", emoji: "❤️", desc: "الفحص العام والمتابعة" },
  { timing: "الشهر 2-4-6", emoji: "💉", desc: "اللقاحات الأساسية" },
];

export default function VisitScheduleScreen({ navigation }: Props) {
  const [activeTab, setActiveTab] = useState<TabType>("mother");

  const tabs: { key: TabType; label: string }[] = [
    { key: "mother", label: "زيارات الأم" },
    { key: "baby", label: "زيارات الطفل" },
    { key: "vaccines", label: "اللقاحات" },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <View style={{flexDirection:"row-reverse",alignItems:"center",backgroundColor:"#ffffff",paddingHorizontal:16,paddingVertical:10,borderRadius:24,shadowColor:"#E8889A",shadowOffset:{width:0,height:4},shadowOpacity:0.12,shadowRadius:12,elevation:4,alignSelf:"flex-start"}}><Text style={{fontSize:18,color:"#E8889A",marginLeft:8}}>❯</Text><Text style={{fontSize:15,fontWeight:"700",color:"#4B5563"}}>رجوع</Text></View>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>جدول الزيارات الطبية 📅</Text>
        <Text style={styles.headerSubtitle}>لا تفوّتي أي موعد — صحتك وصحة طفلك أولًا</Text>
        <View style={styles.tabRow}>
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab.key}
              style={[styles.tab, activeTab === tab.key && styles.tabActive]}
              onPress={() => setActiveTab(tab.key)}
            >
              <Text style={[styles.tabText, activeTab === tab.key && styles.tabTextActive]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <ScrollWrapper style={styles.content} showsVerticalScrollIndicator={false}>
        {activeTab === "mother" && (
          <>
            <View style={styles.infoCard}>
              <Text style={styles.infoText}>
                🌸 صحتك تأتي أولًا — لا تؤجلي زياراتك بسبب انشغالك بالطفل
              </Text>
            </View>
            {motherVisits.map((visit, i) => (
              <View key={i} style={styles.visitCard}>
                <View style={styles.visitLeft}>
                  <Text style={styles.visitEmoji}>{visit.emoji}</Text>
                </View>
                <View style={styles.visitRight}>
                  <Text style={styles.visitTiming}>{visit.timing}</Text>
                  <Text style={styles.visitDesc}>{visit.desc}</Text>
                </View>
              </View>
            ))}
          </>
        )}

        {activeTab === "baby" && (
          <>
            <View style={styles.infoCard}>
              <Text style={styles.infoText}>
                👶 المتابعة المنتظمة تُطمئنك وتضمن نمو طفلك الصحي
              </Text>
            </View>
            {babyVisits.map((visit, i) => (
              <View key={i} style={styles.visitCard}>
                <View style={styles.visitLeft}>
                  <Text style={styles.visitEmoji}>{visit.emoji}</Text>
                </View>
                <View style={styles.visitRight}>
                  <Text style={styles.visitTiming}>{visit.timing}</Text>
                  <Text style={styles.visitDesc}>{visit.desc}</Text>
                </View>
              </View>
            ))}
          </>
        )}

        {activeTab === "vaccines" && (
          <>
            <View style={styles.infoCard}>
              <Text style={styles.infoText}>
                💉 اللقاحات تحمي طفلك من أمراض خطيرة — لا تؤخّريها
              </Text>
            </View>
            {vaccinationSchedule.map((vaccine) => (
              <View key={vaccine.id} style={styles.vaccineCard}>
                <View style={styles.vaccineAge}>
                  <Text style={styles.vaccineAgeText}>
                    {vaccine.ageMonths === 0 ? "عند الولادة" : `${vaccine.ageMonths} أشهر`}
                  </Text>
                </View>
                <View style={styles.vaccineInfo}>
                  <Text style={styles.vaccineName}>{vaccine.name}</Text>
                  <Text style={styles.vaccineDesc}>{vaccine.description}</Text>
                </View>
              </View>
            ))}
            <View style={styles.noteCard}>
              <Text style={styles.noteText}>
                📋 يختلف برنامج اللقاحات قليلًا من دولة لأخرى. تأكدي من الجدول الوطني لبلدك.
              </Text>
            </View>
          </>
        )}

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
    paddingBottom: 0,
    borderBottomLeftRadius: theme.borderRadius["2xl"],
    borderBottomRightRadius: theme.borderRadius["2xl"],
    ...theme.shadows.md,
    alignItems: "center",
  },
  backButton: { alignSelf: "flex-start", paddingBottom: theme.spacing.sm },
  backText: { color: theme.colors.textSecondary, fontSize: theme.fontSize.base },
  headerTitle: { fontSize: theme.fontSize["2xl"], fontWeight: theme.fontWeight.bold, color: theme.colors.textPrimary, marginBottom: theme.spacing.xs },
  headerSubtitle: { fontSize: theme.fontSize.sm, color: theme.colors.textSecondary, textAlign: "center", marginBottom: theme.spacing.md },
  tabRow: { flexDirection: "row", gap: 2, width: "100%" },
  tab: { flex: 1, paddingVertical: theme.spacing.sm, alignItems: "center", borderBottomWidth: 3, borderBottomColor: "transparent" },
  tabActive: { borderBottomColor: theme.colors.primary },
  tabText: { fontSize: theme.fontSize.sm, color: theme.colors.textSecondary, fontWeight: theme.fontWeight.medium },
  tabTextActive: { color: theme.colors.primary, fontWeight: theme.fontWeight.bold },
  content: { flex: 1, padding: theme.spacing.xl },
  infoCard: {
    backgroundColor: theme.colors.primaryLight,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.lg,
  },
  infoText: { fontSize: theme.fontSize.sm, color: theme.colors.primaryDark, textAlign: "right", lineHeight: 22, fontWeight: theme.fontWeight.medium },
  visitCard: {
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
    flexDirection: "row",
    alignItems: "center",
    ...theme.shadows.sm,
  },
  visitLeft: {
    width: 52, height: 52, borderRadius: 26,
    backgroundColor: theme.colors.primaryLight,
    justifyContent: "center", alignItems: "center",
    marginLeft: theme.spacing.md,
  },
  visitEmoji: { fontSize: 24 },
  visitRight: { flex: 1, alignItems: "flex-end" },
  visitTiming: { fontSize: theme.fontSize.base, fontWeight: theme.fontWeight.bold, color: theme.colors.primary, marginBottom: 4 },
  visitDesc: { fontSize: theme.fontSize.sm, color: theme.colors.textSecondary, textAlign: "right", lineHeight: 20 },
  vaccineCard: {
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    flexDirection: "row",
    alignItems: "center",
    ...theme.shadows.sm,
  },
  vaccineAge: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.borderRadius.md,
    paddingVertical: 6,
    paddingHorizontal: theme.spacing.sm,
    marginLeft: theme.spacing.md,
    minWidth: 72,
    alignItems: "center",
  },
  vaccineAgeText: { color: theme.colors.white, fontSize: theme.fontSize.xs, fontWeight: theme.fontWeight.bold, textAlign: "center" },
  vaccineInfo: { flex: 1, alignItems: "flex-end" },
  vaccineName: { fontSize: theme.fontSize.sm, fontWeight: theme.fontWeight.semiBold, color: theme.colors.textPrimary, textAlign: "right", marginBottom: 3 },
  vaccineDesc: { fontSize: theme.fontSize.xs, color: theme.colors.textSecondary, textAlign: "right" },
  noteCard: {
    backgroundColor: theme.colors.gray100,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.md,
    marginTop: theme.spacing.md,
  },
  noteText: { fontSize: theme.fontSize.sm, color: theme.colors.textSecondary, textAlign: "right", lineHeight: 22 },
});
