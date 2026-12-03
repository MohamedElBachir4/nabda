import React, { useMemo, useCallback } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, Platform } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { ScrollWrapper } from "../../components/ScrollWrapper";
import { PageTemplate } from "../../components/PageTemplate";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";
import { Calendar, LocaleConfig } from "react-native-calendars";
import { useAppointments } from "../../hooks/useAppointments";
import { useAuth } from "../../hooks/useAuth";
import { notify, confirmAction } from "../../ui";
import { format } from "date-fns";
import { ar } from "date-fns/locale";

LocaleConfig.locales["ar"] = {
  monthNames: [
    "جانفي",
    "فيفري",
    "مارس",
    "أفريل",
    "ماي",
    "جوان",
    "جويلية",
    "أوت",
    "سبتمبر",
    "أكتوبر",
    "نوفمبر",
    "ديسمبر",
  ],
  monthNamesShort: [
    "جانفي",
    "فيفري",
    "مارس",
    "أفريل",
    "ماي",
    "جوان",
    "جويلية",
    "أوت",
    "سبتمبر",
    "أكتوبر",
    "نوفمبر",
    "ديسمبر",
  ],
  dayNames: ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"],
  dayNamesShort: ["أحد", "اثنين", "ثلاثاء", "أربعاء", "خميس", "جمعة", "سبت"],
  today: "اليوم",
};
LocaleConfig.defaultLocale = "ar";

type P = { navigation: StackNavigationProp<RootStackParamList, "CalendarView"> };

export default function CalendarScreen({ navigation }: P) {
  const { user } = useAuth();
  const { appointments, loading, refetch, toggleAppointment, deleteAppointment } =
    useAppointments(user);
  const [selectedDate, setSelectedDate] = React.useState(format(new Date(), "yyyy-MM-dd"));

  useFocusEffect(
    useCallback(() => {
      refetch();
    }, [refetch]),
  );

  const markedDates = useMemo(() => {
    const marks: any = {};
    appointments.forEach((appt) => {
      const key = appt.date.split("T")[0];
      marks[key] = {
        marked: true,
        dotColor: appt.completed ? theme.colors.success : theme.colors.primary,
        selected: key === selectedDate,
        selectedColor: key === selectedDate ? theme.colors.primaryLight : undefined,
      };
    });
    if (!marks[selectedDate]) {
      marks[selectedDate] = { selected: true, selectedColor: theme.colors.primaryLight };
    } else {
      marks[selectedDate] = {
        ...marks[selectedDate],
        selected: true,
        selectedColor: theme.colors.primaryLight,
      };
    }
    return marks;
  }, [appointments, selectedDate]);

  const selectedAppointments = useMemo(
    () => appointments.filter((a) => a.date.split("T")[0] === selectedDate),
    [appointments, selectedDate],
  );

  const upcoming = useMemo(
    () =>
      appointments
        .filter((a) => !a.completed && new Date(a.date).getTime() >= Date.now() - 60_000)
        .slice(0, 5),
    [appointments],
  );

  const getTypeStyle = (type: string) => {
    switch (type) {
      case "visit":
        return { icon: "🩺", color: theme.colors.lavender, label: "زيارة" };
      case "test":
        return { icon: "🧪", color: theme.colors.skyBlue, label: "تحليل" };
      case "medication":
        return { icon: "💊", color: theme.colors.mint, label: "دواء" };
      case "vaccine":
        return { icon: "💉", color: theme.colors.peach, label: "تطعيم" };
      default:
        return { icon: "📅", color: theme.colors.gray100, label: "موعد" };
    }
  };

  return (
    <PageTemplate
      title="تقويم المواعيد"
      subtitle="تابعي مواعيدكِ يومًا بيوم"
      kicker="نَبضة"
      onBack={() => navigation.goBack()}
      scroll={false}
      bottomInset={0}
      contentStyle={{ paddingBottom: 0 }}
    >
      {upcoming.length > 0 ? (
        <View style={s.alertBanner}>
          <Text style={s.alertTitle}>تنبيهات قادمة</Text>
          {upcoming.slice(0, 2).map((a) => (
            <Text key={a.id} style={s.alertItem}>
              • {a.title} — {format(new Date(a.date), "d MMM · HH:mm", { locale: ar })}
            </Text>
          ))}
        </View>
      ) : null}

      <Calendar
        style={s.calendar}
        theme={{
          backgroundColor: theme.colors.background,
          calendarBackground: theme.colors.white,
          textSectionTitleColor: theme.colors.primary,
          selectedDayBackgroundColor: theme.colors.primary,
          selectedDayTextColor: theme.colors.white,
          todayTextColor: theme.colors.primary,
          dayTextColor: theme.colors.textPrimary,
          textDisabledColor: theme.colors.textLight,
          dotColor: theme.colors.primary,
          selectedDotColor: theme.colors.white,
          arrowColor: theme.colors.primary,
          monthTextColor: theme.colors.textPrimary,
          indicatorColor: theme.colors.primary,
          textDayFontWeight: "500",
          textMonthFontWeight: "bold",
          textDayHeaderFontWeight: "600",
          textDayFontSize: 14,
          textMonthFontSize: 16,
          textDayHeaderFontSize: 12,
        }}
        markedDates={markedDates}
        onDayPress={(day: any) => setSelectedDate(day.dateString)}
      />

      <View style={s.listHeader}>
        <Text style={s.dateLabel}>
          {format(new Date(selectedDate), "d MMMM yyyy", { locale: ar })}
        </Text>
        <Text style={s.listTitle}>مواعيد اليوم</Text>
      </View>

      <ScrollWrapper contentContainerStyle={s.listContent} showsVerticalScrollIndicator={false}>
        {loading ? (
          <ActivityIndicator color={theme.colors.primary} style={{ marginTop: 24 }} />
        ) : selectedAppointments.length === 0 ? (
          <View style={s.empty}>
            <Text style={s.emptyText}>لا توجد مواعيد في هذا اليوم</Text>
          </View>
        ) : (
          selectedAppointments.map((appt) => {
            const style = getTypeStyle(appt.type);
            return (
              <View key={appt.id} style={[s.card, appt.completed && s.cardDone]}>
                <View style={[s.typeBadge, { backgroundColor: style.color }]}>
                  <Text style={s.typeIcon}>{style.icon}</Text>
                </View>
                <View style={s.cardBody}>
                  <Text style={s.apptTitle}>{appt.title}</Text>
                  <Text style={s.apptTime}>{format(new Date(appt.date), "HH:mm")}</Text>
                  {appt.description ? <Text style={s.apptDesc}>{appt.description}</Text> : null}
                  <View style={s.actions}>
                    <TouchableOpacity
                      style={s.actionBtn}
                      onPress={async () => {
                        try {
                          await toggleAppointment(appt.id, !appt.completed);
                        } catch (e: any) {
                          notify("خطأ", e.message || "تعذر التحديث");
                        }
                      }}
                    >
                      <Text style={s.actionTxt}>{appt.completed ? "غير مكتمل" : "تم"}</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={[s.actionBtn, s.deleteBtn]}
                      onPress={() =>
                        confirmAction("حذف الموعد", "هل تريدين حذف هذا الموعد؟", async () => {
                          try {
                            await deleteAppointment(appt.id);
                            notify("تم", "تم حذف الموعد");
                          } catch (e: any) {
                            notify("خطأ", e.message || "تعذر الحذف");
                          }
                        })
                      }
                    >
                      <Text style={[s.actionTxt, { color: theme.colors.danger }]}>حذف</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            );
          })
        )}
        <View style={{ height: 100 }} />
      </ScrollWrapper>

      <TouchableOpacity style={s.fab} onPress={() => navigation.navigate("AddAppointment")}>
        <Text style={s.fabTxt}>+ إضافة موعد</Text>
      </TouchableOpacity>
    </PageTemplate>
  );
}

const s = StyleSheet.create({
  alertBanner: {
    marginBottom: 12,
    backgroundColor: theme.colors.primaryLight,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: theme.colors.primary,
  },
  alertTitle: {
    textAlign: "right",
    fontWeight: "700",
    color: theme.colors.primaryDark,
    marginBottom: 6,
  },
  alertItem: { textAlign: "right", color: theme.colors.textPrimary, fontSize: 13, lineHeight: 20 },
  calendar: {
    borderRadius: 24,
    padding: 10,
    ...theme.shadows.md,
  },
  listHeader: {
    marginTop: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  dateLabel: { fontSize: 12, color: theme.colors.textSecondary, fontWeight: "600" },
  listTitle: { fontSize: 18, fontWeight: "bold", color: theme.colors.textPrimary },
  listContent: { paddingTop: 12, paddingBottom: 24, flexGrow: 1 },
  empty: { alignItems: "center", paddingVertical: 40 },
  emptyText: { fontSize: 14, color: theme.colors.textSecondary },
  card: {
    backgroundColor: theme.colors.white,
    borderRadius: 20,
    padding: 16,
    flexDirection: "row-reverse",
    alignItems: "center",
    marginBottom: 12,
    borderWidth: 1,
    borderColor: theme.colors.hairline,
  },
  cardDone: { opacity: 0.55 },
  typeBadge: { width: 50, height: 50, borderRadius: 15, justifyContent: "center", alignItems: "center" },
  typeIcon: { fontSize: 24 },
  cardBody: { flex: 1, marginRight: 16, alignItems: "flex-end" },
  apptTitle: { fontSize: 16, fontWeight: "700", color: theme.colors.textPrimary },
  apptTime: { fontSize: 12, color: theme.colors.primary, marginTop: 2, fontWeight: "600" },
  apptDesc: { fontSize: 13, color: theme.colors.textSecondary, marginTop: 4, textAlign: "right" },
  actions: { flexDirection: "row-reverse", gap: 8, marginTop: 10 },
  actionBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
    backgroundColor: theme.colors.surfaceMuted,
    borderWidth: 1,
    borderColor: theme.colors.hairline,
  },
  deleteBtn: { backgroundColor: "#FEF2F2", borderColor: "#FECACA" },
  actionTxt: { fontSize: 12, fontWeight: "600", color: theme.colors.textPrimary },
  fab: {
    position: "absolute",
    bottom: 30,
    alignSelf: "center",
    backgroundColor: theme.colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 16,
    ...theme.shadows.md,
  },
  fabTxt: { color: "white", fontWeight: "bold", fontSize: 16 },
});
