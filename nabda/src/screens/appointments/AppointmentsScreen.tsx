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
import {
  sampleAppointments,
  getAppointmentsByDate,
  getUpcomingAppointments,
  getTodayAppointments,
  getAppointmentIcon,
  getAppointmentColor,
  formatAppointmentDate,
  isToday,
  isTomorrow,
  Appointment,
} from "../../data/appointmentsData";

type AppointmentsScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  "Appointments"
>;

interface Props {
  navigation: AppointmentsScreenNavigationProp;
}

export default function AppointmentsScreen({ navigation }: Props) {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [appointments] = useState(sampleAppointments);

  const todayAppointments = getTodayAppointments(appointments);
  const upcomingAppointments = getUpcomingAppointments(appointments, 10);
  const selectedDateAppointments = getAppointmentsByDate(
    appointments,
    selectedDate,
  );

  // Generate calendar days for current month
  const generateCalendarDays = () => {
    const year = selectedDate.getFullYear();
    const month = selectedDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days: (Date | null)[] = [];

    // Add empty slots for days before month starts
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }

    // Add actual days
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day));
    }

    return days;
  };

  const calendarDays = generateCalendarDays();
  const monthNames = [
    "يناير",
    "فبراير",
    "مارس",
    "أبريل",
    "مايو",
    "يونيو",
    "يوليو",
    "أغسطس",
    "سبتمبر",
    "أكتوبر",
    "نوفمبر",
    "ديسمبر",
  ];

  const changeMonth = (direction: "prev" | "next") => {
    const newDate = new Date(selectedDate);
    if (direction === "prev") {
      newDate.setMonth(newDate.getMonth() - 1);
    } else {
      newDate.setMonth(newDate.getMonth() + 1);
    }
    setSelectedDate(newDate);
  };

  const hasAppointment = (date: Date | null): boolean => {
    if (!date) return false;
    return getAppointmentsByDate(appointments, date).length > 0;
  };

  const renderAppointmentCard = (appointment: Appointment) => {
    const icon = getAppointmentIcon(appointment.type);
    const color = getAppointmentColor(appointment.type);
    const appointmentDate = new Date(appointment.date);

    let dateLabel = formatAppointmentDate(appointmentDate);
    if (isToday(appointmentDate)) {
      dateLabel = "اليوم";
    } else if (isTomorrow(appointmentDate)) {
      dateLabel = "غدًا";
    }

    return (
      <TouchableOpacity
        key={appointment.id}
        style={[styles.appointmentCard, { borderRightColor: color }]}
        activeOpacity={0.7}
      >
        <View style={styles.appointmentHeader}>
          <View style={styles.appointmentInfo}>
            <Text style={styles.appointmentIcon}>{icon}</Text>
            <View style={styles.appointmentTextContainer}>
              <Text style={styles.appointmentTitle}>{appointment.title}</Text>
              {appointment.description && (
                <Text style={styles.appointmentDescription}>
                  {appointment.description}
                </Text>
              )}
            </View>
          </View>
          {appointment.completed && (
            <View style={styles.completedBadge}>
              <Text style={styles.completedText}>✓</Text>
            </View>
          )}
        </View>

        <View style={styles.appointmentDetails}>
          <View style={styles.detailRow}>
            <Text style={styles.detailIcon}>📅</Text>
            <Text style={styles.detailText}>{dateLabel}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailIcon}>🕐</Text>
            <Text style={styles.detailText}>{appointment.time}</Text>
          </View>
          {appointment.location && (
            <View style={styles.detailRow}>
              <Text style={styles.detailIcon}>📍</Text>
              <Text style={styles.detailText}>{appointment.location}</Text>
            </View>
          )}
          {appointment.doctor && (
            <View style={styles.detailRow}>
              <Text style={styles.detailIcon}>👨‍⚕️</Text>
              <Text style={styles.detailText}>{appointment.doctor}</Text>
            </View>
          )}
        </View>

        {appointment.isRecurring && (
          <View style={styles.recurringBadge}>
            <Text style={styles.recurringText}>
              🔄{" "}
              {appointment.recurringPattern === "daily"
                ? "يومي"
                : appointment.recurringPattern === "weekly"
                  ? "أسبوعي"
                  : "شهري"}
            </Text>
          </View>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>مواعيد الحمل</Text>
        <TouchableOpacity
          style={styles.addButton}
          activeOpacity={0.7}
          onPress={() => {
            // Navigate to add appointment screen
          }}
        >
          <Text style={styles.addButtonText}>+ إضافة موعد</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        {/* Today's Appointments */}
        {todayAppointments.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>مواعيد اليوم</Text>
            {todayAppointments.map(renderAppointmentCard)}
          </View>
        )}

        {/* Calendar */}
        <View style={styles.calendarSection}>
          <View style={styles.calendarHeader}>
            <TouchableOpacity
              onPress={() => changeMonth("next")}
              style={styles.monthButton}
            >
              <Text style={styles.monthButtonText}>←</Text>
            </TouchableOpacity>
            <Text style={styles.monthTitle}>
              {monthNames[selectedDate.getMonth()]} {selectedDate.getFullYear()}
            </Text>
            <TouchableOpacity
              onPress={() => changeMonth("prev")}
              style={styles.monthButton}
            >
              <Text style={styles.monthButtonText}>→</Text>
            </TouchableOpacity>
          </View>

          {/* Day names */}
          <View style={styles.weekDays}>
            {["ح", "ن", "ث", "ر", "خ", "ج", "س"].map((day, index) => (
              <Text key={index} style={styles.weekDayText}>
                {day}
              </Text>
            ))}
          </View>

          {/* Calendar grid */}
          <View style={styles.calendarGrid}>
            {calendarDays.map((day, index) => {
              const isSelected =
                day &&
                day.getDate() === selectedDate.getDate() &&
                day.getMonth() === selectedDate.getMonth();
              const isTodayDate = day && isToday(day);
              const hasApt = hasAppointment(day);

              return (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.calendarDay,
                    isSelected && styles.calendarDaySelected,
                    isTodayDate && styles.calendarDayToday,
                  ]}
                  onPress={() => day && setSelectedDate(day)}
                  disabled={!day}
                  activeOpacity={0.7}
                >
                  {day && (
                    <>
                      <Text
                        style={[
                          styles.calendarDayText,
                          isSelected && styles.calendarDayTextSelected,
                          isTodayDate && styles.calendarDayTextToday,
                        ]}
                      >
                        {day.getDate()}
                      </Text>
                      {hasApt && <View style={styles.appointmentDot} />}
                    </>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Selected Date Appointments */}
        {selectedDateAppointments.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              مواعيد {formatAppointmentDate(selectedDate)}
            </Text>
            {selectedDateAppointments.map(renderAppointmentCard)}
          </View>
        )}

        {/* Upcoming Appointments */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>المواعيد القادمة</Text>
          {upcomingAppointments.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateEmoji}>📅</Text>
              <Text style={styles.emptyStateText}>لا توجد مواعيد قادمة</Text>
            </View>
          ) : (
            upcomingAppointments.map(renderAppointmentCard)
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    backgroundColor: theme.colors.white,
    paddingTop: theme.spacing["3xl"],
    paddingHorizontal: theme.spacing.xl,
    paddingBottom: theme.spacing.md,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    ...theme.shadows.sm,
  },
  headerTitle: {
    fontSize: theme.fontSize["2xl"],
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.textPrimary,
  },
  addButton: {
    backgroundColor: theme.colors.primary,
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
  },
  addButtonText: {
    color: theme.colors.white,
    fontSize: theme.fontSize.sm,
    fontWeight: theme.fontWeight.semiBold,
  },
  content: {
    flex: 1,
  },
  section: {
    padding: theme.spacing.xl,
  },
  sectionTitle: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.md,
    textAlign: "right",
  },
  calendarSection: {
    backgroundColor: theme.colors.white,
    margin: theme.spacing.xl,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.xl,
    ...theme.shadows.md,
  },
  calendarHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: theme.spacing.md,
  },
  monthButton: {
    padding: theme.spacing.sm,
  },
  monthButtonText: {
    fontSize: theme.fontSize.xl,
    color: theme.colors.primary,
    fontWeight: theme.fontWeight.bold,
  },
  monthTitle: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.semiBold,
    color: theme.colors.textPrimary,
  },
  weekDays: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: theme.spacing.sm,
  },
  weekDayText: {
    width: "14.28%",
    textAlign: "center",
    fontSize: theme.fontSize.sm,
    fontWeight: theme.fontWeight.semiBold,
    color: theme.colors.textSecondary,
  },
  calendarGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  calendarDay: {
    width: "14.28%",
    aspectRatio: 1,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  calendarDaySelected: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.borderRadius.md,
  },
  calendarDayToday: {
    borderWidth: 2,
    borderColor: theme.colors.primary,
    borderRadius: theme.borderRadius.md,
  },
  calendarDayText: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textPrimary,
  },
  calendarDayTextSelected: {
    color: theme.colors.white,
    fontWeight: theme.fontWeight.bold,
  },
  calendarDayTextToday: {
    color: theme.colors.primary,
    fontWeight: theme.fontWeight.bold,
  },
  appointmentDot: {
    position: "absolute",
    bottom: 4,
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: theme.colors.accent,
  },
  appointmentCard: {
    backgroundColor: theme.colors.white,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing.md,
    borderRightWidth: 4,
    ...theme.shadows.sm,
  },
  appointmentHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: theme.spacing.sm,
  },
  appointmentInfo: {
    flexDirection: "row",
    flex: 1,
  },
  appointmentIcon: {
    fontSize: 24,
    marginLeft: theme.spacing.sm,
  },
  appointmentTextContainer: {
    flex: 1,
  },
  appointmentTitle: {
    fontSize: theme.fontSize.base,
    fontWeight: theme.fontWeight.semiBold,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.xs,
    textAlign: "right",
  },
  appointmentDescription: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
    textAlign: "right",
  },
  completedBadge: {
    backgroundColor: "#81C784",
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  completedText: {
    color: theme.colors.white,
    fontSize: 14,
    fontWeight: theme.fontWeight.bold,
  },
  appointmentDetails: {
    gap: theme.spacing.xs,
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  detailIcon: {
    fontSize: 14,
    marginLeft: theme.spacing.xs,
  },
  detailText: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
    textAlign: "right",
  },
  recurringBadge: {
    marginTop: theme.spacing.sm,
    backgroundColor: theme.colors.primaryLight,
    paddingVertical: theme.spacing.xs,
    paddingHorizontal: theme.spacing.sm,
    borderRadius: theme.borderRadius.md,
    alignSelf: "flex-start",
  },
  recurringText: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.primary,
    fontWeight: theme.fontWeight.medium,
  },
  emptyState: {
    alignItems: "center",
    paddingVertical: theme.spacing["2xl"],
  },
  emptyStateEmoji: {
    fontSize: 60,
    marginBottom: theme.spacing.md,
  },
  emptyStateText: {
    fontSize: theme.fontSize.base,
    color: theme.colors.textSecondary,
    textAlign: "center",
  },
});
