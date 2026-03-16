import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
  ActivityIndicator,
  Alert,
} from "react-native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RouteProp } from "@react-navigation/native";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";
import { useAuth } from "../../hooks/useAuth";
import { useProfile } from "../../hooks/useProfile";
import { useJournal } from "../../hooks/useJournal";
import { moods, reflectionPrompts, MoodType } from "../../data/journalData";
import * as ImagePicker from "expo-image-picker";
import { Audio } from "expo-av";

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
  const { addEntry, addLetter, uploadFile } = useJournal(user);
  
  const [text, setText] = useState("");
  const [selectedMood, setSelectedMood] = useState<MoodType | null>(null);
  const [showPrompts, setShowPrompts] = useState(false);
  const [saving, setSaving] = useState(false);

  // Media states
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [recording, setRecording] = useState<Audio.Recording | null>(null);
  const [recordingUri, setRecordingUri] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);

  const canSave = (text.trim().length > 0 || imageUri || recordingUri) && !saving;

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.7,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  async function startRecording() {
    try {
      const permission = await Audio.requestPermissionsAsync();
      if (permission.status === "granted") {
        await Audio.setAudioModeAsync({
          allowsRecordingIOS: true,
          playsInSilentModeIOS: true,
        });
        const { recording } = await Audio.Recording.createAsync(
          Audio.RecordingOptionsPresets.HIGH_QUALITY
        );
        setRecording(recording);
        setIsRecording(true);
      }
    } catch (err) {
      console.error("Failed to start recording", err);
    }
  }

  async function stopRecording() {
    if (!recording) return;
    setIsRecording(false);
    await recording.stopAndUnloadAsync();
    const uri = recording.getURI();
    setRecordingUri(uri);
    setRecording(null);
  }

  const handleSave = async () => {
    if (!canSave || !user) return;
    setSaving(true);
    const week = profile?.current_week ?? 1;

    try {
      let finalImageUrl = null;
      let finalVoiceUrl = null;

      if (imageUri) {
        finalImageUrl = await uploadFile("journal_media", imageUri, `photo_${Date.now()}.jpg`);
      }
      if (recordingUri) {
        finalVoiceUrl = await uploadFile("journal_media", recordingUri, `voice_${Date.now()}.m4a`);
      }

      if (isLetter) {
        await addLetter({
          date: new Date().toISOString(),
          week,
          message: text.trim(),
          voice_url: finalVoiceUrl,
        });
      } else {
        await addEntry({
          date: new Date().toISOString(),
          week,
          text: text.trim(),
          mood: selectedMood ?? "happy",
          image_url: finalImageUrl,
          voice_url: finalVoiceUrl,
        });
      }
      navigation.goBack();
    } catch (err: any) {
      Alert.alert("خطأ في الحفظ", "لم نتمكن من حفظ مشاركتك. يرجى المحاولة لاحقًا.");
      setSaving(false);
    }
  };

  const usePrompt = (prompt: string) => {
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

        {/* Media Buttons */}
        <View style={styles.mediaButtons}>
          <TouchableOpacity style={styles.mediaBtn} onPress={pickImage}>
            <Text style={styles.mediaBtnIcon}>🖼️</Text>
            <Text style={styles.mediaBtnText}>صورة</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.mediaBtn, isRecording && styles.mediaBtnActive]} 
            onPress={isRecording ? stopRecording : startRecording}
          >
            <Text style={styles.mediaBtnIcon}>{isRecording ? "⏹️" : "🎙️"}</Text>
            <Text style={styles.mediaBtnText}>{isRecording ? "توقف" : "صوت"}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.mediaBtn}
            onPress={() => setShowPrompts(!showPrompts)}
          >
            <Text style={styles.mediaBtnIcon}>💡</Text>
            <Text style={styles.mediaBtnText}>إلهام</Text>
          </TouchableOpacity>
        </View>

        {/* Media Previews */}
        {(imageUri || recordingUri) && (
          <View style={styles.previews}>
            {imageUri && (
              <View style={styles.imagePreviewContainer}>
                <Image source={{ uri: imageUri }} style={styles.imagePreview} />
                <TouchableOpacity style={styles.removeMedia} onPress={() => setImageUri(null)}>
                  <Text style={styles.removeMediaText}>✕</Text>
                </TouchableOpacity>
              </View>
            )}
            {recordingUri && (
              <View style={styles.audioPreview}>
                <Text style={styles.audioPreviewText}>🎙️ ملاحظة صوتية جاهزة</Text>
                <TouchableOpacity onPress={() => setRecordingUri(null)}>
                  <Text style={styles.removeMediaText}>✕</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        )}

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
    minWidth: 60,
    alignItems: "center",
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
  mediaButtons: {
    flexDirection: "row-reverse",
    gap: 12,
    marginBottom: 20,
  },
  mediaBtn: {
    flex: 1,
    backgroundColor: "white",
    borderRadius: 16,
    padding: 12,
    alignItems: "center",
    ...theme.shadows.sm,
    borderWidth: 1,
    borderColor: theme.colors.cardBorder,
  },
  mediaBtnActive: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.primaryLight,
  },
  mediaBtnIcon: { fontSize: 20, marginBottom: 4 },
  mediaBtnText: { fontSize: 12, fontWeight: "600", color: theme.colors.textSecondary },
  previews: { marginBottom: 20 },
  imagePreviewContainer: {
    width: "100%",
    height: 200,
    borderRadius: 16,
    overflow: "hidden",
    position: "relative",
  },
  imagePreview: { width: "100%", height: "100%" },
  audioPreview: {
    backgroundColor: theme.colors.primaryLight,
    padding: 12,
    borderRadius: 12,
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
  },
  audioPreviewText: { color: theme.colors.primary, fontWeight: "600", fontSize: 13 },
  removeMedia: {
    position: "absolute",
    top: 10,
    left: 10,
    backgroundColor: "rgba(0,0,0,0.5)",
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  removeMediaText: { color: "white", fontSize: 14, fontWeight: "bold" },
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
    minHeight: 250,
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
});


