import React, { useState } from "react";
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  TextInput, 
  ActivityIndicator,
  Alert,
  Platform
} from "react-native";
import { ScrollWrapper } from "../../components/ScrollWrapper";
import { StackNavigationProp } from "@react-navigation/stack";
import { RouteProp } from "@react-navigation/native";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";
import { useAuth } from "../../hooks/useAuth";
import { useMeasurements } from "../../hooks/useMeasurements";
let DateTimePicker: any = null;
if (Platform.OS !== "web") {
  DateTimePicker = require("@react-native-community/datetimepicker").default;
}
import { format } from "date-fns";
import { ar } from "date-fns/locale";

type P = { 
  navigation: StackNavigationProp<RootStackParamList, "AddReading">;
  route: RouteProp<RootStackParamList, "AddReading">;
};

export default function AddReadingScreen({ navigation, route }: P) {
  const { type } = route.params;
  const { user } = useAuth();
  const { addBP, addSugar, addWeight } = useMeasurements(user);

  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [loading, setLoading] = useState(false);
  
  // States for different types
  const [systolic, setSystolic] = useState("");
  const [diastolic, setDiastolic] = useState("");
  const [heartRate, setHeartRate] = useState("");
  
  const [sugarValue, setSugarValue] = useState("");
  const [sugarType, setSugarType] = useState<"fasting" | "postprandial" | "random">("fasting");
  
  const [weight, setWeight] = useState("");
  const [week, setWeek] = useState("");
  
  const [notes, setNotes] = useState("");

  const handleSave = async () => {
    setLoading(true);
    let error;

    try {
      if (type === "bp") {
        if (!systolic || !diastolic) throw new Error("يرجى إدخال الضغط الانقباضي والانبساطي");
        error = await addBP({
          date,
          systolic: parseInt(systolic),
          diastolic: parseInt(diastolic),
          heartRate: heartRate ? parseInt(heartRate) : undefined,
          notes
        });
      } else if (type === "sugar") {
        if (!sugarValue) throw new Error("يرجى إدخال قيمة السكر");
        error = await addSugar({
          date,
          value: parseInt(sugarValue),
          type: sugarType,
          notes
        });
      } else if (type === "weight") {
        if (!weight || !week) throw new Error("يرجى إدخال الوزن والأسبوع");
        error = await addWeight({
          date,
          weight: parseFloat(weight),
          week: parseInt(week),
          notes
        });
      }

      if (error) throw error;
      
      Alert.alert("تم بنجاح", "تم حفظ القراءة بنحو آمن");
      navigation.goBack();
    } catch (e: any) {
      Alert.alert("خطأ", e.message || "حدث خطأ أثناء الحفظ");
    } finally {
      setLoading(false);
    }
  };

  const renderForm = () => {
    if (type === "bp") {
      return (
        <View style={s.form}>
          <Text style={s.label}>الضغط الانقباضي (العالي)</Text>
          <TextInput 
            style={s.input} 
            keyboardType="numeric" 
            placeholder="مثال: 120"
            value={systolic}
            onChangeText={setSystolic}
            textAlign="right"
          />
          <Text style={s.label}>الضغط الانبساطي (الواطي)</Text>
          <TextInput 
            style={s.input} 
            keyboardType="numeric" 
            placeholder="مثال: 80"
            value={diastolic}
            onChangeText={setDiastolic}
            textAlign="right"
          />
          <Text style={s.label}>نبض القلب (اختياري)</Text>
          <TextInput 
            style={s.input} 
            keyboardType="numeric" 
            placeholder="مثال: 75"
            value={heartRate}
            onChangeText={setHeartRate}
            textAlign="right"
          />
        </View>
      );
    } else if (type === "sugar") {
      return (
        <View style={s.form}>
          <Text style={s.label}>قيمة السكر (mg/dL)</Text>
          <TextInput 
            style={s.input} 
            keyboardType="numeric" 
            placeholder="مثال: 95"
            value={sugarValue}
            onChangeText={setSugarValue}
            textAlign="right"
          />
          <Text style={s.label}>وقت القياس</Text>
          <View style={s.typeRow}>
            {(["fasting", "postprandial", "random"] as const).map((t) => (
              <TouchableOpacity
                key={t}
                style={[s.typeBtn, sugarType === t && s.typeBtnActive]}
                onPress={() => setSugarType(t)}
              >
                <Text style={[s.typeText, sugarType === t && s.typeTextActive]}>
                  {t === "fasting" ? "صائم" : t === "postprandial" ? "بعد الأكل" : "عشوائي"}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      );
    } else if (type === "weight") {
      return (
        <View style={s.form}>
          <Text style={s.label}>الوزن الحالي (كجم)</Text>
          <TextInput 
            style={s.input} 
            keyboardType="decimal-pad" 
            placeholder="مثال: 68.5"
            value={weight}
            onChangeText={setWeight}
            textAlign="right"
          />
          <Text style={s.label}>أسبوع الحمل</Text>
          <TextInput 
            style={s.input} 
            keyboardType="numeric" 
            placeholder="مثال: 22"
            value={week}
            onChangeText={setWeek}
            textAlign="right"
          />
        </View>
      );
    }
  };

  const getTitle = () => {
    if (type === "bp") return "إضافة قياس الضغط";
    if (type === "sugar") return "إضافة قياس السكر";
    return "إضافة قياس الوزن";
  };

  return (
    <View style={s.container}>
      <View style={s.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={s.backTxt}>إغلاق</Text>
        </TouchableOpacity>
        <Text style={s.title}>{getTitle()}</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollWrapper contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>
        <Text style={s.label}>التاريخ والوقت</Text>
        <TouchableOpacity style={s.input} onPress={() => setShowDatePicker(true)}>
          <Text style={{ textAlign: "right", color: theme.colors.textPrimary }}>
            {format(date, "PPPP p", { locale: ar })}
          </Text>
        </TouchableOpacity>

        {showDatePicker && (
          <DateTimePicker
            value={date}
            mode="datetime"
            display="default"
            onChange={(event, selectedDate) => {
              setShowDatePicker(false);
              if (selectedDate) setDate(selectedDate);
            }}
          />
        )}

        {renderForm()}

        <Text style={s.label}>ملاحظات إضافية</Text>
        <TextInput 
          style={[s.input, { height: 100, textAlignVertical: "top" }]} 
          multiline 
          placeholder="أي أحاسيس أو ملاحظات..."
          value={notes}
          onChangeText={setNotes}
          textAlign="right"
        />

        <TouchableOpacity 
          style={[s.saveBtn, loading && s.saveBtnDisabled]} 
          onPress={handleSave}
          disabled={loading}
        >
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={s.saveBtnText}>حفظ القراءة</Text>}
        </TouchableOpacity>
      </ScrollWrapper>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background, paddingTop: 64 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 24, marginBottom: 24 },
  backTxt: { color: theme.colors.primary, fontSize: 16 },
  title: { fontSize: 20, fontWeight: "bold", color: theme.colors.textPrimary },
  content: { padding: 24 },
  label: { fontSize: 14, color: theme.colors.textSecondary, marginBottom: 8, textAlign: "right", fontWeight: "600" },
  input: { 
    backgroundColor: theme.colors.white, 
    borderRadius: 12, 
    padding: 16, 
    fontSize: 16, 
    color: theme.colors.textPrimary, 
    marginBottom: 20,
    borderWidth: 1,
    borderColor: theme.colors.cardBorder,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  form: { marginBottom: 0 },
  typeRow: { flexDirection: "row", gap: 8, marginBottom: 20 },
  typeBtn: { flex: 1, paddingVertical: 12, borderRadius: 12, backgroundColor: theme.colors.white, borderWidth: 1, borderColor: theme.colors.cardBorder, alignItems: "center" },
  typeBtnActive: { backgroundColor: theme.colors.primary, borderColor: theme.colors.primary },
  typeText: { fontSize: 13, color: theme.colors.textSecondary, fontWeight: "500" },
  typeTextActive: { color: "white", fontWeight: "bold" },
  saveBtn: { backgroundColor: theme.colors.primary, borderRadius: 12, paddingVertical: 18, alignItems: "center", marginTop: 20, shadowColor: theme.colors.primary, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8, elevation: 4 },
  saveBtnDisabled: { opacity: 0.6 },
  saveBtnText: { color: "white", fontSize: 18, fontWeight: "bold" },
});
