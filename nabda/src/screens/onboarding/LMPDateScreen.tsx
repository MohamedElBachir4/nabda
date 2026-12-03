declare var require: any;

import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
  ActivityIndicator,
} from "react-native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";
import {
  calculatePregnancyWeek,
  calculateEDD,
  parseLocalDate,
  formatLocalDate,
} from "../../utils/dateCalculations";
import { useAuth } from "../../hooks/useAuth";
import { useProfile } from "../../hooks/useProfile";
import { PageTemplate } from "../../components/PageTemplate";
import { notify } from "../../ui";

let DateTimePicker: any = null;
if (Platform.OS !== "web") {
  DateTimePicker = require("@react-native-community/datetimepicker").default;
}

type LMPDateScreenNavigationProp = StackNavigationProp<RootStackParamList, "LMPDate">;

interface Props {
  navigation: LMPDateScreenNavigationProp;
}

export default function LMPDateScreen({ navigation }: Props) {
  const { user } = useAuth();
  const { profile, loading: profileLoading, updateProfile, refetch } = useProfile(user);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [touched, setTouched] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    refetch();
  }, [refetch]);

  useEffect(() => {
    if (touched) return;
    if (profile?.lmp_date) {
      setSelectedDate(parseLocalDate(profile.lmp_date));
    } else if (!profileLoading && profile && !profile.lmp_date) {
      setSelectedDate(new Date());
    }
  }, [profile, profileLoading, touched]);

  const activeDate = selectedDate ?? new Date();
  const currentWeek = calculatePregnancyWeek(activeDate);
  const edd = calculateEDD(activeDate);
  const start = new Date(activeDate);
  start.setHours(0, 0, 0, 0);
  const today0 = new Date();
  today0.setHours(0, 0, 0, 0);
  const daysLeft = Math.max(
    0,
    280 - Math.floor((today0.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)),
  );

  const applyDateString = (value: string) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return;
    const next = parseLocalDate(value);
    if (Number.isNaN(next.getTime())) return;
    const today = new Date();
    today.setHours(23, 59, 59, 999);
    if (next.getTime() > today.getTime()) {
      notify("تنبيه", "لا يمكن اختيار تاريخ في المستقبل");
      return;
    }
    setTouched(true);
    setSelectedDate(next);
  };

  const handleSave = async () => {
    if (!user) {
      notify("تنبيه", "يجب تسجيل الدخول أولًا");
      return;
    }
    if (!selectedDate) {
      notify("تنبيه", "انتظرِ تحميل التاريخ الحالي ثم عدّليه");
      return;
    }
    if (currentWeek > 42) {
      notify(
        "تاريخ غير صالح",
        `تاريخ آخر دورة يفيد بأنكِ في الأسبوع ${currentWeek}، وهو خارج المدة المعتادة. اختاري تاريخًا أحدث.`,
      );
      return;
    }

    setSaving(true);
    try {
      await updateProfile({
        lmp_date: formatLocalDate(activeDate),
        edd: formatLocalDate(edd),
        current_week: currentWeek,
      });
      notify("تم الحفظ", `تم تحديث آخر دورة. أنتِ الآن في الأسبوع ${currentWeek}`);
      navigation.goBack();
    } catch (e: any) {
      notify("خطأ", e?.message || "تعذر حفظ التاريخ. حاولي مرة أخرى");
    } finally {
      setSaving(false);
    }
  };

  return (
    <PageTemplate
      title="تعديل تاريخ آخر دورة شهرية"
      subtitle="حدّثي التاريخ ليعاد حساب أسبوع الحمل وموعد الولادة"
      kicker="نَبضة"
      onBack={() => navigation.goBack()}
    >
      <View style={styles.iconContainer}>
        <View style={styles.iconCircle}>
          <Text style={styles.iconText}>📅</Text>
        </View>
      </View>

      {profileLoading && !selectedDate ? (
        <ActivityIndicator color={theme.colors.primary} style={{ marginVertical: 24 }} />
      ) : null}

      <View style={styles.dateContainer}>
        <Text style={styles.dateLabel}>تاريخ أول يوم من آخر دورة</Text>

        {Platform.OS === "web" ? (
          <View style={styles.datePickerContainer}>
            {React.createElement("input", {
              type: "date",
              value: formatLocalDate(activeDate),
              max: formatLocalDate(new Date()),
              onChange: (e: any) => applyDateString(e?.target?.value || ""),
              style: {
                width: "100%",
                boxSizing: "border-box",
                borderRadius: 14,
                border: `1px solid ${theme.colors.cardBorder}`,
                background: theme.colors.background,
                padding: "14px 16px",
                fontSize: 18,
                fontWeight: 700,
                color: theme.colors.textPrimary,
                textAlign: "center",
                direction: "ltr",
              },
            })}
            <Text style={styles.hint}>
              اضغطي على الحقل لاختيار التاريخ من التقويم
            </Text>
          </View>
        ) : (
          <View style={styles.datePickerContainer}>
            {DateTimePicker ? (
              <DateTimePicker
                value={activeDate}
                mode="date"
                display="spinner"
                onChange={(_: any, date?: Date) => {
                  if (!date) return;
                  setTouched(true);
                  setSelectedDate(date);
                }}
                maximumDate={new Date()}
                textColor={theme.colors.textPrimary}
              />
            ) : null}
          </View>
        )}

        {currentWeek > 42 ? (
          <View style={styles.warnBox}>
            <Text style={styles.warnTitle}>تاريخ غير صالح</Text>
            <Text style={styles.warnTxt}>
              أنتِ في الأسبوع {currentWeek} — يتجاوز المدة المعتادة. اختاري تاريخًا أقرب.
            </Text>
          </View>
        ) : null}

        <View style={styles.previewBox}>
          <Text style={styles.previewMain}>
            تاريخ الولادة المتوقع: {edd.toLocaleDateString("ar-EG")}
          </Text>
          <Text style={styles.previewSub}>أنتِ في الأسبوع {currentWeek} من الحمل</Text>
          <Text style={styles.previewSub}>باقي {daysLeft} يومًا للولادة</Text>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.infoText}>
            سنستخدم هذا التاريخ لحساب عمر الحمل وموعد الولادة المتوقع، وسيظهر التحديث فورًا في
            لوحة المتابعة.
          </Text>
        </View>
      </View>

      <TouchableOpacity
        style={[styles.button, saving && { opacity: 0.7 }]}
        onPress={handleSave}
        disabled={saving}
        activeOpacity={0.8}
      >
        {saving ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>حفظ التاريخ</Text>
        )}
      </TouchableOpacity>
    </PageTemplate>
  );
}

const styles = StyleSheet.create({
  iconContainer: { alignItems: "center", marginBottom: theme.spacing.xl },
  iconCircle: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: theme.colors.primary,
    justifyContent: "center",
    alignItems: "center",
  },
  iconText: { fontSize: 40 },
  dateContainer: { marginTop: theme.spacing.md },
  datePickerContainer: {
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.cardBorder,
  },
  dateLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.sm,
    textAlign: "right",
  },
  hint: {
    marginTop: 10,
    textAlign: "center",
    color: theme.colors.textSecondary,
    fontSize: 12,
    lineHeight: 18,
  },
  warnBox: {
    backgroundColor: "#FEE2E2",
    borderRadius: 16,
    padding: 16,
    marginTop: 12,
    borderWidth: 1,
    borderColor: "#EF4444",
  },
  warnTitle: {
    fontSize: 16,
    color: "#DC2626",
    fontWeight: "700",
    textAlign: "center",
  },
  warnTxt: {
    fontSize: 14,
    color: "#DC2626",
    textAlign: "center",
    marginTop: 6,
  },
  previewBox: {
    backgroundColor: theme.colors.primaryLight,
    borderRadius: 16,
    padding: 16,
    marginTop: 12,
  },
  previewMain: {
    fontSize: 16,
    color: theme.colors.primary,
    fontWeight: "700",
    textAlign: "center",
  },
  previewSub: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    textAlign: "center",
    marginTop: 6,
  },
  infoBox: {
    backgroundColor: theme.colors.secondaryLight,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    marginTop: theme.spacing.lg,
  },
  infoText: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.secondaryDark,
    textAlign: "right",
    lineHeight: 20,
  },
  button: {
    marginTop: 28,
    backgroundColor: theme.colors.primary,
    paddingVertical: 16,
    borderRadius: theme.borderRadius.xl,
    alignItems: "center",
  },
  buttonText: {
    color: theme.colors.white,
    fontSize: 16,
    fontWeight: "700",
  },
});
