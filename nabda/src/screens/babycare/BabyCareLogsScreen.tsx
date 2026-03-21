import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  TextInput,
  Platform,
} from "react-native";
import { ScrollWrapper } from "../../components/ScrollWrapper";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";
import { useBabyCare, BabyCareLog } from "../../hooks/useBabyCare";
import { format } from "date-fns";
import { ar } from "date-fns/locale";

type BabyCareLogsNavigationProp = StackNavigationProp<RootStackParamList, "BabyCare">;
interface Props { navigation: BabyCareLogsNavigationProp; }

const LOG_TYPES = [
  { id: "diaper", label: "حفاضة 🧷", color: "#90CAF9" },
  { id: "bath", label: "استحمام 🛁", color: "#80CBC4" },
  { id: "sleep", label: "نوم 😴", color: "#C9B8E8" },
  { id: "other", label: "آخر 📝", color: "#F5C9A0" },
] as const;

export default function BabyCareLogsScreen({ navigation }: Props) {
  const { logs, loading, addLog, deleteLog } = useBabyCare();
  const [selectedType, setSelectedType] = useState<typeof LOG_TYPES[number]["id"]>("diaper");
  const [note, setNote] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleAddLog = async () => {
    try {
      setIsSubmitting(true);
      await addLog(selectedType, note);
      setNote("");
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatTime = (isoString: string) => {
    const d = new Date(isoString);
    return format(d, "eeee, h:mm a", { locale: ar });
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
        <View style={{flexDirection:"row-reverse",alignItems:"center",backgroundColor:"#ffffff",paddingHorizontal:16,paddingVertical:10,borderRadius:24,shadowColor:"#E8889A",shadowOffset:{width:0,height:4},shadowOpacity:0.12,shadowRadius:12,elevation:4,alignSelf:"flex-start"}}><Text style={{fontSize:18,color:"#E8889A",marginLeft:8}}>❯</Text><Text style={{fontSize:15,fontWeight:"700",color:"#4B5563"}}>رجوع</Text></View>
      </TouchableOpacity>

      <ScrollWrapper style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>سجل العناية بالطفل 👶</Text>

        {/* Entry Form */}
        <View style={styles.formCard}>
          <Text style={styles.formTitle}>إضافة نشاط جديد</Text>
          
          <View style={styles.typeGrid}>
            {LOG_TYPES.map((type) => (
              <TouchableOpacity
                key={type.id}
                style={[
                  styles.typeButton,
                  selectedType === type.id && { backgroundColor: type.color, borderColor: type.color }
                ]}
                onPress={() => setSelectedType(type.id)}
              >
                <Text style={[
                  styles.typeLabel,
                  selectedType === type.id && { color: "#fff" }
                ]}>
                  {type.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <TextInput
            style={styles.input}
            placeholder="ملاحظة إضافية (اختياري)..."
            placeholderTextColor="#A0A0A0"
            value={note}
            onChangeText={setNote}
            multiline
          />

          <TouchableOpacity 
            style={styles.submitButton} 
            onPress={handleAddLog}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.submitButtonText}>حفظ النشاط</Text>
            )}
          </TouchableOpacity>
        </View>

        {/* History */}
        <Text style={styles.sectionTitle}>الأنشطة الأخيرة</Text>
        
        {loading ? (
          <ActivityIndicator size="large" color={theme.colors.primary} style={{ marginTop: 20 }} />
        ) : logs.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>✨</Text>
            <Text style={styles.emptyText}>لا توجد أنشطة مسجلة بعد</Text>
          </View>
        ) : (
          logs.map((log) => {
            const typeConfig = LOG_TYPES.find(t => t.id === log.type) || LOG_TYPES[3];
            return (
              <View key={log.id} style={styles.logCard}>
                <View style={[styles.typeBadge, { backgroundColor: typeConfig.color + "20" }]}>
                  <Text style={[styles.typeBadgeText, { color: typeConfig.color }]}>{typeConfig.label}</Text>
                </View>
                <View style={styles.logMain}>
                  <Text style={styles.logTime}>{formatTime(log.occurred_at)}</Text>
                  {log.note ? <Text style={styles.logNote}>{log.note}</Text> : null}
                </View>
                <TouchableOpacity onPress={() => deleteLog(log.id)} style={styles.deleteBtn}>
                  <Text style={styles.deleteBtnText}>حذف</Text>
                </TouchableOpacity>
              </View>
            );
          })
        )}
        
        <View style={{ height: 40 }} />
      </ScrollWrapper>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: theme.colors.background, 
    paddingTop: 64,
    ...(Platform.OS === "web" ? { height: "100%" as any } : {}),
  },
  backButton: { paddingHorizontal: 32, marginBottom: 8 },
  backText: { fontSize: 13, color: theme.colors.textSecondary, fontWeight: "500" },
  scroll: { flex: 1 },
  content: { padding: 32 },
  title: { fontSize: 24, fontWeight: "700", color: theme.colors.textPrimary, textAlign: "right", marginBottom: 24 },
  formCard: {
    backgroundColor: theme.colors.white,
    borderRadius: 24,
    padding: 24,
    marginBottom: 32,
    borderWidth: 0.5,
    borderColor: theme.colors.cardBorder,
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  formTitle: { fontSize: 16, fontWeight: "600", color: theme.colors.textPrimary, textAlign: "right", marginBottom: 16 },
  typeGrid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", marginBottom: 16 },
  typeButton: {
    width: "48%",
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: theme.colors.cardBorder,
    alignItems: "center",
    marginBottom: 10,
  },
  typeLabel: { fontSize: 13, color: theme.colors.textSecondary, fontWeight: "600" },
  input: {
    backgroundColor: "#F9F9F9",
    borderRadius: 12,
    padding: 16,
    textAlign: "right",
    fontSize: 14,
    color: theme.colors.textPrimary,
    minHeight: 80,
    marginBottom: 16,
  },
  submitButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
  },
  submitButtonText: { color: "#fff", fontSize: 16, fontWeight: "700" },
  sectionTitle: { fontSize: 18, fontWeight: "700", color: theme.colors.textPrimary, textAlign: "right", marginBottom: 16 },
  logCard: {
    backgroundColor: theme.colors.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row-reverse",
    alignItems: "center",
    borderWidth: 0.5,
    borderColor: theme.colors.cardBorder,
  },
  typeBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginLeft: 12,
  },
  typeBadgeText: { fontSize: 12, fontWeight: "700" },
  logMain: { flex: 1, alignItems: "flex-end" },
  logTime: { fontSize: 13, color: theme.colors.textPrimary, fontWeight: "600" },
  logNote: { fontSize: 12, color: theme.colors.textSecondary, marginTop: 4 },
  deleteBtn: { padding: 8 },
  deleteBtnText: { fontSize: 11, color: theme.colors.rose },
  emptyState: { alignItems: "center", paddingVertical: 40 },
  emptyEmoji: { fontSize: 40, marginBottom: 12 },
  emptyText: { fontSize: 14, color: theme.colors.textSecondary },
});
