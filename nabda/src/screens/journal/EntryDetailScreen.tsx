import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Share,
  Image,
  Alert,
  ActivityIndicator,
  Platform,
} from "react-native";
import { ScrollWrapper } from "../../components/ScrollWrapper";
import { StackNavigationProp } from "@react-navigation/stack";
import { RouteProp } from "@react-navigation/native";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";
import { useAuth } from "../../hooks/useAuth";
import { useJournal } from "../../hooks/useJournal";
import { getMoodByType } from "../../data/journalData";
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
  const { entries, letters, deleteEntry, deleteLetter } = useJournal(user);
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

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
    Alert.alert(
      "حذف",
      isLetter ? "حذف هذه الرسالة؟" : "حذف هذه اليومية؟",
      [
        { text: "إلغاء", style: "cancel" },
        {
          text: "حذف",
          style: "destructive",
          onPress: async () => {
            if (isLetter) {
              await deleteLetter(entryId);
            } else {
              await deleteEntry(entryId);
            }
            navigation.goBack();
          },
        },
      ]
    );
  };

  if (!found) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <View style={{flexDirection:"row-reverse",alignItems:"center",backgroundColor:"#ffffff",paddingHorizontal:16,paddingVertical:10,borderRadius:24,shadowColor:"#E8889A",shadowOffset:{width:0,height:4},shadowOpacity:0.12,shadowRadius:12,elevation:4,alignSelf:"flex-start"}}><Text style={{fontSize:18,color:"#E8889A",marginLeft:8}}>❯</Text><Text style={{fontSize:15,fontWeight:"700",color:"#4B5563"}}>رجوع</Text></View>
          </TouchableOpacity>
        </View>
        <View style={styles.notFoundContainer}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
          <Text style={styles.notFoundText}>جاري البحث عن المذكرة...</Text>
        </View>
      </View>
    );
  }

  const mood = (!isLetter && "mood" in found && found.mood) ? getMoodByType(found.mood as any) : null;
  const image_url = "image_url" in found ? (found as any).image_url : null;
  const voice_url = found.voice_url;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <View style={{flexDirection:"row-reverse",alignItems:"center",backgroundColor:"#ffffff",paddingHorizontal:16,paddingVertical:10,borderRadius:24,shadowColor:"#E8889A",shadowOffset:{width:0,height:4},shadowOpacity:0.12,shadowRadius:12,elevation:4,alignSelf:"flex-start"}}><Text style={{fontSize:18,color:"#E8889A",marginLeft:8}}>❯</Text><Text style={{fontSize:15,fontWeight:"700",color:"#4B5563"}}>رجوع</Text></View>
        </TouchableOpacity>
        <TouchableOpacity onPress={handleShare} style={styles.shareButton}>
          <Text style={styles.shareText}>مشاركة ↗</Text>
        </TouchableOpacity>
      </View>

      <ScrollWrapper style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Date & week */}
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

        <View style={{ height: 60 }} />
      </ScrollWrapper>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: theme.colors.background,
    ...(Platform.OS === "web" ? { height: "100%" as any } : {}),
  },
  header: {
    backgroundColor: theme.colors.white,
    paddingTop: theme.spacing["3xl"],
    paddingHorizontal: theme.spacing.xl,
    paddingBottom: theme.spacing.md,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    ...theme.shadows.sm,
  },
  backButton: {},
  backText: { color: theme.colors.textSecondary, fontSize: theme.fontSize.base },
  shareButton: {},
  shareText: { color: theme.colors.primary, fontSize: theme.fontSize.base, fontWeight: theme.fontWeight.semiBold },
  content: { flex: 1, padding: theme.spacing.xl },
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
  notFoundContainer: { flex: 1, justifyContent: "center", alignItems: "center", padding: 40 },
  notFoundText: {
    textAlign: "center",
    marginTop: 20,
    color: theme.colors.textSecondary,
    fontSize: theme.fontSize.base,
  },
});
