import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";
import { format } from "date-fns";
import { ar } from "date-fns/locale";

type NursingLogNavigationProp = StackNavigationProp<RootStackParamList, "NursingLog">;
interface Props { navigation: NursingLogNavigationProp; }

interface Session { time: Date; duration: number }

export default function NursingLogScreen({ navigation }: Props) {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [isActive, setIsActive] = useState(false);
  const [startTime, setStartTime] = useState<Date | null>(null);

  const handleLog = () => {
    if (!isActive) {
      setStartTime(new Date());
      setIsActive(true);
    } else {
      if (startTime) {
        const duration = Math.round((Date.now() - startTime.getTime()) / 60000);
        setSessions((prev) => [{ time: startTime, duration: Math.max(1, duration) }, ...prev]);
      }
      setIsActive(false);
      setStartTime(null);
    }
  };

  const formatTime = (d: Date) => format(d, "h:mm a", { locale: ar });

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
        <Text style={styles.backText}>← رجوع</Text>
      </TouchableOpacity>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>سجل الرضاعة اليومي 📋</Text>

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
          <Text style={styles.countNumber}>{sessions.length}</Text>
          <Text style={styles.countLabel}>رضعات اليوم</Text>
        </View>

        {/* Sessions list */}
        {sessions.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>🤱</Text>
            <Text style={styles.emptyText}>لا توجد جلسات مسجلة اليوم بعد</Text>
          </View>
        ) : (
          sessions.map((s, i) => (
            <View key={i} style={styles.sessionRow}>
              <Text style={styles.sessionDur}>{s.duration} دقيقة</Text>
              <Text style={styles.sessionTime}>{formatTime(s.time)}</Text>
            </View>
          ))
        )}

        <View style={styles.reminderRow}>
          <Text style={styles.reminderText}>💡 خبيرات الرضاعة يوصين بـ 8-12 رضعة يوميًا للمولود الجديد</Text>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background, paddingTop: theme.spacing["3xl"] },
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
});
