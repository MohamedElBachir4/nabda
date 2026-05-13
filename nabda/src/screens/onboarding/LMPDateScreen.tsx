import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
  Alert,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";
import {
  calculatePregnancyWeek,
  calculateEDD,
} from "../../utils/dateCalculations";
import { useAuth } from "../../hooks/useAuth";

type LMPDateScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  "LMPDate"
>;

interface Props {
  navigation: LMPDateScreenNavigationProp;
}

export default function LMPDateScreen({ navigation }: Props) {
  const { user, updateProfile } = useAuth();
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);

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

    navigation.navigate("PregnancyHistory");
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
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <View style={styles.iconCircle}>
            <Text style={styles.iconText}>📅</Text>
          </View>
        </View>

        <Text style={styles.title}>تاريخ آخر دورة شهرية</Text>
        <Text style={styles.subtitle}>اختاري التاريخ من التقويم الميلادي</Text>

        <View style={styles.dateContainer}>
          <Text style={styles.dateLabel}>اختاري التاريخ</Text>

          <TouchableOpacity
            style={styles.dateButton}
            onPress={() => setShowDatePicker(true)}
            activeOpacity={0.8}
          >
            <Text style={styles.dateText}>{formatDate(selectedDate)}</Text>
            <Text style={styles.calendarIcon}>📅</Text>
          </TouchableOpacity>

          <View style={styles.infoBox}>
            <Text style={styles.infoText}>
              💡 سنستخدم هذا التاريخ لحساب عمر الحمل وموعد الولادة المتوقع
            </Text>
          </View>
        </View>

        {showDatePicker && (
          <DateTimePicker
            value={selectedDate}
            mode="date"
            display="default"
            onChange={onChange}
            maximumDate={new Date()}
          />
        )}
      </View>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.button}
          onPress={handleContinue}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>احسب موعد الولادة</Text>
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
