import React, { useState } from "react";
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  TextInput, 
  ActivityIndicator,
  Alert,
  Image,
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
import * as ImagePicker from "expo-image-picker";

type P = { navigation: StackNavigationProp<RootStackParamList, "AddUltrasound"> };

export default function AddUltrasoundScreen({ navigation }: P) {
  const { user } = useAuth();
  const { addUltrasound } = useMeasurements(user);

  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [loading, setLoading] = useState(false);

  const [week, setWeek] = useState("");
  const [notes, setNotes] = useState("");
  const [imageUri, setImageUri] = useState<string | undefined>(undefined);

  const handlePickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 0.8,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  const handleSave = async () => {
    if (!week || !imageUri) {
      Alert.alert("تنبيه", "يرجى إدخال الأسبوع واختيار صورة الإيكو");
      return;
    }
    setLoading(true);
    try {
      const error = await addUltrasound({
        date,
        week: parseInt(week),
        imageUri,
        notes
      });
      if (error) throw error;
      Alert.alert("تم بنجاح", "تم حفظ صورة الإيكو بنجاح");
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
        <Text style={s.title}>إضافة صورة إيكو</Text>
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

        <Text style={s.label}>أسبوع الحمل</Text>
        <TextInput 
          style={s.input} 
          keyboardType="numeric" 
          placeholder="مثال: 12" 
          value={week} 
          onChangeText={setWeek} 
          textAlign="right"
        />

        <Text style={s.label}>صورة الإيكو</Text>
        <TouchableOpacity style={s.imageBox} onPress={handlePickImage}>
          {imageUri ? (
            <Image source={{ uri: imageUri }} style={s.preview} />
          ) : (
            <Text style={s.imagePlaceholder}>اضغطي لاختيار صورة 📸</Text>
          )}
        </TouchableOpacity>

        <Text style={s.label}>ملاحظات (اختياري)</Text>
        <TextInput 
          style={[s.input, { height: 80, textAlignVertical: "top" }]} 
          multiline 
          placeholder="مشاعرك أو ملاحظات الطبيب..." 
          value={notes} 
          onChangeText={setNotes} 
          textAlign="right"
        />

        <TouchableOpacity 
          style={[s.saveBtn, loading && s.saveBtnDisabled]} 
          onPress={handleSave} 
          disabled={loading}
        >
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={s.saveBtnText}>حفظ في المعرض</Text>}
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
  imageBox: { 
    backgroundColor: theme.colors.white, 
    borderRadius: 12, 
    height: 250, 
    justifyContent: "center", 
    alignItems: "center", 
    marginBottom: 24, 
    borderWidth: 1, 
    borderColor: theme.colors.cardBorder, 
    overflow: "hidden" 
  },
  preview: { width: "100%", height: "100%" },
  imagePlaceholder: { color: theme.colors.textLight, fontSize: 16 },
  saveBtn: { 
    backgroundColor: theme.colors.primary, 
    borderRadius: 12, 
    paddingVertical: 18, 
    alignItems: "center",
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4
  },
  saveBtnDisabled: { opacity: 0.6 },
  saveBtnText: { color: "white", fontSize: 18, fontWeight: "bold" },
});
