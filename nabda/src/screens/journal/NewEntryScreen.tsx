import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from "react-native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RouteProp } from "@react-navigation/native";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";
import { useAuth } from "../../hooks/useAuth";
import { useProfile } from "../../hooks/useProfile";
import { useJournal } from "../../hooks/useJournal";
import { ActivityIndicator, Alert } from "react-native";
import { moods, reflectionPrompts, MoodType } from "../../data/journalData";
import type { JournalEntry, BabyMessage } from "../../types";

type NewEntryScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  "NewEntry"
>;
type NewEntryScreenRouteProp = RouteProp<RootStackParamList, "NewEntry">;

interface Props {
  navigation: NewEntryScreenNavigationProp;
  route: NewEntryScreenRouteProp;
}

export default function NewEntryScreen({ navigation, route }: Props) {
  const { isLetter = false } = route.params ?? {};
  const { user } = useAuth();
  const { profile } = useProfile(user);
  const { addEntry, addLetter } = useJournal(user);
  
  const [text, setText] = useState("");
  const [selectedMood, setSelectedMood] = useState<MoodType | null>(null);
  const [showPrompts, setShowPrompts] = useState(false);
  const [selectedPrompt, setSelectedPrompt] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const canSave = text.trim().length > 0 && !saving;

  const handleSave = async () => {
    if (!canSave || !user) return;
    setSaving(true);
    const week = profile?.current_week ?? 1;

    try {
      if (isLetter) {
        await addLetter({
          date: new Date().toISOString(),
          week,
          message: text.trim(),
        });
      } else {
        await addEntry({
          date: new Date().toISOString(),
          week,
          text: text.trim(),
          mood: selectedMood ?? "happy",
        });
      }
      navigation.goBack();
    } catch (err: any) {
      Alert.alert("خطأ في الحفظ", "لم نتمكن من حفظ مشاركتك. يرجى المحاولة لاحقًا.");
      setSaving(false);
    }
  };

  const usePrompt = (prompt: string) => {
    setSelectedPrompt(prompt);
    setText((prev) => (prev ? `${prev}\n\n${prompt}\n` : `${prompt}\n`));
    setShowPrompts(false);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.cancelButton}>
          <Text style={styles.cancelText}>إلغاء</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          {isLetter ? "💌 رسالة لطفلي" : "📝 يومية جديدة"}
        </Text>
        <TouchableOpacity
          style={[styles.saveButton, !canSave && styles.saveButtonDisabled]}
          onPress={handleSave}
          disabled={!canSave}
        >
          {saving ? <ActivityIndicator size="small" color="white" /> : <Text style={styles.saveText}>حفظ</Text>}
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Week badge */}
        {profile?.current_week && (
          <View style={styles.weekBadge}>
            <Text style={styles.weekBadgeText}>
              الأسبوع {profile.current_week} من الحمل
            </Text>
          </View>
        )}

        {/* Mood selector (only for regular entries) */}
        {!isLetter && (
          <View style={styles.moodSection}>
            <Text style={styles.sectionLabel}>كيف تشعرين؟</Text>
            <View style={styles.moodRow}>
              {moods.map((mood) => (
                <TouchableOpacity
                  key={mood.type}
                  style={[
                    styles.moodOption,
                    selectedMood === mood.type && [
                      styles.moodOptionActive,
                      { borderColor: mood.color },
                    ],
                  ]}
                  onPress={() => setSelectedMood(mood.type)}
                  activeOpacity={0.7}
                >
                  <Text style={styles.moodOptionEmoji}>{mood.emoji}</Text>
                  <Text style={styles.moodOptionLabel}>{mood.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* Prompt picker */}
        <TouchableOpacity
          style={styles.promptButton}
          onPress={() => setShowPrompts(!showPrompts)}
          activeOpacity={0.7}
        >
          <Text style={styles.promptButtonText}>
            💡 {showPrompts ? "أغلق الأسئلة" : "استلهمي سؤالًا"}
          </Text>
        </TouchableOpacity>

        {showPrompts && (
          <View style={styles.promptsList}>
            {reflectionPrompts.map((prompt, i) => (
              <TouchableOpacity
                key={i}
                style={styles.promptItem}
                onPress={() => usePrompt(prompt)}
                activeOpacity={0.7}
              >
                <Text style={styles.promptItemText}>{prompt}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Text editor */}
        <View style={styles.textEditorContainer}>
          {isLetter && (
            <Text style={styles.letterIntro}>طفلي الحبيب،</Text>
          )}
          <TextInput
            style={styles.textEditor}
            multiline
            placeholder={
              isLetter
                ? "اكتبي ما يعتمل في قلبك لطفلك الصغير..."
                : "سجّلي أفكارك، مشاعرك، ذكرياتك..."
            }
            placeholderTextColor={theme.colors.textLight}
            value={text}
            onChangeText={setText}
            textAlign="right"
            textAlignVertical="top"
          />
          <Text style={styles.charCount}>{text.length} حرف</Text>
        </View>

        <View style={{ height: 60 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  header: {
    backgroundColor: theme.colors.white,
    paddingTop: theme.spacing["3xl"],
    paddingHorizontal: theme.spacing.xl,
    paddingBottom: theme.spacing.md,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    ...theme.shadows.sm,
  },
  cancelButton: { padding: theme.spacing.xs },
  cancelText: { color: theme.colors.textSecondary, fontSize: theme.fontSize.base },
  headerTitle: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.textPrimary,
  },
  saveButton: {
    backgroundColor: theme.colors.primary,
    paddingVertical: theme.spacing.xs,
    paddingHorizontal: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
  },
  saveButtonDisabled: { backgroundColor: theme.colors.gray300 },
  saveText: { color: theme.colors.white, fontWeight: theme.fontWeight.semiBold, fontSize: theme.fontSize.sm },
  content: { flex: 1, padding: theme.spacing.xl },
  weekBadge: {
    backgroundColor: theme.colors.primaryLight,
    alignSelf: "flex-end",
    paddingVertical: 4,
    paddingHorizontal: theme.spacing.md,
    borderRadius: theme.borderRadius.full,
    marginBottom: theme.spacing.md,
  },
  weekBadgeText: { fontSize: theme.fontSize.xs, color: theme.colors.primary, fontWeight: theme.fontWeight.medium },
  moodSection: { marginBottom: theme.spacing.md },
  sectionLabel: {
    fontSize: theme.fontSize.base,
    fontWeight: theme.fontWeight.semiBold,
    color: theme.colors.textPrimary,
    textAlign: "right",
    marginBottom: theme.spacing.sm,
  },
  moodRow: { flexDirection: "row", justifyContent: "space-around" },
  moodOption: {
    alignItems: "center",
    padding: theme.spacing.sm,
    borderRadius: theme.borderRadius.lg,
    borderWidth: 2,
    borderColor: "transparent",
    minWidth: 56,
  },
  moodOptionActive: { backgroundColor: theme.colors.primaryLight },
  moodOptionEmoji: { fontSize: 28 },
  moodOptionLabel: { fontSize: 11, color: theme.colors.textSecondary, marginTop: 2 },
  promptButton: {
    backgroundColor: "#FFF8E1",
    borderRadius: theme.borderRadius.lg,
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    alignItems: "center",
    marginBottom: theme.spacing.md,
    borderWidth: 1,
    borderColor: "#FFD54F",
  },
  promptButtonText: { fontSize: theme.fontSize.sm, color: "#F57F17", fontWeight: theme.fontWeight.medium },
  promptsList: {
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
    ...theme.shadows.sm,
  },
  promptItem: {
    paddingVertical: theme.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.gray100,
  },
  promptItemText: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textPrimary,
    textAlign: "right",
    lineHeight: 22,
  },
  textEditorContainer: {
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.md,
    ...theme.shadows.sm,
  },
  letterIntro: {
    fontSize: theme.fontSize.base,
    color: theme.colors.primary,
    fontWeight: theme.fontWeight.semiBold,
    textAlign: "right",
    marginBottom: theme.spacing.sm,
  },
  textEditor: {
    fontSize: theme.fontSize.base,
    color: theme.colors.textPrimary,
    minHeight: 200,
    lineHeight: 26,
  },
  charCount: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.textLight,
    textAlign: "left",
    marginTop: theme.spacing.sm,
  },
});
