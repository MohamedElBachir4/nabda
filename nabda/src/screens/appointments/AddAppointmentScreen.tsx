declare var require: any;

import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, TextInput, Alert, ActivityIndicator, Platform } from "react-native";
import { ScrollWrapper } from "../../components/ScrollWrapper";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";
import { useAppointments } from "../../hooks/useAppointments";
import { useAuth } from "../../hooks/useAuth";
import { format } from "date-fns";
import { ar } from "date-fns/locale";

let DateTimePicker: any = null;
if (Platform.OS !== "web") {
  DateTimePicker = require("@react-native-community/datetimepicker").default;
}

type P = { navigation: StackNavigationProp<RootStackParamList, "AddAppointment"> };
type ApptType = "visit" | "test" | "medication" | "vaccine";

export default function AddAppointmentScreen({ navigation }: P) {
  const { user } = useAuth();
  const { addAppointment } = useAppointments(user);
  
  const [title, setTitle] = useState("");
  const [type, setType] = useState<ApptType>("visit");
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const TYPE_OPTIONS: { key: ApptType; label: string; icon: string }[] = [
    { key: "visit", label: "زيارة طبية", icon: "🩺" },
    { key: "test", label: "تحليل", icon: "🧪" },
    { key: "medication", label: "دواء", icon: "💊" },
    { key: "vaccine", label: "تطعيم", icon: "💉" },
  ];

  const handleSave = async () => {
    if (!title.trim()) { Alert.alert("تنبيه", "أضيفي عنوانًا للموعد"); return; }
    
    setLoading(true);
    try {
      await addAppointment({
        title,
        type,
        date: date.toISOString(),
        description: description.trim() || null,
        completed: false,
      });
      Alert.alert("✅ تم الحفظ", `تمت إضافة موعد "${title}" بنجاح`);
      navigation.goBack();
    } catch (e) {
      Alert.alert("خطأ", "فشل حفظ الموعد. يرجى المحاولة لاحقًا");
    } finally {
      setLoading(false);
    }
  };

  const onDateChange = (event: any, selectedDate?: Date) => {
    setShowDatePicker(Platform.OS === "ios");
    if (selectedDate) {
      const newDate = new Date(date);
      newDate.setFullYear(selectedDate.getFullYear());
      newDate.setMonth(selectedDate.getMonth());
      newDate.setDate(selectedDate.getDate());
      setDate(newDate);
    }
  };

  const onTimeChange = (event: any, selectedTime?: Date) => {
    setShowTimePicker(Platform.OS === "ios");
    if (selectedTime) {
      const newDate = new Date(date);
      newDate.setHours(selectedTime.getHours());
      newDate.setMinutes(selectedTime.getMinutes());
      setDate(newDate);
    }
  };

  return (
    <View style={s.container}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={s.back}>
        <View style={{flexDirection:"row-reverse",alignItems:"center",backgroundColor:"#ffffff",paddingHorizontal:16,paddingVertical:10,borderRadius:24,shadowColor:"#E8889A",shadowOffset:{width:0,height:4},shadowOpacity:0.12,shadowRadius:12,elevation:4,alignSelf:"flex-start"}}><Text style={{fontSize:18,color:"#E8889A",marginLeft:8}}>❯</Text><Text style={{fontSize:15,fontWeight:"700",color:"#4B5563"}}>رجوع</Text></View>
      </TouchableOpacity>
      <ScrollWrapper contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>
        <Text style={s.title}>إضافة موعد جديد 📅</Text>

        <Text style={s.label}>عنوان الموعد</Text>
        <TextInput 
          style={s.input} 
          placeholder="مثال: زيارة الدكتورة سارة" 
          value={title} 
          onChangeText={setTitle} 
          textAlign="right" 
          placeholderTextColor={theme.colors.textLight} 
        />

        <Text style={s.label}>نوع الموعد</Text>
        <View style={s.typeGrid}>
          {TYPE_OPTIONS.map((opt) => (
            <TouchableOpacity 
              key={opt.key} 
              style={[s.typeCard, type === opt.key && s.typeCardActive]} 
              onPress={() => setType(opt.key)}
            >
              <Text style={s.typeIcon}>{opt.icon}</Text>
              <Text style={[s.typeLabel, type === opt.key && s.typeLabelActive]}>{opt.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={s.label}>التوقيـت</Text>
        {Platform.OS === "web" ? (
          <View>
            <View style={s.dateTimeRow}>
              <TouchableOpacity style={s.dateTimeBtn} onPress={() => setShowDatePicker(!showDatePicker)}>
                <Text style={s.dateTimeTxt}>{format(date, "yyyy/MM/dd")}</Text>
                <Text style={s.dateTimeLabel}>التاريخ</Text>
              </TouchableOpacity>
              <TouchableOpacity style={s.dateTimeBtn} onPress={() => setShowTimePicker(!showTimePicker)}>
                <Text style={s.dateTimeTxt}>{format(date, "HH:mm")}</Text>
                <Text style={s.dateTimeLabel}>الوقت</Text>
              </TouchableOpacity>
            </View>
            {showDatePicker && (
              <View style={{ backgroundColor: "#fff", borderRadius: 12, padding: 12, marginTop: 8, borderWidth: 1, borderColor: "#eee" }}>
                <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 8 }}>
                  <TouchableOpacity onPress={() => { const nd = new Date(date); nd.setMonth(nd.getMonth() - 1); setDate(nd); }}>
                    <Text style={{ fontSize: 20, padding: 8 }}>◀</Text>
                  </TouchableOpacity>
                  <Text style={{ fontSize: 16, fontWeight: "bold", alignSelf: "center" }}>{format(date, "MMMM yyyy", { locale: ar })}</Text>
                  <TouchableOpacity onPress={() => { const nd = new Date(date); nd.setMonth(nd.getMonth() + 1); setDate(nd); }}>
                    <Text style={{ fontSize: 20, padding: 8 }}>▶</Text>
                  </TouchableOpacity>
                </View>
                <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 4 }}>
                  {Array.from({ length: 31 }, (_, i) => i + 1).map(d => (
                    <TouchableOpacity key={d} onPress={() => { const nd = new Date(date); nd.setDate(d); setDate(nd); setShowDatePicker(false); }} style={{ width: 38, height: 38, justifyContent: "center", alignItems: "center", borderRadius: 19, backgroundColor: date.getDate() === d ? "#E8889A" : "transparent" }}>
                      <Text style={{ color: date.getDate() === d ? "#fff" : "#333", fontWeight: date.getDate() === d ? "bold" : "normal" }}>{d}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            )}
            {showTimePicker && (
              <View style={{ backgroundColor: "#fff", borderRadius: 12, padding: 12, marginTop: 8, borderWidth: 1, borderColor: "#eee" }}>
                <View style={{ flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 12 }}>
                  <View style={{ alignItems: "center" }}>
                    <TouchableOpacity onPress={() => { const nd = new Date(date); nd.setHours(nd.getHours() + 1); setDate(nd); }}><Text style={{ fontSize: 24 }}>▲</Text></TouchableOpacity>
                    <Text style={{ fontSize: 28, fontWeight: "bold", marginVertical: 8 }}>{format(date, "HH")}</Text>
                    <TouchableOpacity onPress={() => { const nd = new Date(date); nd.setHours(nd.getHours() - 1); setDate(nd); }}><Text style={{ fontSize: 24 }}>▼</Text></TouchableOpacity>
                  </View>
                  <Text style={{ fontSize: 28, fontWeight: "bold" }}>:</Text>
                  <View style={{ alignItems: "center" }}>
                    <TouchableOpacity onPress={() => { const nd = new Date(date); nd.setMinutes(nd.getMinutes() + 15); setDate(nd); }}><Text style={{ fontSize: 24 }}>▲</Text></TouchableOpacity>
                    <Text style={{ fontSize: 28, fontWeight: "bold", marginVertical: 8 }}>{format(date, "mm")}</Text>
                    <TouchableOpacity onPress={() => { const nd = new Date(date); nd.setMinutes(nd.getMinutes() - 15); setDate(nd); }}><Text style={{ fontSize: 24 }}>▼</Text></TouchableOpacity>
                  </View>
                </View>
                <TouchableOpacity onPress={() => setShowTimePicker(false)} style={{ alignSelf: "center", marginTop: 12, backgroundColor: "#E8889A", borderRadius: 8, paddingHorizontal: 20, paddingVertical: 8 }}>
                  <Text style={{ color: "#fff", fontWeight: "bold" }}>تأكيد</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        ) : (
          <>
            <View style={s.dateTimeRow}>
              <TouchableOpacity style={s.dateTimeBtn} onPress={() => setShowDatePicker(true)}>
                <Text style={s.dateTimeTxt}>{format(date, "yyyy/MM/dd")}</Text>
                <Text style={s.dateTimeLabel}>التاريخ</Text>
              </TouchableOpacity>
              <TouchableOpacity style={s.dateTimeBtn} onPress={() => setShowTimePicker(true)}>
                <Text style={s.dateTimeTxt}>{format(date, "HH:mm")}</Text>
                <Text style={s.dateTimeLabel}>الوقت</Text>
              </TouchableOpacity>
            </View>

            {showDatePicker && DateTimePicker && (
              <DateTimePicker value={date} mode="date" display="default" onChange={onDateChange} />
            )}
            {showTimePicker && DateTimePicker && (
              <DateTimePicker value={date} mode="time" display="default" onChange={onTimeChange} />
            )}
          </>
        )}

        <Text style={s.label}>ملاحظات إضافية (اختياري)</Text>
        <TextInput 
          style={[s.input, { height: 100, textAlignVertical: "top" }]} 
          placeholder="أي تفاصيل أخرى..." 
          value={description} 
          onChangeText={setDescription} 
          textAlign="right" 
          multiline
          placeholderTextColor={theme.colors.textLight} 
        />

        <TouchableOpacity 
          style={[s.saveBtn, loading && { opacity: 0.7 }]} 
          onPress={handleSave}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text style={s.saveTxt}>💾 حفظ الموعد</Text>
          )}
        </TouchableOpacity>
        <View style={{ height: 60 }} />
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
  back: { paddingHorizontal: 32, marginBottom: 8 },
  backTxt: { fontSize: 13, color: theme.colors.textSecondary },
  content: { padding: 32 },
  title: { fontSize: 22, fontWeight: "700", color: theme.colors.textPrimary, textAlign: "right", marginBottom: 24 },
  label: { fontSize: 14, fontWeight: "600", color: theme.colors.textSecondary, textAlign: "right", marginBottom: 8, marginTop: 18 },
  input: { backgroundColor: theme.colors.white, borderRadius: 16, borderWidth: 0.5, borderColor: theme.colors.cardBorder, padding: 16, fontSize: 16, color: theme.colors.textPrimary, ...theme.shadows.sm },
  typeGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  typeCard: { flex: 1, minWidth: "45%", backgroundColor: theme.colors.white, borderRadius: 16, borderWidth: 0.5, borderColor: theme.colors.cardBorder, padding: 16, alignItems: "center", ...theme.shadows.sm },
  typeCardActive: { backgroundColor: theme.colors.primaryLight, borderColor: theme.colors.primary },
  typeIcon: { fontSize: 28, marginBottom: 6 },
  typeLabel: { fontSize: 13, color: theme.colors.textPrimary, fontWeight: "500" },
  typeLabelActive: { color: theme.colors.primary, fontWeight: "700" },
  dateTimeRow: { flexDirection: "row", gap: 12 },
  dateTimeBtn: { flex: 1, backgroundColor: theme.colors.white, borderRadius: 16, padding: 16, alignItems: "center", ...theme.shadows.sm, borderWidth: 0.5, borderColor: theme.colors.cardBorder },
  dateTimeLabel: { fontSize: 11, color: theme.colors.textLight, marginTop: 4 },
  dateTimeTxt: { fontSize: 16, color: theme.colors.textPrimary, fontWeight: "600" },
  saveBtn: { marginTop: 32, backgroundColor: theme.colors.primary, borderRadius: 18, paddingVertical: 18, alignItems: "center", ...theme.shadows.lg },
  saveTxt: { color: "white", fontSize: 16, fontWeight: "700" },
});
