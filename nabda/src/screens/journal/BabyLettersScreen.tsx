import React, { useCallback, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { PageTemplate } from "../../components/PageTemplate";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";
import { useAuth } from "../../hooks/useAuth";
import { useProfile } from "../../hooks/useProfile";
import { useJournal } from "../../hooks/useJournal";
import { notify, confirmAction } from "../../ui";
import { format } from "date-fns";
import { ar } from "date-fns/locale";

type BabyLettersNavigationProp = StackNavigationProp<RootStackParamList, "BabyLetters">;
interface Props {
  navigation: BabyLettersNavigationProp;
}

export default function BabyLettersScreen({ navigation }: Props) {
  const { user } = useAuth();
  const { profile } = useProfile(user);
  const { letters, addLetter, deleteLetter, refetch } = useJournal(user);
  const [text, setText] = useState("");
  const [saving, setSaving] = useState(false);

  useFocusEffect(
    useCallback(() => {
      refetch().catch(() => undefined);
    }, [refetch]),
  );

  const handleSave = async () => {
    if (!user) {
      notify("تنبيه", "يجب تسجيل الدخول أولًا");
      return;
    }
    if (!text.trim()) {
      notify("تنبيه", "اكتبي رسالة قبل الحفظ");
      return;
    }

    setSaving(true);
    try {
      await addLetter({
        date: new Date().toISOString(),
        week: profile?.current_week ?? 1,
        message: text.trim(),
        voice_url: null,
        image_url: null,
      });
      setText("");
      notify("تم الحفظ", "حُفظت الرسالة في حسابكِ");
      await refetch();
    } catch (e: any) {
      notify("خطأ في الحفظ", e?.message || "تعذر حفظ الرسالة");
    } finally {
      setSaving(false);
    }
  };

  const formatDate = (d: Date | string) => {
    try {
      return format(new Date(d), "d MMMM yyyy", { locale: ar });
    } catch {
      return "";
    }
  };

  return (
    <PageTemplate
      title="رسائل لطفلي"
      subtitle="هذه الرسائل محفوظة كخط زمني في حسابكِ"
      kicker="نَبضة"
      onBack={() => navigation.goBack()}
    >
      <View style={styles.infoCard}>
        <Text style={styles.infoText}>
          اكتبي لطفلكِ الآن، وستبقين قادرة على العودة لهذه اللحظات لاحقًا.
        </Text>
      </View>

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
        style={[styles.saveBtn, (!text.trim() || saving) && styles.saveBtnDisabled]}
        onPress={handleSave}
        disabled={!text.trim() || saving}
        activeOpacity={0.82}
      >
        {saving ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.saveBtnText}>حفظ الرسالة</Text>
        )}
      </TouchableOpacity>

      <Text style={styles.timelineTitle}>رسائلي السابقة ({letters.length})</Text>
      {letters.length === 0 ? (
        <Text style={styles.empty}>لا توجد رسائل محفوظة بعد</Text>
      ) : (
        letters.map((msg) => (
          <TouchableOpacity
            key={msg.id}
            style={styles.letterCard}
            onLongPress={() =>
              confirmAction("حذف الرسالة", "هل تريدين حذف هذه الرسالة؟", () =>
                deleteLetter(msg.id).catch((e: any) =>
                  notify("خطأ", e?.message || "تعذر الحذف"),
                ),
              )
            }
            onPress={() =>
              navigation.navigate("EntryDetail", { entryId: msg.id, isLetter: true })
            }
            activeOpacity={0.85}
          >
            <Text style={styles.letterDate}>{formatDate(msg.date)}</Text>
            {msg.week > 0 ? (
              <Text style={styles.letterWeek}>الأسبوع {msg.week}</Text>
            ) : null}
            <Text style={styles.letterPreview} numberOfLines={3}>
              {msg.message}
            </Text>
          </TouchableOpacity>
        ))
      )}
    </PageTemplate>
  );
}

const styles = StyleSheet.create({
  infoCard: {
    backgroundColor: "#FFF8E1",
    borderRadius: 16,
    borderWidth: 0.5,
    borderColor: "#FFD54F",
    padding: theme.spacing.md,
    marginBottom: theme.spacing.lg,
  },
  infoText: {
    fontSize: theme.fontSize.sm,
    color: "#795548",
    textAlign: "right",
    lineHeight: 22,
  },
  editorCard: {
    backgroundColor: theme.colors.white,
    borderRadius: 20,
    borderWidth: 0.5,
    borderColor: theme.colors.cardBorder,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.md,
    ...theme.shadows.sm,
  },
  salutation: {
    fontSize: theme.fontSize.base,
    fontWeight: theme.fontWeight.semiBold,
    color: theme.colors.primary,
    textAlign: "right",
    marginBottom: theme.spacing.sm,
  },
  editor: {
    fontSize: theme.fontSize.base,
    color: theme.colors.textPrimary,
    minHeight: 160,
    lineHeight: 26,
  },
  saveBtn: {
    backgroundColor: theme.colors.primary,
    borderRadius: 16,
    paddingVertical: theme.spacing.md,
    alignItems: "center",
    marginBottom: theme.spacing.xl,
  },
  saveBtnDisabled: { backgroundColor: theme.colors.gray400 },
  saveBtnText: {
    color: theme.colors.white,
    fontSize: theme.fontSize.base,
    fontWeight: theme.fontWeight.bold,
  },
  timelineTitle: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.textPrimary,
    textAlign: "right",
    marginBottom: theme.spacing.md,
  },
  empty: {
    textAlign: "right",
    color: theme.colors.textSecondary,
    fontSize: 13,
  },
  letterCard: {
    backgroundColor: "#FFF8E1",
    borderRadius: 16,
    borderWidth: 0.5,
    borderColor: "#FFD54F",
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  letterDate: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.textSecondary,
    textAlign: "right",
    marginBottom: 2,
  },
  letterWeek: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.primary,
    textAlign: "right",
    marginBottom: 4,
  },
  letterPreview: {
    fontSize: theme.fontSize.sm,
    color: "#5D4037",
    textAlign: "right",
    lineHeight: 22,
  },
});
