import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Platform,
} from "react-native";
import { ScrollWrapper } from "../../components/ScrollWrapper";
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
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
        <View style={{flexDirection:"row-reverse",alignItems:"center",backgroundColor:"#ffffff",paddingHorizontal:16,paddingVertical:10,borderRadius:24,shadowColor:"#E8889A",shadowOffset:{width:0,height:4},shadowOpacity:0.12,shadowRadius:12,elevation:4,alignSelf:"flex-start"}}><Text style={{fontSize:18,color:"#E8889A",marginLeft:8}}>❯</Text><Text style={{fontSize:15,fontWeight:"700",color:"#4B5563"}}>رجوع</Text></View>
      </TouchableOpacity>

      <View style={styles.header}>
        <Text style={styles.title}>بحث ذكي 🔍</Text>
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
      </View>

      <ScrollWrapper style={styles.scroll} showsVerticalScrollIndicator={false}>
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
                <View style={{flexDirection:"row-reverse",alignItems:"center",backgroundColor:"#ffffff",paddingHorizontal:16,paddingVertical:10,borderRadius:24,shadowColor:"#E8889A",shadowOffset:{width:0,height:4},shadowOpacity:0.12,shadowRadius:12,elevation:4,alignSelf:"flex-start"}}><Text style={{fontSize:18,color:"#E8889A",marginLeft:8}}>❯</Text><Text style={{fontSize:15,fontWeight:"700",color:"#4B5563"}}>رجوع</Text></View>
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
                <View style={{flexDirection:"row-reverse",alignItems:"center",backgroundColor:"#ffffff",paddingHorizontal:16,paddingVertical:10,borderRadius:24,shadowColor:"#E8889A",shadowOffset:{width:0,height:4},shadowOpacity:0.12,shadowRadius:12,elevation:4,alignSelf:"flex-start"}}><Text style={{fontSize:18,color:"#E8889A",marginLeft:8}}>❯</Text><Text style={{fontSize:15,fontWeight:"700",color:"#4B5563"}}>رجوع</Text></View>
              </TouchableOpacity>
            ))}
          </View>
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
  header: { paddingHorizontal: theme.spacing.xl, paddingBottom: theme.spacing.lg },
  title: { fontSize: theme.fontSize["2xl"], fontWeight: theme.fontWeight.bold, color: theme.colors.textPrimary, textAlign: "right", marginBottom: theme.spacing.md },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.white,
    borderRadius: 16,
    borderWidth: 0.5,
    borderColor: theme.colors.cardBorder,
    paddingHorizontal: theme.spacing.md,
    shadowColor: "#E8889A",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  searchIcon: { fontSize: 18, marginRight: theme.spacing.sm },
  searchInput: { flex: 1, paddingVertical: theme.spacing.md, fontSize: theme.fontSize.base, color: theme.colors.textPrimary },
  scroll: { flex: 1, paddingHorizontal: theme.spacing.xl },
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
