import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
} from "react-native";
import { PageTemplate } from "../../components/PageTemplate";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";
import { sampleArticles, libraryCategories } from "../../data/libraryData";

type SmartSearchNavigationProp = StackNavigationProp<RootStackParamList, "SmartSearch">;
interface Props { navigation: SmartSearchNavigationProp; }

const RECENT_SEARCHES = ["غثيان", "ألم في الظهر", "نوم مريح", "تمارين آمنة", "أذكار"];

export default function SmartSearchScreen({ navigation }: Props) {
  const [query, setQuery] = useState("");

  const filtered = query.trim()
    ? sampleArticles.filter((r) => {
        const q = query.toLowerCase();
        return (
          r.title.toLowerCase().includes(q) ||
          r.content.toLowerCase().includes(q) ||
          r.tags.some(t => t.toLowerCase().includes(q))
        );
      })
    : [];

  const getCategoryName = (catId: string) => {
    return libraryCategories.find(c => c.id === catId)?.title || "المكتبة";
  };

  return (
    <PageTemplate
      title="بحث ذكي"
      kicker="نَبضة"
      onBack={() => navigation.goBack()}
    >
      <View style={styles.searchBar}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="اكتبي عرضًا أو سؤالًا..."
          placeholderTextColor={theme.colors.textLight}
          value={query}
          onChangeText={setQuery}
          textAlign="right"
          autoFocus
        />
      </View>

      {query.trim() === "" ? (
        <View style={styles.recentSection}>
          <Text style={styles.recentTitle}>🕐 عمليات بحث سابقة</Text>
          {RECENT_SEARCHES.map((term) => (
            <TouchableOpacity
              key={term}
              style={styles.recentRow}
              onPress={() => setQuery(term)}
              activeOpacity={0.7}
            >
              <Text style={styles.recentArrow}>‹</Text>
              <Text style={styles.recentText}>{term}</Text>
            </TouchableOpacity>
          ))}
        </View>
      ) : filtered.length === 0 ? (
        <View style={styles.noResults}>
          <Text style={styles.noResultsEmoji}>🔎</Text>
          <Text style={styles.noResultsText}>لا توجد نتائج لـ {`"${query}"`}</Text>
          <Text style={styles.noResultsSub}>جربي كلمة مختلفة مثل "غثيان" أو "نوم"</Text>
        </View>
      ) : (
        <View style={styles.results}>
          <Text style={styles.resultCount}>تم العثور على {filtered.length} نتيجة</Text>
          {filtered.map((r) => (
            <TouchableOpacity
              key={r.id}
              style={styles.resultRow}
              onPress={() => navigation.navigate("Article", { articleId: r.id, title: r.title })}
              activeOpacity={0.75}
            >
              <View style={styles.resultTextBlock}>
                <Text style={styles.resultTitle}>{r.title}</Text>
                <Text style={styles.resultSection}>{getCategoryName(r.category)}</Text>
              </View>
              <Text style={styles.resultArrow}>‹</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </PageTemplate>
  );
}

const styles = StyleSheet.create({
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.white,
    borderRadius: 16,
    borderWidth: 0.5,
    borderColor: theme.colors.cardBorder,
    paddingHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.lg,
    shadowColor: "#E11D48",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  searchIcon: { fontSize: 18, marginRight: theme.spacing.sm },
  searchInput: { flex: 1, paddingVertical: theme.spacing.md, fontSize: theme.fontSize.base, color: theme.colors.textPrimary },
  recentSection: {},
  recentTitle: { fontSize: theme.fontSize.base, fontWeight: theme.fontWeight.semiBold, color: theme.colors.textSecondary, textAlign: "right", marginBottom: theme.spacing.sm },
  recentRow: {
    backgroundColor: theme.colors.white,
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: theme.colors.cardBorder,
    padding: theme.spacing.md,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: theme.spacing.sm,
  },
  recentText: { fontSize: theme.fontSize.base, color: theme.colors.textPrimary },
  recentArrow: { color: theme.colors.textLight, fontSize: 16 },
  noResults: { alignItems: "center", paddingVertical: theme.spacing["3xl"] },
  noResultsEmoji: { fontSize: 56, marginBottom: theme.spacing.md },
  noResultsText: { fontSize: theme.fontSize.base, color: theme.colors.textPrimary, textAlign: "center", fontWeight: theme.fontWeight.semiBold },
  noResultsSub: { fontSize: theme.fontSize.sm, color: theme.colors.textSecondary, marginTop: 4 },
  results: {},
  resultCount: { fontSize: 12, color: theme.colors.textSecondary, textAlign: "right", marginBottom: theme.spacing.md },
  resultRow: {
    backgroundColor: theme.colors.white,
    borderRadius: 14,
    borderWidth: 0.5,
    borderColor: theme.colors.cardBorder,
    padding: theme.spacing.md,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: theme.spacing.sm,
  },
  resultTextBlock: { flex: 1, alignItems: "flex-end" },
  resultTitle: { fontSize: theme.fontSize.base, fontWeight: theme.fontWeight.semiBold, color: theme.colors.textPrimary, textAlign: "right" },
  resultSection: { fontSize: theme.fontSize.xs, color: theme.colors.primary, marginTop: 2 },
  resultArrow: { color: theme.colors.textLight, fontSize: 16, marginLeft: theme.spacing.sm },
});
