import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Share,
  Alert,
} from "react-native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RouteProp } from "@react-navigation/native";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";
import { useAppSelector, useAppDispatch } from "../../hooks/useRedux";
import { deleteEntry, deleteBabyMessage } from "../../store/slices/journalSlice";
import { getMoodByType } from "../../data/journalData";
import { format } from "date-fns";
import { ar } from "date-fns/locale";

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
  const dispatch = useAppDispatch();
  const entries = useAppSelector((state) => state.journal.entries);
  const babyMessages = useAppSelector((state) => state.journal.babyMessages);

  const found = isLetter
    ? babyMessages.find((m) => m.id === entryId)
    : entries.find((e) => e.id === entryId);

  const formatDate = (date: Date | string) => {
    try {
      return format(new Date(date), "EEEE d MMMM yyyy", { locale: ar });
    } catch {
      return "";
    }
  };

  const handleShare = async () => {
    if (!found) return;
    const text = isLetter
      ? `رسالة لطفلي — ${formatDate((found as any).date)}\n\n${"message" in found ? found.message : ""}`
      : `يومياتي — ${formatDate((found as any).date)}\n\n${"text" in found ? found.text : ""}`;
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
          onPress: () => {
            if (isLetter) {
              dispatch(deleteBabyMessage(entryId));
            } else {
              dispatch(deleteEntry(entryId));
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
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backText}>← رجوع</Text>
        </TouchableOpacity>
        <Text style={styles.notFoundText}>لا توجد مذكرة بهذا المعرف</Text>
      </View>
    );
  }

  const entryText = "text" in found ? found.text : "";
  const letterMessage = "message" in found ? found.message : "";
  const displayText = isLetter ? letterMessage : entryText;
  const mood = !isLetter && "mood" in found ? getMoodByType((found as any).mood) : null;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backText}>← رجوع</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={handleShare} style={styles.shareButton}>
          <Text style={styles.shareText}>مشاركة ↗</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Date & week */}
        <View style={styles.metaRow}>
          {isLetter && <Text style={styles.letterBadge}>💌 رسالة لطفلي</Text>}
          <Text style={styles.dateText}>
            {"date" in found ? formatDate((found as any).date) : ""}
          </Text>
          {(found as any).week > 0 && (
            <Text style={styles.weekText}>
              الأسبوع {(found as any).week}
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

        {/* Letter salutation */}
        {isLetter && (
          <Text style={styles.letterSalutation}>طفلي الحبيب،</Text>
        )}

        {/* Main text */}
        <Text style={styles.entryText}>{displayText}</Text>

        {/* Delete button */}
        <TouchableOpacity style={styles.deleteButton} onPress={handleDelete} activeOpacity={0.8}>
          <Text style={styles.deleteButtonText}>🗑️ حذف</Text>
        </TouchableOpacity>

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
  notFoundText: {
    textAlign: "center",
    marginTop: 100,
    color: theme.colors.textSecondary,
    fontSize: theme.fontSize.base,
  },
});
