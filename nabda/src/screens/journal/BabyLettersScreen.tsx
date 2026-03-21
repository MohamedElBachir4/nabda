import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
  Platform,
} from "react-native";
import { ScrollWrapper } from "../../components/ScrollWrapper";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";
import { useAuth } from "../../hooks/useAuth";
import { useProfile } from "../../hooks/useProfile";
import { useJournal } from "../../hooks/useJournal";
import { format } from "date-fns";
import { ar } from "date-fns/locale";

type BabyLettersNavigationProp = StackNavigationProp<RootStackParamList, "BabyLetters">;
interface Props { navigation: BabyLettersNavigationProp; }

export default function BabyLettersScreen({ navigation }: Props) {
  const { user } = useAuth();
  const { profile } = useProfile(user);
  const { letters, addLetter, deleteLetter } = useJournal(user);
  const [text, setText] = useState("");

  const handleSave = async () => {
    if (!text.trim()) return;
    try {
      await addLetter(text.trim());
      setText("");
    } catch (e) {
      console.error(e);
    }
  };

  const formatDate = (d: Date | string) => {
    try { return format(new Date(d), "d MMMM yyyy", { locale: ar }); }
    catch { return ""; }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
        <View style={{flexDirection:"row-reverse",alignItems:"center",backgroundColor:"#ffffff",paddingHorizontal:16,paddingVertical:10,borderRadius:24,shadowColor:"#E8889A",shadowOffset:{width:0,height:4},shadowOpacity:0.12,shadowRadius:12,elevation:4,alignSelf:"flex-start"}}><Text style={{fontSize:18,color:"#E8889A",marginLeft:8}}>❯</Text><Text style={{fontSize:15,fontWeight:"700",color:"#4B5563"}}>رجوع</Text></View>
      </TouchableOpacity>

      <ScrollWrapper style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>رسائل لطفلي 💌</Text>

        {/* Info card */}
        <View style={styles.infoCard}>
          <Text style={styles.infoText}>
            هذه الرسائل محفوظة كخط زمني يستطيع طفلك قراءته يومًا ما ❤️
          </Text>
        </View>

        {/* Write area */}
        <View style={styles.editorCard}>
          <Text style={styles.salutation}>طفلي الحبيب،</Text>
          <TextInput
            style={styles.editor}
            multiline
            placeholder="اكتبي ما يعتمل في قلبك..."
            placeholderTextColor={theme.colors.textLight}
            value={text}
            onChangeText={setText}
            textAlign="right"
            textAlignVertical="top"
          />
        </View>

        <TouchableOpacity
          style={[styles.saveBtn, !text.trim() && styles.saveBtnDisabled]}
          onPress={handleSave}
          disabled={!text.trim()}
          activeOpacity={0.82}
        >
          <Text style={styles.saveBtnText}>💾 حفظ الرسالة</Text>
        </TouchableOpacity>

        {/* Past letters timeline */}
        {letters.length > 0 && (
          <>
            <Text style={styles.timelineTitle}>📜 رسائلي السابقة</Text>
            {letters.map((msg) => (
              <TouchableOpacity
                key={msg.id}
                style={styles.letterCard}
                onLongPress={() =>
                   Alert.alert("حذف الرسالة", "هل تريدين حذفها؟", [
                    { text: "إلغاء", style: "cancel" },
                    { text: "حذف", style: "destructive", onPress: () => deleteLetter(msg.id) },
                  ])
                }
                onPress={() => navigation.navigate("EntryDetail", { entryId: msg.id, isLetter: true })}
                activeOpacity={0.85}
              >
                <Text style={styles.letterDate}>{formatDate(msg.date)}</Text>
                {msg.week > 0 && (
                  <Text style={styles.letterWeek}>الأسبوع {msg.week}</Text>
                )}
                <Text style={styles.letterPreview} numberOfLines={2}>
                  {msg.message}
                </Text>
              </TouchableOpacity>
            ))}
          </>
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
    paddingTop: theme.spacing["3xl"],
    ...(Platform.OS === "web" ? { height: "100%" as any } : {}),
  },
  backButton: { paddingHorizontal: theme.spacing.xl, marginBottom: theme.spacing.sm },
  backText: { fontSize: 13, color: theme.colors.textSecondary, fontWeight: theme.fontWeight.medium },
  scroll: { flex: 1 },
  content: { padding: theme.spacing.xl },
  title: { fontSize: theme.fontSize["2xl"], fontWeight: theme.fontWeight.bold, color: theme.colors.textPrimary, textAlign: "right", marginBottom: theme.spacing.md },
  infoCard: {
    backgroundColor: "#FFF8E1",
    borderRadius: 16,
    borderWidth: 0.5,
    borderColor: "#FFD54F",
    padding: theme.spacing.md,
    marginBottom: theme.spacing.lg,
  },
  infoText: { fontSize: theme.fontSize.sm, color: "#795548", textAlign: "right", lineHeight: 22 },
  editorCard: {
    backgroundColor: theme.colors.white,
    borderRadius: 20,
    borderWidth: 0.5,
    borderColor: theme.colors.cardBorder,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.md,
    shadowColor: "#E8889A",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.07,
    shadowRadius: 10,
    elevation: 2,
  },
  salutation: { fontSize: theme.fontSize.base, fontWeight: theme.fontWeight.semiBold, color: theme.colors.primary, textAlign: "right", marginBottom: theme.spacing.sm },
  editor: { fontSize: theme.fontSize.base, color: theme.colors.textPrimary, minHeight: 160, lineHeight: 26 },
  saveBtn: {
    backgroundColor: theme.colors.primary,
    borderRadius: 16,
    paddingVertical: theme.spacing.md,
    alignItems: "center",
    marginBottom: theme.spacing.xl,
    shadowColor: theme.colors.rose,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  saveBtnDisabled: { backgroundColor: theme.colors.gray400, shadowOpacity: 0 },
  saveBtnText: { color: theme.colors.white, fontSize: theme.fontSize.base, fontWeight: theme.fontWeight.bold },
  timelineTitle: { fontSize: theme.fontSize.lg, fontWeight: theme.fontWeight.bold, color: theme.colors.textPrimary, textAlign: "right", marginBottom: theme.spacing.md },
  letterCard: {
    backgroundColor: "#FFF8E1",
    borderRadius: 16,
    borderWidth: 0.5,
    borderColor: "#FFD54F",
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  letterDate: { fontSize: theme.fontSize.xs, color: theme.colors.textSecondary, textAlign: "right", marginBottom: 2 },
  letterWeek: { fontSize: theme.fontSize.xs, color: theme.colors.primary, textAlign: "right", marginBottom: 4 },
  letterPreview: { fontSize: theme.fontSize.sm, color: "#5D4037", textAlign: "right", lineHeight: 22 },
});
