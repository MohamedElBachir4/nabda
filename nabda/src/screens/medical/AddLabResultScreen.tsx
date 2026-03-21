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
import * as DocumentPicker from "expo-document-picker";

type P = { navigation: StackNavigationProp<RootStackParamList, "AddLabResult"> };

export default function AddLabResultScreen({ navigation }: P) {
  const { user } = useAuth();
  const { addLabResult } = useMeasurements(user);

  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [loading, setLoading] = useState(false);

  const [testName, setTestName] = useState("");
  const [category, setCategory] = useState<"blood" | "urine" | "ultrasound" | "other">("blood");
  const [results, setResults] = useState("");
  const [doctorNotes, setDoctorNotes] = useState("");
  const [fileUri, setFileUri] = useState<string | undefined>(undefined);
  const [fileName, setFileName] = useState<string | undefined>(undefined);

  const handlePickFile = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ["image/*", "application/pdf"],
      });
      if (!result.canceled) {
        setFileUri(result.assets[0].uri);
        setFileName(result.assets[0].name);
      }
    } catch (e) {
      Alert.alert("خطأ", "فشل في اختيار الملف");
    }
  };

  const handleSave = async () => {
    if (!testName || !results) {
      Alert.alert("تنبيه", "يرجى إدخال اسم التحليل والنتيجة");
      return;
    }
    setLoading(true);
    try {
      const error = await addLabResult({
        date,
        testName,
        category,
        results,
        doctorNotes,
        fileUri
      });
      if (error) throw error;
      Alert.alert("تم بنجاح", "تم حفظ التحليل بنجاح");
      navigation.goBack();
    } catch (e: any) {
      Alert.alert("خطأ", e.message || "فشل الحفظ");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={s.container}>
      <View style={s.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={s.backTxt}>إغلاق</Text>
        </TouchableOpacity>
        <Text style={s.title}>إضافة نتائج تحاليل</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollWrapper contentContainerStyle={s.content}>
        <Text style={s.label}>التاريخ</Text>
        <TouchableOpacity style={s.input} onPress={() => setShowDatePicker(true)}>
          <Text style={{ textAlign: "right", color: theme.colors.textPrimary }}>
            {format(date, "PPPP", { locale: ar })}
          </Text>
        </TouchableOpacity>

        {showDatePicker && (
          <DateTimePicker
            value={date}
            mode="date"
            onChange={(e, d) => { setShowDatePicker(false); if(d) setDate(d); }}
          />
        )}

        <Text style={s.label}>اسم التحليل / الفحص</Text>
        <TextInput 
          style={s.input} 
          placeholder="مثال: تحليل دم شامل" 
          value={testName} 
          onChangeText={setTestName} 
          textAlign="right"
        />

        <Text style={s.label}>النوع</Text>
        <View style={s.typeRow}>
          {(["blood", "urine", "other"] as const).map(c => (
            <TouchableOpacity 
              key={c} 
              style={[s.typeBtn, category === c && s.typeBtnActive]} 
              onPress={() => setCategory(c)}
            >
              <Text style={[s.typeText, category === c && s.typeTextActive]}>
                {c === "blood" ? "دم" : c === "urine" ? "بول" : "آخر"}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={s.label}>النتيجة / ملخص</Text>
        <TextInput 
          style={[s.input, { height: 80 }]} 
          multiline 
          placeholder="اكتبي ملخص النتيجة..." 
          value={results} 
          onChangeText={setResults} 
          textAlign="right"
        />

        <Text style={s.label}>ملاحظات الطبيب</Text>
        <TextInput 
          style={[s.input, { height: 80 }]} 
          multiline 
          placeholder="أي توجيهات من الطبيب..." 
          value={doctorNotes} 
          onChangeText={setDoctorNotes} 
          textAlign="right"
        />

        <Text style={s.label}>رفع ملف (صورة أو PDF)</Text>
        <TouchableOpacity style={s.fileBtn} onPress={handlePickFile}>
          <Text style={s.fileBtnText}>{fileName || "اختيار ملف 📄"}</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[s.saveBtn, loading && s.saveBtnDisabled]} 
          onPress={handleSave} 
          disabled={loading}
        >
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={s.saveBtnText}>حفظ</Text>}
        </TouchableOpacity>
      </ScrollWrapper>
    </View>
  );
}

const s = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: theme.colors.background, 
    paddingTop: 64,
    ...(Platform.OS === "web" ? { height: "100%" as any } : {}),
  },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 24, marginBottom: 16 },
  backTxt: { color: theme.colors.primary, fontSize: 16 },
  title: { fontSize: 20, fontWeight: "bold", color: theme.colors.textPrimary },
  content: { padding: 24, paddingBottom: 60 },
  label: { fontSize: 14, color: theme.colors.textSecondary, marginBottom: 8, textAlign: "right", fontWeight: "600" },
  input: { 
    backgroundColor: theme.colors.white, 
    borderRadius: 12, 
    padding: 16, 
    fontSize: 16, 
    color: theme.colors.textPrimary,
    marginBottom: 20, 
    borderWidth: 1, 
    borderColor: theme.colors.cardBorder 
  },
  typeRow: { flexDirection: "row", gap: 8, marginBottom: 20 },
  typeBtn: { flex: 1, paddingVertical: 12, borderRadius: 12, backgroundColor: theme.colors.white, borderWidth: 1, borderColor: theme.colors.cardBorder, alignItems: "center" },
  typeBtnActive: { backgroundColor: theme.colors.primary, borderColor: theme.colors.primary },
  typeText: { fontSize: 13, color: theme.colors.textSecondary },
  typeTextActive: { color: "white", fontWeight: "bold" },
  fileBtn: { backgroundColor: theme.colors.primaryLight, padding: 16, borderRadius: 12, alignItems: "center", marginBottom: 24, borderStyle: "dashed", borderWidth: 1, borderColor: theme.colors.primary },
  fileBtnText: { color: theme.colors.primary, fontWeight: "600" },
  saveBtn: { backgroundColor: theme.colors.primary, borderRadius: 12, paddingVertical: 18, alignItems: "center" },
  saveBtnDisabled: { opacity: 0.6 },
  saveBtnText: { color: "white", fontSize: 18, fontWeight: "bold" },
});
