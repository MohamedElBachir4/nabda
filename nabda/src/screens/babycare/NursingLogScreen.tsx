import React, { useState } from "react";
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
import { format } from "date-fns";
import { ar } from "date-fns/locale";

import { useNursingLog, NursingSession } from "../../hooks/useNursingLog";

type NursingLogNavigationProp = StackNavigationProp<RootStackParamList, "NursingLog">;
interface Props { navigation: NursingLogNavigationProp; }

export default function NursingLogScreen({ navigation }: Props) {
  const { logs, loading, addLog, deleteLog } = useNursingLog();
  const [isActive, setIsActive] = useState(false);
  const [startTime, setStartTime] = useState<Date | null>(null);
  const [selectedSide, setSelectedSide] = useState<"left" | "right" | "both">("both");

  const handleLog = async () => {
    if (!isActive) {
      setStartTime(new Date());
      setIsActive(true);
    } else {
      if (startTime) {
        const now = new Date();
        const duration = Math.round((now.getTime() - startTime.getTime()) / 60000);
        await addLog(startTime, Math.max(1, duration), selectedSide);
      }
      setIsActive(false);
      setStartTime(null);
    }
  };

  const formatTime = (isoString: string) => {
    const d = new Date(isoString);
    return format(d, "h:mm a", { locale: ar });
  };

  const todayLogs = logs.filter(log => {
    const logDate = new Date(log.started_at);
    const today = new Date();
    return logDate.toDateString() === today.toDateString();
  });

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
        <View style={{flexDirection:"row-reverse",alignItems:"center",backgroundColor:"#ffffff",paddingHorizontal:16,paddingVertical:10,borderRadius:24,shadowColor:"#E8889A",shadowOffset:{width:0,height:4},shadowOpacity:0.12,shadowRadius:12,elevation:4,alignSelf:"flex-start"}}><Text style={{fontSize:18,color:"#E8889A",marginLeft:8}}>❯</Text><Text style={{fontSize:15,fontWeight:"700",color:"#4B5563"}}>رجوع</Text></View>
      </TouchableOpacity>

      <ScrollWrapper style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>سجل الرضاعة 🍼</Text>

        {/* Side Selector */}
        <View style={styles.sideSelector}>
          {(["left", "right", "both"] as const).map((side) => (
            <TouchableOpacity
              key={side}
              style={[
                styles.sideButton,
                selectedSide === side && styles.sideButtonActive,
              ]}
              onPress={() => setSelectedSide(side)}
            >
              <Text style={[
                styles.sideButtonText,
                selectedSide === side && styles.sideButtonTextActive
              ]}>
                {side === "left" ? "يسار" : side === "right" ? "يمين" : "كلاهما"}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Big log button */}
        <TouchableOpacity style={[styles.logButton, isActive && styles.logButtonActive]} onPress={handleLog} activeOpacity={0.82}>
          <Text style={styles.logIcon}>{isActive ? "⏹️" : "🍼"}</Text>
          <Text style={styles.logButtonText}>
            {isActive ? "انتهت الرضعة — اضغطي للحفظ" : "سجّلي رضعة الآن"}
          </Text>
          {isActive && <Text style={styles.logTimerText}>يُحسب الوقت...</Text>}
        </TouchableOpacity>

        {/* Today count */}
        <View style={styles.countCard}>
          <Text style={styles.countNumber}>{todayLogs.length}</Text>
          <Text style={styles.countLabel}>رضعات اليوم</Text>
        </View>

        {/* Sessions list */}
        {loading ? (
          <Text style={styles.loadingText}>جاري التحميل...</Text>
        ) : logs.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>🤱</Text>
            <Text style={styles.emptyText}>لا توجد جلسات مسجلة بعد</Text>
          </View>
        ) : (
          logs.map((s) => (
            <View key={s.id} style={styles.sessionRow}>
              <TouchableOpacity onPress={() => deleteLog(s.id)}>
                <Text style={{ color: theme.colors.rose, fontSize: 12 }}>حذف</Text>
              </TouchableOpacity>
              <View style={{ alignItems: "flex-end" }}>
                <Text style={styles.sessionDur}>{s.duration_minutes} دقيقة ({s.side === "left" ? "يسار" : s.side === "right" ? "يمين" : "كلاهما"})</Text>
                <Text style={styles.sessionTime}>{formatTime(s.started_at)}</Text>
              </View>
            </View>
          ))
        )}

        <View style={styles.reminderRow}>
          <Text style={styles.reminderText}>💡 خبيرات الرضاعة يوصين بـ 8-12 رضعة يوميًا للمولود الجديد</Text>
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
    paddingTop: theme.spacing["3xl"],
    ...(Platform.OS === "web" ? { height: "100%" as any } : {}),
  },
  backButton: { paddingHorizontal: theme.spacing.xl, marginBottom: theme.spacing.sm },
  backText: { fontSize: 13, color: theme.colors.textSecondary, fontWeight: theme.fontWeight.medium },
  scroll: { flex: 1 },
  content: { padding: theme.spacing.xl },
  title: { fontSize: theme.fontSize["2xl"], fontWeight: theme.fontWeight.bold, color: theme.colors.textPrimary, textAlign: "right", marginBottom: theme.spacing.xl },
  logButton: {
    backgroundColor: theme.colors.rose,
    borderRadius: 20,
    padding: theme.spacing.xl,
    alignItems: "center",
    marginBottom: theme.spacing.lg,
    shadowColor: theme.colors.rose,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  logButtonActive: { backgroundColor: theme.colors.secondary },
  logIcon: { fontSize: 48, marginBottom: theme.spacing.sm },
  logButtonText: { fontSize: theme.fontSize.lg, fontWeight: theme.fontWeight.bold, color: theme.colors.white, textAlign: "center" },
  logTimerText: { fontSize: theme.fontSize.sm, color: "rgba(255,255,255,0.8)", marginTop: 4 },
  countCard: {
    backgroundColor: theme.colors.white,
    borderRadius: 16,
    borderWidth: 0.5,
    borderColor: theme.colors.cardBorder,
    padding: theme.spacing.lg,
    alignItems: "center",
    marginBottom: theme.spacing.lg,
  },
  countNumber: { fontSize: 48, fontWeight: theme.fontWeight.bold, color: theme.colors.primary },
  countLabel: { fontSize: theme.fontSize.sm, color: theme.colors.textSecondary },
  emptyState: { alignItems: "center", paddingVertical: theme.spacing.xl },
  emptyEmoji: { fontSize: 48, marginBottom: theme.spacing.md },
  emptyText: { fontSize: theme.fontSize.base, color: theme.colors.textSecondary, textAlign: "center" },
  sessionRow: {
    backgroundColor: theme.colors.white,
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: theme.colors.cardBorder,
    padding: theme.spacing.md,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: theme.spacing.sm,
  },
  sessionTime: { fontSize: theme.fontSize.sm, color: theme.colors.textSecondary },
  sessionDur: { fontSize: theme.fontSize.base, fontWeight: theme.fontWeight.semiBold, color: theme.colors.primary },
  reminderRow: {
    backgroundColor: theme.colors.primaryLight,
    borderRadius: 12,
    padding: theme.spacing.md,
    marginTop: theme.spacing.md,
  },
  reminderText: { fontSize: theme.fontSize.sm, color: theme.colors.primaryDark, textAlign: "right", lineHeight: 22 },
  sideSelector: { flexDirection: "row", justifyContent: "space-between", marginBottom: theme.spacing.lg },
  sideButton: { flex: 1, backgroundColor: theme.colors.white, padding: theme.spacing.md, borderRadius: 12, borderWidth: 1, borderColor: theme.colors.cardBorder, marginHorizontal: 4, alignItems: "center" },
  sideButtonActive: { backgroundColor: theme.colors.rose, borderColor: theme.colors.rose },
  sideButtonText: { fontSize: 13, color: theme.colors.textPrimary, fontWeight: theme.fontWeight.semiBold },
  sideButtonTextActive: { color: theme.colors.white },
  loadingText: { textAlign: "center", color: theme.colors.textSecondary, marginVertical: 20 },
});
