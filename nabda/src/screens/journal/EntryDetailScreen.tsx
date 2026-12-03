import React, { useState, useEffect, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Share,
  Image,
  ActivityIndicator,
} from "react-native";
import { PageTemplate } from "../../components/PageTemplate";
import { StackNavigationProp } from "@react-navigation/stack";
import { RouteProp, useFocusEffect } from "@react-navigation/native";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";
import { useAuth } from "../../hooks/useAuth";
import { useJournal } from "../../hooks/useJournal";
import { getMoodByType } from "../../data/journalData";
import { notify, confirmAction } from "../../ui";
import { format } from "date-fns";
import { ar } from "date-fns/locale";
import { Audio } from "expo-av";

type EntryDetailScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  "EntryDetail"
>;
type EntryDetailScreenRouteProp = RouteProp<RootStackParamList, "EntryDetail">;

interface Props {
  navigation: EntryDetailScreenNavigationProp;
  route: EntryDetailScreenRouteProp;
}

export default function EntryDetailScreen({ navigation, route }: Props) {
  const { entryId, isLetter = false } = route.params;
  const { user } = useAuth();
  const { entries, letters, deleteEntry, deleteLetter, loading, refetch } = useJournal(user);
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useFocusEffect(
    useCallback(() => {
      refetch().catch(() => undefined);
    }, [refetch]),
  );

  const found = isLetter
    ? letters.find((m) => m.id === entryId)
    : entries.find((e) => e.id === entryId);

  useEffect(() => {
    return sound
      ? () => {
          sound.unloadAsync();
        }
      : undefined;
  }, [sound]);

  const playVoice = async (url: string) => {
    try {
      if (sound) {
        if (isPlaying) {
          await sound.pauseAsync();
          setIsPlaying(false);
        } else {
          await sound.playAsync();
          setIsPlaying(true);
        }
        return;
      }

      const { sound: newSound } = await Audio.Sound.createAsync(
        { uri: url },
        { shouldPlay: true }
      );
      setSound(newSound);
      setIsPlaying(true);
      newSound.setOnPlaybackStatusUpdate((status) => {
        if ("didJustFinish" in status && status.didJustFinish) {
          setIsPlaying(false);
          newSound.setPositionAsync(0);
        }
      });
    } catch (e) {
      console.error("Audio error:", e);
    }
  };

  const formatDate = (date: string) => {
    try {
      return format(new Date(date), "EEEE d MMMM yyyy", { locale: ar });
    } catch {
      return "";
    }
  };

  const handleShare = async () => {
    if (!found) return;
    const text = isLetter
      ? `رسالة لطفلي — ${formatDate(found.date)}\n\n${(found as any).message}`
      : `يومياتي — ${formatDate(found.date)}\n\n${(found as any).text}`;
    try {
      await Share.share({ message: text });
    } catch (e) {
      /* user cancelled */
    }
  };

  const handleDelete = () => {
    confirmAction("حذف", isLetter ? "حذف هذه الرسالة؟" : "حذف هذه اليومية؟", async () => {
      try {
        if (isLetter) {
          await deleteLetter(entryId);
        } else {
          await deleteEntry(entryId);
        }
        navigation.goBack();
      } catch (e: any) {
        notify("خطأ", e?.message || "تعذر الحذف");
      }
    });
  };

  if (!found) {
    return (
      <PageTemplate
        title={isLetter ? "رسالة لطفلي" : "يوميتي"}
        kicker="نَبضة"
        onBack={() => navigation.goBack()}
      >
        <View style={styles.notFoundContainer}>
          {loading ? (
            <>
              <ActivityIndicator size="large" color={theme.colors.primary} />
              <Text style={styles.notFoundText}>جاري البحث عن المذكرة...</Text>
            </>
          ) : (
            <Text style={styles.notFoundText}>لم يتم العثور على هذه المذكرة</Text>
          )}
        </View>
      </PageTemplate>
    );
  }
  const mood = (!isLetter && "mood" in found && found.mood) ? getMoodByType(found.mood as any) : null;
  const image_url = "image_url" in found ? (found as any).image_url : null;
  const voice_url = found.voice_url;

  return (
    <PageTemplate
      title={isLetter ? "رسالة لطفلي" : "يوميتي"}
      kicker="نَبضة"
      onBack={() => navigation.goBack()}
      right={
        <TouchableOpacity onPress={handleShare} style={styles.shareButton}>
          <Text style={styles.shareText}>مشاركة ↗</Text>
        </TouchableOpacity>
      }
    >      {/* Date & week */}
      <View style={styles.metaRow}>
        {isLetter && <Text style={styles.letterBadge}>💌 رسالة لطفلي</Text>}
        <Text style={styles.dateText}>
          {formatDate(found.date)}
        </Text>
        {found.week > 0 && (
          <Text style={styles.weekText}>
            الأسبوع {found.week}
          </Text>
        )}
      </View>

      {/* Mood */}
      {mood && (
        <View style={styles.moodDisplay}>
          <Text style={styles.moodDisplayEmoji}>{mood.emoji}</Text>
          <Text style={styles.moodDisplayLabel}>{mood.label}</Text>
        </View>
      )}

      {/* Media */}
      {image_url && (
        <Image source={{ uri: image_url }} style={styles.mainImage} />
      )}

      {voice_url && (
        <TouchableOpacity 
          style={styles.voicePlayer} 
          onPress={() => playVoice(voice_url)}
        >
          <Text style={styles.voiceIcon}>{isPlaying ? "⏸️" : "▶️"}</Text>
          <Text style={styles.voiceText}>
            {isPlaying ? "جاري التشغيل..." : "تشغيل الملاحظة الصوتية"}
          </Text>
        </TouchableOpacity>
      )}

      {/* Letter salutation */}
      {isLetter && (
        <Text style={styles.letterSalutation}>طفلي الحبيب،</Text>
      )}

      {/* Main text */}
      <Text style={styles.entryText}>
        {isLetter ? (found as any).message : (found as any).text}
      </Text>

      {/* Delete button */}
      <TouchableOpacity style={styles.deleteButton} onPress={handleDelete} activeOpacity={0.8}>
        <Text style={styles.deleteButtonText}>🗑️ حذف</Text>
      </TouchableOpacity>
    </PageTemplate>
  );
}

const styles = StyleSheet.create({
  shareButton: {},
  shareText: { color: theme.colors.primary, fontSize: theme.fontSize.base, fontWeight: theme.fontWeight.semiBold },
  metaRow: { marginBottom: theme.spacing.md, alignItems: "flex-end" },
  letterBadge: {
    fontSize: theme.fontSize.sm,
    color: "#F57F17",
    fontWeight: theme.fontWeight.semiBold,
    marginBottom: 4,
  },
  dateText: { fontSize: theme.fontSize.sm, color: theme.colors.textSecondary },
  weekText: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.primary,
    marginTop: 2,
  },
  moodDisplay: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.md,
    backgroundColor: theme.colors.primaryLight,
    alignSelf: "flex-end",
    paddingVertical: 4,
    paddingHorizontal: theme.spacing.md,
    borderRadius: theme.borderRadius.full,
  },
  moodDisplayEmoji: { fontSize: 20 },
  moodDisplayLabel: { fontSize: theme.fontSize.sm, color: theme.colors.primary },
  mainImage: {
    width: "100%",
    height: 300,
    borderRadius: 20,
    marginBottom: theme.spacing.lg,
    backgroundColor: theme.colors.gray100,
  },
  voicePlayer: {
    flexDirection: "row-reverse",
    backgroundColor: theme.colors.primaryLight,
    padding: theme.spacing.md,
    borderRadius: 16,
    alignItems: "center",
    gap: 12,
    marginBottom: theme.spacing.lg,
    borderWidth: 1,
    borderColor: theme.colors.primary,
  },
  voiceIcon: { fontSize: 24 },
  voiceText: { color: theme.colors.primary, fontWeight: "bold", fontSize: 14 },
  letterSalutation: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.semiBold,
    color: theme.colors.primary,
    textAlign: "right",
    marginBottom: theme.spacing.md,
  },
  entryText: {
    fontSize: theme.fontSize.base,
    color: theme.colors.textPrimary,
    textAlign: "right",
    lineHeight: 30,
    backgroundColor: theme.colors.white,
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.xl,
    ...theme.shadows.sm,
    marginBottom: theme.spacing.xl,
  },
  deleteButton: {
    alignSelf: "center",
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.xl,
    borderRadius: theme.borderRadius.full,
    borderWidth: 1,
    borderColor: theme.colors.danger,
  },
  deleteButtonText: {
    color: theme.colors.danger,
    fontSize: theme.fontSize.sm,
    fontWeight: theme.fontWeight.medium,
  },
  notFoundContainer: { alignItems: "center", paddingVertical: 40 },
  notFoundText: {
    textAlign: "center",
    marginTop: 20,
    color: theme.colors.textSecondary,
    fontSize: theme.fontSize.base,
  },
});
