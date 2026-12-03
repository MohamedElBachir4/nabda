import React, { useCallback } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { format } from "date-fns";
import { ar } from "date-fns/locale";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { PageTemplate } from "../../components/PageTemplate";
import { theme } from "../../constants/theme";
import { useAuth } from "../../hooks/useAuth";
import { useJournal } from "../../hooks/useJournal";
import { getMoodByType } from "../../data/journalData";
import { Icon } from "../../ui";

type JournalNavigationProp = StackNavigationProp<RootStackParamList, "Journal">;
interface Props {
  navigation: JournalNavigationProp;
}

export default function JournalScreen({ navigation }: Props) {
  const { user } = useAuth();
  const { entries, letters, loading, refetch } = useJournal(user);

  useFocusEffect(
    useCallback(() => {
      refetch().catch(() => undefined);
    }, [refetch]),
  );

  const actions = [
    {
      label: "اكتبي اليوم",
      sub: "يومية مع المزاج",
      color: theme.colors.creamGold,
      onPress: () => navigation.navigate("NewEntry", { isLetter: false }),
    },
    {
      label: "أسئلة للتأمل",
      sub: "إلهام سريع",
      color: theme.colors.lavender,
      onPress: () => navigation.navigate("JournalPrompts"),
    },
    {
      label: "رسالة لطفلي",
      sub: "خط زمني عاطفي",
      color: theme.colors.rose,
      onPress: () => navigation.navigate("BabyLetters"),
    },
  ];

  return (
    <PageTemplate
      title="يومياتك"
      subtitle="كل ما تكتبينه يُحفظ في حسابكِ ويمكنكِ الرجوع إليه"
      kicker="نَبضة"
      onBack={() => navigation.goBack()}
    >
      <View style={s.actions}>
        {actions.map((a) => (
          <TouchableOpacity key={a.label} style={s.action} onPress={a.onPress} activeOpacity={0.85}>
            <View style={[s.actionDot, { backgroundColor: a.color + "33" }]} />
            <Text style={s.actionLabel}>{a.label}</Text>
            <Text style={s.actionSub}>{a.sub}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={s.sectionHead}>
        <TouchableOpacity onPress={() => navigation.navigate("NewEntry", { isLetter: false })}>
          <Text style={s.addLink}>+ يومية جديدة</Text>
        </TouchableOpacity>
        <Text style={s.sectionTitle}>يومياتي المحفوظة</Text>
      </View>

      {loading && entries.length === 0 ? (
        <ActivityIndicator color={theme.colors.primary} style={{ marginVertical: 24 }} />
      ) : entries.length === 0 ? (
        <View style={s.empty}>
          <Text style={s.emptyTitle}>لا توجد يوميات بعد</Text>
          <Text style={s.emptySub}>اضغطي «اكتبي اليوم» لحفظ أول مشاركة في حسابكِ</Text>
        </View>
      ) : (
        entries.map((entry) => {
          const mood = entry.mood ? getMoodByType(entry.mood) : null;
          return (
            <TouchableOpacity
              key={entry.id}
              style={s.card}
              activeOpacity={0.85}
              onPress={() =>
                navigation.navigate("EntryDetail", { entryId: entry.id, isLetter: false })
              }
            >
              <View style={s.cardTop}>
                <Text style={s.cardDate}>
                  {format(new Date(entry.date), "EEEE d MMM yyyy", { locale: ar })}
                </Text>
                {mood ? <Text style={s.mood}>{mood.emoji}</Text> : null}
              </View>
              <Text style={s.cardWeek}>الأسبوع {entry.week}</Text>
              <Text style={s.cardText} numberOfLines={3}>
                {entry.text || "بدون نص — تحتوي وسائط"}
              </Text>
              <View style={s.cardMeta}>
                {entry.image_url ? <Text style={s.metaChip}>صورة</Text> : null}
                {entry.voice_url ? <Text style={s.metaChip}>صوت</Text> : null}
                <Icon name="chevronLeft" size={14} color={theme.colors.gray400} />
              </View>
            </TouchableOpacity>
          );
        })
      )}

      {letters.length > 0 ? (
        <>
          <Text style={[s.sectionTitle, { marginTop: 20 }]}>رسائل لطفلي ({letters.length})</Text>
          {letters.slice(0, 3).map((letter) => (
            <TouchableOpacity
              key={letter.id}
              style={[s.card, s.letterCard]}
              activeOpacity={0.85}
              onPress={() =>
                navigation.navigate("EntryDetail", { entryId: letter.id, isLetter: true })
              }
            >
              <Text style={s.cardDate}>
                {format(new Date(letter.date), "d MMM yyyy", { locale: ar })}
              </Text>
              <Text style={s.cardText} numberOfLines={2}>
                {letter.message}
              </Text>
            </TouchableOpacity>
          ))}
          <TouchableOpacity onPress={() => navigation.navigate("BabyLetters")}>
            <Text style={s.moreLink}>عرض كل الرسائل</Text>
          </TouchableOpacity>
        </>
      ) : null}
    </PageTemplate>
  );
}

const s = StyleSheet.create({
  actions: { flexDirection: "row-reverse", gap: 10, marginBottom: 20 },
  action: {
    flex: 1,
    backgroundColor: theme.colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: theme.colors.hairline,
    padding: 12,
    alignItems: "flex-end",
    ...theme.shadows.sm,
  },
  actionDot: { width: 10, height: 10, borderRadius: 5, marginBottom: 8 },
  actionLabel: { fontWeight: "800", color: theme.colors.ink, fontSize: 13, textAlign: "right" },
  actionSub: { marginTop: 2, color: theme.colors.textSecondary, fontSize: 11, textAlign: "right" },
  sectionHead: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  sectionTitle: {
    textAlign: "right",
    fontSize: 17,
    fontWeight: "800",
    color: theme.colors.ink,
  },
  addLink: { color: theme.colors.primary, fontWeight: "800", fontSize: 13 },
  empty: {
    backgroundColor: theme.colors.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: theme.colors.hairline,
    padding: 20,
    alignItems: "flex-end",
  },
  emptyTitle: { fontWeight: "800", color: theme.colors.ink, marginBottom: 6 },
  emptySub: { color: theme.colors.textSecondary, textAlign: "right", lineHeight: 20, fontSize: 13 },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: theme.colors.hairline,
    padding: 14,
    marginBottom: 10,
    ...theme.shadows.sm,
  },
  letterCard: { backgroundColor: "#FFF8E1", borderColor: "#FFE082" },
  cardTop: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cardDate: { color: theme.colors.textSecondary, fontSize: 12, fontWeight: "600" },
  mood: { fontSize: 18 },
  cardWeek: { marginTop: 4, color: theme.colors.primary, fontSize: 12, fontWeight: "700", textAlign: "right" },
  cardText: {
    marginTop: 8,
    color: theme.colors.textPrimary,
    fontSize: 14,
    lineHeight: 22,
    textAlign: "right",
  },
  cardMeta: {
    marginTop: 10,
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 8,
  },
  metaChip: {
    backgroundColor: theme.colors.primaryLight,
    color: theme.colors.primaryDark,
    overflow: "hidden",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
    fontSize: 11,
    fontWeight: "700",
  },
  moreLink: {
    textAlign: "center",
    color: theme.colors.primary,
    fontWeight: "800",
    marginTop: 4,
    marginBottom: 8,
  },
});
