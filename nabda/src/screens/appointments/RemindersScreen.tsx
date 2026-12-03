import React, { useEffect, useMemo, useState, useCallback } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Switch } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { PageTemplate } from "../../components/PageTemplate";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";
import { useAuth } from "../../hooks/useAuth";
import { useAppointments } from "../../hooks/useAppointments";
import { notify } from "../../ui";
import {
  ReminderPrefs,
  getReminderPrefs,
  saveReminderPrefs,
  syncDailyHealthReminders,
  ensureNotificationPermission,
  listScheduledReminders,
  resyncAppointmentReminders,
  ScheduledReminderInfo,
  DAILY_REMINDER_JOBS,
} from "../../utils/notifications";
import { format } from "date-fns";
import { ar } from "date-fns/locale";

type P = { navigation: StackNavigationProp<RootStackParamList, "Reminders"> };

export default function RemindersScreen({ navigation }: P) {
  const { user } = useAuth();
  const { appointments, refetch } = useAppointments(user);
  const [prefs, setPrefs] = useState<ReminderPrefs>({
    water: true,
    vitamin: false,
    bp: false,
    glucose: false,
  });
  const [waterGlasses, setWaterGlasses] = useState(4);
  const [permissionReady, setPermissionReady] = useState(false);
  const [scheduled, setScheduled] = useState<ScheduledReminderInfo[]>([]);
  const [syncing, setSyncing] = useState(false);

  const GOAL = 8;

  const refreshScheduled = useCallback(async () => {
    const list = await listScheduledReminders();
    setScheduled(list);
  }, []);

  const syncAll = useCallback(async () => {
    setSyncing(true);
    try {
      const ok = await ensureNotificationPermission();
      setPermissionReady(ok);
      if (!ok) return 0;

      const prefsNow = await getReminderPrefs();
      const dailyCount = await syncDailyHealthReminders(prefsNow, { silent: true });
      const list = await refetch();
      const apptCount = await resyncAppointmentReminders(list);
      await refreshScheduled();
      return dailyCount + apptCount;
    } finally {
      setSyncing(false);
    }
  }, [refetch, refreshScheduled]);

  useFocusEffect(
    useCallback(() => {
      (async () => {
        const saved = await getReminderPrefs();
        setPrefs(saved);
        const ok = await ensureNotificationPermission();
        setPermissionReady(ok);
        if (ok) {
          await syncAll();
        } else {
          await refreshScheduled();
        }
      })().catch(() => undefined);
    }, [syncAll, refreshScheduled]),
  );

  useEffect(() => {
    (async () => {
      const saved = await getReminderPrefs();
      setPrefs(saved);
    })();
  }, []);

  const upcoming = useMemo(
    () =>
      appointments
        .filter((a) => !a.completed && new Date(a.date).getTime() >= Date.now() - 60_000)
        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
        .slice(0, 6),
    [appointments],
  );

  const updatePref = async (key: keyof ReminderPrefs, value: boolean) => {
    const next = { ...prefs, [key]: value };
    setPrefs(next);
    await saveReminderPrefs(next);
    const ok = await ensureNotificationPermission();
    setPermissionReady(ok);
    if (!ok) {
      notify("تنبيه", "فعّلي إذن الإشعارات أولًا ليتم جدولة التذكير في وقته");
      return;
    }
    const count = await syncDailyHealthReminders(next, { silent: true });
    await refreshScheduled();
    const job = DAILY_REMINDER_JOBS.find((j) => j.key === key);
    notify(
      value ? "تم جدولة التذكير" : "تم إيقاف التذكير",
      value
        ? `${job?.label || "التذكير"} — سيصلكِ إشعار في الوقت المحدد`
        : `تم إلغاء ${job?.title || "التذكير"}`,
    );
    if (value && count === 0) {
      notify("تنبيه", "تعذر الجدولة. تحققي من إذن الإشعارات");
    }
  };

  const items: {
    key: keyof ReminderPrefs;
    label: string;
    sub: string;
    icon: string;
    color: string;
  }[] = [
    {
      key: "vitamin",
      label: "الفيتامين اليومي",
      sub: "كل يوم الساعة 8:00 صباحًا",
      icon: "💊",
      color: theme.colors.mint,
    },
    {
      key: "bp",
      label: "قياس الضغط",
      sub: "كل يوم الساعة 9:00 صباحًا",
      icon: "🩺",
      color: theme.colors.lavender,
    },
    {
      key: "glucose",
      label: "قياس السكر",
      sub: "كل يوم الساعة 7:00 صباحًا",
      icon: "🍬",
      color: theme.colors.peach,
    },
  ];

  const appointmentReminders = scheduled.filter((s) => s.kind === "appointment");
  const dailyReminders = scheduled.filter((s) => s.kind === "daily");

  return (
    <PageTemplate
      title="التذكيرات والإشعارات"
      subtitle={
        permissionReady
          ? "التنبيهات مجدولة حسب مواعيدكِ وإعداداتكِ"
          : "فعّلي الإشعارات لتصلكِ التنبيهات في وقتها الحقيقي"
      }
      kicker="نَبضة"
      onBack={() => navigation.goBack()}
    >
      {!permissionReady ? (
        <TouchableOpacity
          style={s.permBtn}
          onPress={async () => {
            const ok = await ensureNotificationPermission();
            setPermissionReady(ok);
            if (!ok) {
              notify("تنبيه", "لم يتم منح إذن الإشعارات من المتصفح/الجهاز");
              return;
            }
            const count = await syncAll();
            notify(
              "تم",
              count > 0
                ? `تمت جدولة ${count} تنبيهًا حسب مواعيدكِ وتذكيراتكِ`
                : "تم تفعيل الإشعارات. أضيفي موعدًا أو فعّلي تذكيرًا يوميًا",
            );
          }}
        >
          <Text style={s.permTxt}>تفعيل الإشعارات وجدولة التنبيهات</Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          style={s.syncBtn}
          disabled={syncing}
          onPress={async () => {
            const count = await syncAll();
            notify(
              "تمت المزامنة",
              count > 0
                ? `لديكِ الآن ${count} تنبيهًا مجدولًا حسب إعداداتكِ`
                : "لا توجد مواعيد/تذكيرات قادمة للجدولة حاليًا",
            );
          }}
        >
          <Text style={s.syncTxt}>{syncing ? "جاري المزامنة..." : "مزامنة التنبيهات الآن"}</Text>
        </TouchableOpacity>
      )}

      <View style={s.sectionCard}>
        <Text style={s.sectionTitle}>مواعيدكِ القادمة</Text>
        {upcoming.length === 0 ? (
          <Text style={s.empty}>لا توجد مواعيد قادمة محفوظة</Text>
        ) : (
          upcoming.map((a) => (
            <View key={a.id} style={s.apptRow}>
              <View style={{ flex: 1, alignItems: "flex-end" }}>
                <Text style={s.apptTitle}>{a.title}</Text>
                <Text style={s.apptWhen}>
                  {format(new Date(a.date), "EEEE d MMM · HH:mm", { locale: ar })}
                </Text>
                <Text style={s.apptHint}>تنبيهات: قبل يوم · قبل ساعة · عند الموعد</Text>
              </View>
              <View style={s.bell}>
                <Text>🔔</Text>
              </View>
            </View>
          ))
        )}
        <TouchableOpacity
          style={s.linkBtn}
          onPress={() => navigation.navigate("AddAppointment")}
        >
          <Text style={s.linkTxt}>+ إضافة موعد مع تذكير</Text>
        </TouchableOpacity>
      </View>

      <View style={s.sectionCard}>
        <Text style={s.sectionTitle}>التنبيهات المجدولة فعليًا</Text>
        {scheduled.length === 0 ? (
          <Text style={s.empty}>
            لا توجد تنبيهات مجدولة بعد. أضيفي موعدًا أو فعّلي تذكيرًا يوميًا.
          </Text>
        ) : (
          <>
            {appointmentReminders.map((r) => (
              <View key={r.id} style={s.schedRow}>
                <View style={{ flex: 1, alignItems: "flex-end" }}>
                  <Text style={s.schedTitle}>{r.label}</Text>
                  <Text style={s.schedWhen}>
                    {format(new Date(r.at), "EEEE d MMM · HH:mm", { locale: ar })}
                  </Text>
                </View>
                <View style={s.schedBadge}>
                  <Text style={s.schedBadgeTxt}>موعد</Text>
                </View>
              </View>
            ))}
            {dailyReminders.map((r) => (
              <View key={r.id} style={s.schedRow}>
                <View style={{ flex: 1, alignItems: "flex-end" }}>
                  <Text style={s.schedTitle}>{r.label}</Text>
                  <Text style={s.schedWhen}>
                    القادم: {format(new Date(r.at), "EEEE d MMM · HH:mm", { locale: ar })}
                  </Text>
                </View>
                <View style={[s.schedBadge, s.schedBadgeDaily]}>
                  <Text style={[s.schedBadgeTxt, s.schedBadgeDailyTxt]}>يومي</Text>
                </View>
              </View>
            ))}
          </>
        )}
      </View>

      <View style={s.waterCard}>
        <View style={s.waterHeader}>
          <Text style={s.waterTitle}>تذكير شرب الماء</Text>
          <Switch
            value={prefs.water}
            onValueChange={(v) => updatePref("water", v)}
            trackColor={{ false: "#eee", true: theme.colors.primaryLight }}
            thumbColor={prefs.water ? theme.colors.primary : "#ccc"}
          />
        </View>
        <Text style={s.waterSub}>إشعار يومي الساعة 10:00 صباحًا · هدفك: {GOAL} أكواب</Text>
        <View style={s.glassesRow}>
          {Array.from({ length: GOAL }).map((_, i) => (
            <TouchableOpacity
              key={i}
              onPress={() => setWaterGlasses(i + 1)}
              style={[s.glass, i < waterGlasses && s.glassActive]}
            >
              <Text style={s.glassText}>{i < waterGlasses ? "💧" : "○"}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <Text style={s.waterProgress}>
          {waterGlasses} من {GOAL} أكواب اليوم
        </Text>
      </View>

      {items.map((item) => (
        <View key={item.key} style={[s.row, prefs[item.key] && s.rowActive]}>
          <Switch
            value={prefs[item.key]}
            onValueChange={(v) => updatePref(item.key, v)}
            trackColor={{ false: "#eee", true: theme.colors.primaryLight }}
            thumbColor={prefs[item.key] ? theme.colors.primary : "#ccc"}
          />
          <View style={s.rowText}>
            <Text style={s.rowLabel}>{item.label}</Text>
            <Text style={s.rowSub}>{item.sub}</Text>
          </View>
          <View style={[s.iconBox, { backgroundColor: item.color + "33" }]}>
            <Text style={s.icon}>{item.icon}</Text>
          </View>
        </View>
      ))}

      <View style={s.infoCard}>
        <Text style={s.infoText}>
          التنبيهات حقيقية حسب وقت الموعد (قبل يوم، قبل ساعة، وعند الموعد) وحسب أوقات التذكيرات
          اليومية التي تفعّلينها. على الويب يعمل الإشعار أثناء فتح التطبيق؛ على الجوال يعمل حتى في
          الخلفية.
        </Text>
      </View>
    </PageTemplate>
  );
}

const s = StyleSheet.create({
  permBtn: {
    backgroundColor: theme.colors.primary,
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: "center",
    marginBottom: 16,
  },
  permTxt: { color: "#fff", fontWeight: "700" },
  syncBtn: {
    backgroundColor: theme.colors.white,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: theme.colors.primary,
    paddingVertical: 12,
    alignItems: "center",
    marginBottom: 16,
  },
  syncTxt: { color: theme.colors.primary, fontWeight: "700" },
  sectionCard: {
    backgroundColor: theme.colors.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: theme.colors.hairline,
    padding: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    textAlign: "right",
    fontWeight: "700",
    color: theme.colors.textPrimary,
    marginBottom: 12,
    fontSize: 16,
  },
  empty: { textAlign: "right", color: theme.colors.textSecondary, fontSize: 13, lineHeight: 20 },
  apptRow: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 10,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.hairline,
  },
  apptTitle: { fontWeight: "700", color: theme.colors.textPrimary, textAlign: "right" },
  apptWhen: { marginTop: 2, color: theme.colors.primary, fontSize: 12, textAlign: "right" },
  apptHint: { marginTop: 2, color: theme.colors.textSecondary, fontSize: 11, textAlign: "right" },
  bell: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: theme.colors.primaryLight,
    alignItems: "center",
    justifyContent: "center",
  },
  linkBtn: { marginTop: 12, alignItems: "center" },
  linkTxt: { color: theme.colors.primary, fontWeight: "700" },
  schedRow: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 10,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.hairline,
  },
  schedTitle: { fontWeight: "700", color: theme.colors.textPrimary, textAlign: "right", fontSize: 13 },
  schedWhen: { marginTop: 2, color: theme.colors.primary, fontSize: 12, textAlign: "right" },
  schedBadge: {
    backgroundColor: theme.colors.roseSoft,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  schedBadgeTxt: {
    color: theme.colors.primaryDark,
    fontSize: 11,
    fontWeight: "800",
  },
  schedBadgeDaily: {
    backgroundColor: theme.colors.tealSoft,
  },
  schedBadgeDailyTxt: {
    color: theme.colors.secondaryDark,
  },
  waterCard: {
    backgroundColor: theme.colors.white,
    borderRadius: 18,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: theme.colors.hairline,
  },
  waterHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  waterTitle: { fontWeight: "700", color: theme.colors.textPrimary },
  waterSub: { marginTop: 8, color: theme.colors.textSecondary, textAlign: "right", fontSize: 12 },
  glassesRow: { flexDirection: "row-reverse", flexWrap: "wrap", gap: 8, marginTop: 12 },
  glass: {
    width: 36,
    height: 36,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: theme.colors.hairline,
    alignItems: "center",
    justifyContent: "center",
  },
  glassActive: { backgroundColor: theme.colors.primaryLight, borderColor: theme.colors.primary },
  glassText: { fontSize: 14 },
  waterProgress: { marginTop: 10, textAlign: "right", color: theme.colors.textSecondary, fontSize: 12 },
  row: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.white,
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: theme.colors.hairline,
    gap: 10,
  },
  rowActive: { borderColor: theme.colors.primary, backgroundColor: theme.colors.primaryLight },
  rowText: { flex: 1, alignItems: "flex-end" },
  rowLabel: { fontWeight: "700", color: theme.colors.textPrimary },
  rowSub: { marginTop: 2, fontSize: 12, color: theme.colors.textSecondary },
  iconBox: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: { fontSize: 18 },
  infoCard: {
    marginTop: 8,
    backgroundColor: theme.colors.secondaryLight,
    borderRadius: 14,
    padding: 14,
  },
  infoText: { textAlign: "right", color: theme.colors.secondaryDark, lineHeight: 20, fontSize: 13 },
});
