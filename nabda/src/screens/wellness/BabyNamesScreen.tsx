import React, { useState, useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
  Platform,
} from "react-native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";
import { babyNames, BabyName } from "../../data/wellnessData";
import { useAuth } from "../../hooks/useAuth";
import { useWellness } from "../../hooks/useWellness";

type BabyNamesScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  "BabyNames"
>;

interface Props {
  navigation: BabyNamesScreenNavigationProp;
}

export default function BabyNamesScreen({ navigation }: Props) {
  const { user } = useAuth();
  const { favoriteNames, toggleFavoriteName, loading: favLoading } = useWellness(user);

  const [gender, setGender] = useState<"girl" | "boy" | "fav">("girl");
  const [search, setSearch] = useState("");

  const filteredNames = useMemo(() => {
    let list = babyNames;
    if (gender === "girl") list = list.filter((n) => n.gender === "girl");
    else if (gender === "boy") list = list.filter((n) => n.gender === "boy");
    else if (gender === "fav")
      list = list.filter((n) => favoriteNames.includes(n.id));

    if (search) {
      const q = search.toLowerCase();
      list = list.filter(
        (n) =>
          n.nameAr.includes(q) ||
          n.name.toLowerCase().includes(q) ||
          n.meaning.includes(q),
      );
    }
    return list;
  }, [gender, search, favoriteNames]);

  const renderItem = ({ item }: { item: BabyName }) => {
    const isFav = favoriteNames.includes(item.id);
    return (
      <View style={styles.nameCard}>
        <TouchableOpacity
          style={styles.heartButton}
          onPress={() => toggleFavoriteName(item.id)}
        >
          <Text style={styles.heartIcon}>{isFav ? "❤️" : "🤍"}</Text>
        </TouchableOpacity>
        <View style={styles.nameLeft}>
          <Text style={styles.nameAr}>{item.nameAr}</Text>
          <Text style={styles.nameLatin}>{item.name}</Text>
          <Text style={styles.nameMeaning}>{item.meaning}</Text>
          <View style={styles.tagRow}>
            <View style={styles.originTag}>
              <Text style={styles.originTagText}>{item.origin}</Text>
            </View>
            <View
              style={[
                styles.genderTag,
                {
                  backgroundColor:
                    item.gender === "girl" ? "#FCE4EC" : "#E3F2FD",
                },
              ]}
            >
              <Text
                style={[
                  styles.genderTagText,
                  {
                    color: item.gender === "girl" ? "#C2185B" : "#1565C0",
                  },
                ]}
              >
                {item.gender === "girl" ? "🎀 بنت" : "🧢 ولد"}
              </Text>
            </View>
          </View>
        </View>
        <View style={styles.letterBox}>
          <Text style={styles.letter}>{item.letter}</Text>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <View style={{flexDirection:"row-reverse",alignItems:"center",backgroundColor:"#ffffff",paddingHorizontal:16,paddingVertical:10,borderRadius:24,shadowColor:"#E8889A",shadowOffset:{width:0,height:4},shadowOpacity:0.12,shadowRadius:12,elevation:4,alignSelf:"flex-start"}}><Text style={{fontSize:18,color:"#E8889A",marginLeft:8}}>❯</Text><Text style={{fontSize:15,fontWeight:"700",color:"#4B5563"}}>رجوع</Text></View>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>أسماء المولود 👶</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Search */}
      <View style={styles.searchRow}>
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="ابحثي عن اسم أو معنى..."
            placeholderTextColor={theme.colors.textLight}
            value={search}
            onChangeText={setSearch}
            textAlign="right"
          />
          <Text style={styles.searchIcon}>🔍</Text>
        </View>
      </View>

      {/* Tabs */}
      <View style={styles.tabsMenu}>
        {(["girl", "boy", "fav"] as const).map((g) => (
          <TouchableOpacity
            key={g}
            style={[styles.tabItem, gender === g && styles.tabItemActive]}
            onPress={() => setGender(g)}
          >
            <Text
              style={[
                styles.tabItemText,
                gender === g && styles.tabItemTextActive,
              ]}
            >
              {g === "girl" ? "بنات 🌸" : g === "boy" ? "أولاد 💙" : "المفضلة ⭐"}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {favLoading && favoriteNames.length === 0 ? (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
        </View>
      ) : (
        <FlatList
          data={filteredNames}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={styles.emptyEmoji}>
                {gender === "fav" ? "⭐" : "🔎"}
              </Text>
              <Text style={styles.emptyText}>
                {gender === "fav"
                  ? "لم تحفظي أي أسماء في المفضلة بعد"
                  : "لم يتم العثور على نتائج تطابق بحثك"}
              </Text>
            </View>
          }
        />
      )}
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
    alignItems: "center",
    justifyContent: "space-between",
    ...theme.shadows.sm,
  },
  backButton: { padding: 4 },
  backText: { color: theme.colors.textSecondary, fontSize: 13 },
  headerTitle: {
    fontSize: theme.fontSize.xl,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.textPrimary,
  },
  searchRow: {
    backgroundColor: theme.colors.white,
    paddingHorizontal: theme.spacing.xl,
    paddingBottom: theme.spacing.md,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.gray100,
    borderRadius: theme.borderRadius.lg,
    paddingHorizontal: theme.spacing.md,
  },
  searchInput: {
    flex: 1,
    paddingVertical: theme.spacing.sm,
    fontSize: theme.fontSize.base,
    color: theme.colors.textPrimary,
  },
  searchIcon: { fontSize: 18, marginLeft: 8 },
  tabsMenu: {
    flexDirection: "row",
    backgroundColor: theme.colors.white,
    paddingHorizontal: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.cardBorder,
  },
  tabItem: {
    flex: 1,
    paddingVertical: 14,
    alignItems: "center",
    borderBottomWidth: 3,
    borderBottomColor: "transparent",
  },
  tabItemActive: {
    borderBottomColor: theme.colors.primary,
  },
  tabItemText: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    fontWeight: "500",
  },
  tabItemTextActive: {
    color: theme.colors.primary,
    fontWeight: "bold",
  },
  list: { padding: theme.spacing.xl, paddingBottom: 60 },
  nameCard: {
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
    flexDirection: "row",
    alignItems: "center",
    ...theme.shadows.sm,
  },
  letterBox: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: theme.colors.primaryLight,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: theme.spacing.md,
  },
  letter: {
    fontSize: 22,
    fontWeight: "bold",
    color: theme.colors.primary,
  },
  nameLeft: {
    flex: 1,
    alignItems: "flex-end",
  },
  nameAr: {
    fontSize: theme.fontSize.xl,
    fontWeight: "bold",
    color: theme.colors.textPrimary,
    marginBottom: 2,
  },
  nameLatin: {
    fontSize: 12,
    color: theme.colors.textSecondary,
    marginBottom: 4,
  },
  nameMeaning: {
    fontSize: 13,
    color: theme.colors.textPrimary,
    textAlign: "right",
    lineHeight: 18,
  },
  tagRow: {
    flexDirection: "row",
    gap: 6,
    marginTop: 8,
  },
  originTag: {
    backgroundColor: theme.colors.gray100,
    paddingVertical: 2,
    paddingHorizontal: 8,
    borderRadius: 4,
  },
  originTagText: {
    fontSize: 10,
    color: theme.colors.textSecondary,
  },
  genderTag: {
    paddingVertical: 2,
    paddingHorizontal: 8,
    borderRadius: 4,
  },
  genderTagText: {
    fontSize: 10,
    fontWeight: "600",
  },
  heartButton: {
    padding: 8,
  },
  heartIcon: {
    fontSize: 24,
  },
  loader: { flex: 1, justifyContent: "center", alignItems: "center" },
  emptyState: {
    alignItems: "center",
    paddingVertical: 60,
  },
  emptyEmoji: {
    fontSize: 60,
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 15,
    color: theme.colors.textSecondary,
    textAlign: "center",
  },
});
