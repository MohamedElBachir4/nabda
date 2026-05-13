declare var require: any;

import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
  Alert,
  ScrollView,
  Dimensions,
} from "react-native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";
import {
  calculatePregnancyWeek,
  calculateEDD,
} from "../../utils/dateCalculations";
import { useAuth } from "../../hooks/useAuth";
import { useProfile } from "../../hooks/useProfile";
import { ScrollWrapper } from "../../components/ScrollWrapper";

let DateTimePicker: any = null;
if (Platform.OS !== "web") {
  DateTimePicker = require("@react-native-community/datetimepicker").default;
}

const { width } = Dimensions.get("window");

type LMPDateScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  "LMPDate"
>;

interface Props {
  navigation: LMPDateScreenNavigationProp;
}

export default function LMPDateScreen({ navigation }: Props) {
  const { user, updateProfile } = useAuth();
  const { profile } = useProfile(user);
  const [selectedDate, setSelectedDate] = useState<Date>(
    profile?.lmp_date ? new Date(profile.lmp_date) : new Date()
  );
  const [showDatePicker, setShowDatePicker] = useState(false);

  const currentWeek = calculatePregnancyWeek(selectedDate);

  const onChange = (event: any, date?: Date) => {
    setShowDatePicker(Platform.OS === 'ios');
    if (date) {
      setSelectedDate(date);
    }
  };

  const handleContinue = async () => {
    const week = calculatePregnancyWeek(selectedDate);
    const edd = calculateEDD(selectedDate);

    // Validate that pregnancy week is within normal range (1-40 weeks)
    if (week > 40) {
      Alert.alert(
        "تاريخ غير صالح",
        "تاريخ آخر دورة شهرية المدخل يفيد بأنكِ في الأسبوع " + week + " من الحمل، وهو يتجاوز المدة الطبيعية (40 أسبوع). الرجاء اختيار تاريخ صحيح."
      );
      return;
    }

    // Save to profile
    await updateProfile({
      lmp_date: selectedDate.toISOString().split("T")[0],
      edd: edd.toISOString().split("T")[0],
      current_week: week,
    });

    navigation.goBack();
  };

  const formatDate = (date: Date): string => {
    return new Intl.DateTimeFormat("ar-SA", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(date);
  };

  return (
    <View style={styles.container}>
      <ScrollWrapper style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.iconContainer}>
          <View style={styles.iconCircle}>
            <Text style={styles.iconText}>📅</Text>
          </View>
        </View>

        <Text style={styles.title}>تعديل تاريخ آخر دورة شهرية</Text>
        <Text style={styles.subtitle}>اختاري التاريخ من التقويم الميلادي</Text>

        <View style={styles.dateContainer}>
          <Text style={styles.dateLabel}>اختاري التاريخ</Text>

          {Platform.OS === "web" ? (
            <View style={styles.datePickerContainer}>
              <Text style={{ fontSize: 14, color: theme.colors.textSecondary, textAlign: "right", marginBottom: 8, paddingHorizontal: 16, paddingTop: 12 }}>اختاري تاريخ آخر دورة شهرية:</Text>
              <View style={{ flexDirection: "row", justifyContent: "center", gap: 8, padding: 12 }}>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 12, color: theme.colors.textSecondary, textAlign: "center", marginBottom: 4 }}>اليوم</Text>
                  <ScrollView style={{ height: 120, backgroundColor: theme.colors.background, borderRadius: 12 }} showsVerticalScrollIndicator={false}>
                    {Array.from({ length: 31 }, (_: any, i: number) => i + 1).map((d: number) => (
                      <TouchableOpacity key={d} onPress={() => { const nd = new Date(selectedDate); nd.setDate(d); setSelectedDate(nd); }} style={{ paddingVertical: 8, backgroundColor: selectedDate.getDate() === d ? theme.colors.primary : "transparent", borderRadius: 8, marginVertical: 1 }}>
                        <Text style={{ textAlign: "center", fontSize: 16, color: selectedDate.getDate() === d ? "white" : theme.colors.textPrimary, fontWeight: selectedDate.getDate() === d ? "bold" : "normal" }}>{d}</Text>
                      </TouchableOpacity>
                    ))}
                  </ScrollView>
                </View>
                <View style={{ flex: 1.3 }}>
                  <Text style={{ fontSize: 12, color: theme.colors.textSecondary, textAlign: "center", marginBottom: 4 }}>الشهر</Text>
                  <ScrollView style={{ height: 120, backgroundColor: theme.colors.background, borderRadius: 12 }} showsVerticalScrollIndicator={false}>
                    {["جانفي","فيفري","مارس","أفريل","ماي","جوان","جويلية","أوت","سبتمبر","أكتوبر","نوفمبر","ديسمبر"].map((m, i) => (
                      <TouchableOpacity key={i} onPress={() => { const nd = new Date(selectedDate); nd.setMonth(i); setSelectedDate(nd); }} style={{ paddingVertical: 8, backgroundColor: selectedDate.getMonth() === i ? theme.colors.primary : "transparent", borderRadius: 8, marginVertical: 1 }}>
                        <Text style={{ textAlign: "center", fontSize: 14, color: selectedDate.getMonth() === i ? "white" : theme.colors.textPrimary, fontWeight: selectedDate.getMonth() === i ? "bold" : "normal" }}>{m}</Text>
                      </TouchableOpacity>
                    ))}
                  </ScrollView>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 12, color: theme.colors.textSecondary, textAlign: "center", marginBottom: 4 }}>السنة</Text>
                  <ScrollView style={{ height: 120, backgroundColor: theme.colors.background, borderRadius: 12 }} showsVerticalScrollIndicator={false}>
                    {[2024, 2025, 2026].map(y => (
                      <TouchableOpacity key={y} onPress={() => { const nd = new Date(selectedDate); nd.setFullYear(y); setSelectedDate(nd); }} style={{ paddingVertical: 8, backgroundColor: selectedDate.getFullYear() === y ? theme.colors.primary : "transparent", borderRadius: 8, marginVertical: 1 }}>
                        <Text style={{ textAlign: "center", fontSize: 16, color: selectedDate.getFullYear() === y ? "white" : theme.colors.textPrimary, fontWeight: selectedDate.getFullYear() === y ? "bold" : "normal" }}>{y}</Text>
                      </TouchableOpacity>
                    ))}
                  </ScrollView>
                </View>
              </View>
            </View>
          ) : (
            <View style={styles.datePickerContainer}>
              {DateTimePicker && (
                <DateTimePicker
                  value={selectedDate}
                  mode="date"
                  display="spinner"
                  onChange={(_: any, date?: Date) => date && setSelectedDate(date)}
                  maximumDate={new Date()}
                  textColor={theme.colors.textPrimary}
                />
              )}
            </View>
          )}

          {currentWeek > 40 && (
            <View style={{ backgroundColor: "#FEE2E2", borderRadius: 16, padding: 16, marginTop: 12, borderWidth: 1, borderColor: "#EF4444" }}>
              <Text style={{ fontSize: 16, color: "#DC2626", fontWeight: "bold", textAlign: "center" }}>
                ⚠️ تاريخ غير صالح
              </Text>
              <Text style={{ fontSize: 14, color: "#DC2626", textAlign: "center", marginTop: 6 }}>
                أنتِ في الأسبوع {currentWeek} من الحمل، وهو يتجاوز المدة الطبيعية (40 أسبوع). الرجاء اختيار تاريخ صحيح.
              </Text>
            </View>
          )}

          <View style={{ backgroundColor: theme.colors.primaryLight, borderRadius: 16, padding: 16, marginTop: 12 }}>
            <Text style={{ fontSize: 16, color: theme.colors.primary, fontWeight: "bold", textAlign: "center" }}>
              تاريخ الولادة المتوقع: {calculateEDD(selectedDate).toLocaleDateString("ar-EG")}
            </Text>
            <Text style={{ fontSize: 14, color: theme.colors.textSecondary, textAlign: "center", marginTop: 6 }}>
              أنتِ في الأسبوع {currentWeek} من الحمل
            </Text>
            <Text style={{ fontSize: 14, color: theme.colors.textSecondary, textAlign: "center", marginTop: 4 }}>
              باقي {Math.max(0, 280 - Math.floor((new Date().getTime() - selectedDate.getTime()) / (1000 * 60 * 60 * 24)))} يومًا للولادة
            </Text>
          </View>

          <View style={styles.infoBox}>
            <Text style={styles.infoText}>
              💡 سنستخدم هذا التاريخ لحساب عمر الحمل وموعد الولادة المتوقع
            </Text>
          </View>
        </View>
      </ScrollWrapper>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.button}
          onPress={handleContinue}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>حفظ التاريخ</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.6}
        >
          <View style={{flexDirection:"row-reverse",alignItems:"center",backgroundColor:"#ffffff",paddingHorizontal:16,paddingVertical:10,borderRadius:24,shadowColor:"#E8889A",shadowOffset:{width:0,height:4},shadowOpacity:0.12,shadowRadius:12,elevation:4,alignSelf:"flex-start"}}><Text style={{fontSize:18,color:"#E8889A",marginLeft:8}}>❯</Text><Text style={{fontSize:15,fontWeight:"700",color:"#4B5563"}}>رجوع</Text></View>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: theme.spacing.xl,
    paddingTop: theme.spacing["3xl"],
  },
  iconContainer: {
    alignItems: "center",
    marginBottom: theme.spacing.xl,
  },
  iconCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: theme.colors.primary,
    justifyContent: "center",
    alignItems: "center",
  },
  iconText: {
    fontSize: 50,
  },
  title: {
    fontSize: theme.fontSize["3xl"],
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.textPrimary,
    textAlign: "center",
    marginBottom: theme.spacing.sm,
  },
  subtitle: {
    fontSize: theme.fontSize.base,
    color: theme.colors.textSecondary,
    textAlign: "center",
    marginBottom: theme.spacing["2xl"],
  },
  dateContainer: {
    marginTop: theme.spacing.xl,
  },
  datePickerContainer: {
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    ...theme.shadows.sm,
  },
  dateLabel: {
    fontSize: theme.fontSize.base,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.sm,
    textAlign: "right",
  },
  dateButton: {
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.lg,
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    ...theme.shadows.sm,
  },
  dateText: {
    fontSize: theme.fontSize.base,
    color: theme.colors.textPrimary,
  },
  calendarIcon: {
    fontSize: 24,
  },
  infoBox: {
    backgroundColor: theme.colors.primaryLight,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    marginTop: theme.spacing.lg,
  },
  infoText: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textPrimary,
    textAlign: "right",
    lineHeight: 20,
  },
  footer: {
    padding: theme.spacing.xl,
  },
  button: {
    backgroundColor: theme.colors.primary,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.borderRadius.xl,
    alignItems: "center",
    marginBottom: theme.spacing.md,
    ...theme.shadows.md,
  },
  buttonText: {
    color: theme.colors.white,
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.semiBold,
  },
  backButton: {
    paddingVertical: theme.spacing.sm,
    alignItems: "center",
  },
  backText: {
    color: theme.colors.textSecondary,
    fontSize: theme.fontSize.base,
  },
});
