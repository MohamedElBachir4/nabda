import React, { useMemo } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { ScrollWrapper } from "../../components/ScrollWrapper";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";
import { Calendar, LocaleConfig } from "react-native-calendars";
import { useAppointments } from "../../hooks/useAppointments";
import { useAuth } from "../../hooks/useAuth";
import { format } from "date-fns";
import { ar } from "date-fns/locale";

// Configure Arabic for the calendar
LocaleConfig.locales['ar'] = {
  monthNames: ['جانفي', 'فيفري', 'مارس', 'أفريل', 'ماي', 'جوان', 'جويلية', 'أوت', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'],
  monthNamesShort: ['جانفي', 'فيفري', 'مارس', 'أفريل', 'ماي', 'جوان', 'جويلية', 'أوت', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'],
  dayNames: ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'],
  dayNamesShort: ['أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'],
  today: 'اليوم'
};
LocaleConfig.defaultLocale = 'ar';

type P = { navigation: StackNavigationProp<RootStackParamList, "CalendarView"> };

export default function CalendarScreen({ navigation }: P) {
  const { user } = useAuth();
  const { appointments, loading } = useAppointments(user);
  const [selectedDate, setSelectedDate] = React.useState(format(new Date(), "yyyy-MM-dd"));

  const markedDates = useMemo(() => {
    const marks: any = {};
    appointments.forEach((appt) => {
      marks[appt.date.split("T")[0]] = {
        marked: true,
        dotColor: theme.colors.primary,
        selected: appt.date.split("T")[0] === selectedDate,
        selectedColor: appt.date.split("T")[0] === selectedDate ? theme.colors.primaryLight : undefined,
      };
    });
    // Ensure the selected date itself is highlighted even if no appt
    if (!marks[selectedDate]) {
      marks[selectedDate] = { selected: true, selectedColor: theme.colors.primaryLight };
    }
    return marks;
  }, [appointments, selectedDate]);

  const selectedAppointments = useMemo(() => {
    return appointments.filter(a => a.date.split("T")[0] === selectedDate);
  }, [appointments, selectedDate]);

  const getTypeStyle = (type: string) => {
    switch (type) {
      case "visit": return { icon: "🩺", color: theme.colors.lavender, label: "زيارة" };
      case "test": return { icon: "🧪", color: theme.colors.skyBlue, label: "تحليل" };
      case "medication": return { icon: "💊", color: theme.colors.mint, label: "دواء" };
      case "vaccine": return { icon: "💉", color: theme.colors.peach, label: "تطعيم" };
      default: return { icon: "📅", color: theme.colors.gray100, label: "موعد" };
    }
  };

  return (
    <View style={s.container}>
      <View style={s.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={s.back}>
          <View style={{flexDirection:"row-reverse",alignItems:"center",backgroundColor:"#ffffff",paddingHorizontal:16,paddingVertical:10,borderRadius:24,shadowColor:"#E8889A",shadowOffset:{width:0,height:4},shadowOpacity:0.12,shadowRadius:12,elevation:4,alignSelf:"flex-start"}}><Text style={{fontSize:18,color:"#E8889A",marginLeft:8}}>❯</Text><Text style={{fontSize:15,fontWeight:"700",color:"#4B5563"}}>رجوع</Text></View>
        </TouchableOpacity>
        <Text style={s.title}>تقويم المواعيد 🗓️</Text>
      </View>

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
          textDayFontFamily: 'System',
          textMonthFontFamily: 'System',
          textDayHeaderFontFamily: 'System',
          textDayFontWeight: '500',
          textMonthFontWeight: 'bold',
          textDayHeaderFontWeight: '600',
          textDayFontSize: 14,
          textMonthFontSize: 16,
          textDayHeaderFontSize: 12
        }}
        markedDates={markedDates}
        onDayPress={(day: any) => setSelectedDate(day.dateString)}
      />

      <View style={s.listHeader}>
        <Text style={s.dateLabel}>{format(new Date(selectedDate), "d MMMM yyyy", { locale: ar })}</Text>
        <Text style={s.listTitle}>مواعيد اليـوم</Text>
      </View>

      <ScrollWrapper contentContainerStyle={s.listContent} showsVerticalScrollIndicator={false}>
        {selectedAppointments.length === 0 ? (
          <View style={s.empty}>
            <Text style={s.emptyEmoji}>🎉</Text>
            <Text style={s.emptyText}>لا توجد مواعيد في هذا اليوم</Text>
          </View>
        ) : (
          selectedAppointments.map((appt) => {
            const style = getTypeStyle(appt.type);
            return (
              <View key={appt.id} style={s.card}>
                <View style={[s.typeBadge, { backgroundColor: style.color }]}>
                  <Text style={s.typeIcon}>{style.icon}</Text>
                </View>
                <View style={s.cardBody}>
                  <Text style={s.apptTitle}>{appt.title}</Text>
                  <Text style={s.apptTime}>{format(new Date(appt.date), "HH:mm")}</Text>
                  {appt.description && <Text style={s.apptDesc}>{appt.description}</Text>}
                </View>
              </View>
            );
          })
        )}
      </ScrollWrapper>

      <TouchableOpacity 
        style={s.fab} 
        onPress={() => navigation.navigate("AddAppointment")}
      >
        <Text style={s.fabTxt}>+ إضافة موعد</Text>
      </TouchableOpacity>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background, paddingTop: 64 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 24, marginBottom: 16 },
  back: { padding: 8 },
  backTxt: { fontSize: 13, color: theme.colors.textSecondary },
  title: { fontSize: 20, fontWeight: "bold", color: theme.colors.textPrimary },
  calendar: {
    marginHorizontal: 16,
    borderRadius: 24,
    padding: 10,
    ...theme.shadows.md,
  },
  listHeader: { paddingHorizontal: 24, marginTop: 24, flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  dateLabel: { fontSize: 12, color: theme.colors.textSecondary, fontWeight: "600" },
  listTitle: { fontSize: 18, fontWeight: "bold", color: theme.colors.textPrimary },
  listContent: { padding: 24 },
  empty: { alignItems: "center", paddingVertical: 40 },
  emptyEmoji: { fontSize: 40, marginBottom: 8 },
  emptyText: { fontSize: 14, color: theme.colors.textSecondary },
  card: {
    backgroundColor: theme.colors.white,
    borderRadius: 20,
    padding: 16,
    flexDirection: "row-reverse",
    alignItems: "center",
    marginBottom: 12,
    ...theme.shadows.sm,
  },
  typeBadge: { width: 50, height: 50, borderRadius: 15, justifyContent: "center", alignItems: "center" },
  typeIcon: { fontSize: 24 },
  cardBody: { flex: 1, marginRight: 16, alignItems: "flex-end" },
  apptTitle: { fontSize: 16, fontWeight: "700", color: theme.colors.textPrimary },
  apptTime: { fontSize: 12, color: theme.colors.primary, marginTop: 2, fontWeight: "600" },
  apptDesc: { fontSize: 13, color: theme.colors.textSecondary, marginTop: 4, textAlign: "right" },
  fab: {
    position: "absolute",
    bottom: 30,
    alignSelf: "center",
    backgroundColor: theme.colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 30,
    ...theme.shadows.lg,
  },
  fabTxt: { color: "white", fontWeight: "bold", fontSize: 16 },
});
