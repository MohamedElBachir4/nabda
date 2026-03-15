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
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";
import { babyNames, getNamesByGender, searchNames, BabyName } from "../../data/wellnessData";
import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import { toggleFavorite } from "../../store/slices/wellnessSlice";

type BabyNamesScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  "BabyNames"
>;

interface Props {
  navigation: BabyNamesScreenNavigationProp;
}

type GenderFilter = "all" | "girl" | "boy";

export default function BabyNamesScreen({ navigation }: Props) {
  const [genderFilter, setGenderFilter] = useState<GenderFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const dispatch = useAppDispatch();
  const favoriteIds = useAppSelector((state) => state.wellness.favoriteNameIds);

  const getFilteredNames = (): BabyName[] => {
    let filtered =
      genderFilter === "all" ? babyNames : getNamesByGender(genderFilter);
    if (searchQuery.trim()) {
      filtered = searchNames(searchQuery);
    }
    if (showFavoritesOnly) {
      filtered = filtered.filter((n) => favoriteIds.includes(n.id));
    }
    return filtered;
  };

  const filteredNames = getFilteredNames();

  const genderOptions: { value: GenderFilter; label: string; emoji: string }[] = [
    { value: "all", label: "الكل", emoji: "✨" },
    { value: "girl", label: "بنت", emoji: "🎀" },
    { value: "boy", label: "ولد", emoji: "🧢" },
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Text style={styles.backText}>← رجوع</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>أسماء المولود 👶</Text>
        <Text style={styles.headerSubtitle}>
          {babyNames.length} اسم مع معانيهم الجميلة
        </Text>

        {/* Search */}
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="ابحثي عن اسم..."
            placeholderTextColor={theme.colors.textLight}
            value={searchQuery}
            onChangeText={setSearchQuery}
            textAlign="right"
          />
          <Text style={styles.searchIcon}>🔍</Text>
        </View>

        {/* Gender Filter */}
        <View style={styles.filterRow}>
          {genderOptions.map((opt) => (
            <TouchableOpacity
              key={opt.value}
              style={[
                styles.filterChip,
                genderFilter === opt.value && styles.filterChipActive,
              ]}
              onPress={() => setGenderFilter(opt.value)}
              activeOpacity={0.7}
            >
              <Text style={styles.filterChipText}>
                {opt.emoji} {opt.label}
              </Text>
            </TouchableOpacity>
          ))}
          <TouchableOpacity
            style={[
              styles.filterChip,
              showFavoritesOnly && styles.filterChipFavorite,
            ]}
            onPress={() => setShowFavoritesOnly(!showFavoritesOnly)}
            activeOpacity={0.7}
          >
            <Text style={styles.filterChipText}>
              {showFavoritesOnly ? "❤️" : "🤍"} مفضلة
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.countText}>{filteredNames.length} اسم</Text>
        {filteredNames.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>🔎</Text>
            <Text style={styles.emptyText}>لا توجد أسماء تطابق البحث</Text>
          </View>
        ) : (
          filteredNames.map((name) => {
            const isFav = favoriteIds.includes(name.id);
            return (
              <View key={name.id} style={styles.nameCard}>
                <View style={styles.nameLeft}>
                  <Text style={styles.nameAr}>{name.nameAr}</Text>
                  <Text style={styles.nameLatin}>{name.name}</Text>
                  <Text style={styles.nameMeaning}>✨ {name.meaning}</Text>
                  <View style={styles.tagRow}>
                    <View style={styles.originTag}>
                      <Text style={styles.originTagText}>{name.origin}</Text>
                    </View>
                    <View
                      style={[
                        styles.genderTag,
                        {
                          backgroundColor:
                            name.gender === "girl" ? "#FCE4EC" : "#E3F2FD",
                        },
                      ]}
                    >
                      <Text
                        style={[
                          styles.genderTagText,
                          {
                            color:
                              name.gender === "girl" ? "#C2185B" : "#1565C0",
                          },
                        ]}
                      >
                        {name.gender === "girl" ? "🎀 بنت" : "🧢 ولد"}
                      </Text>
                    </View>
                  </View>
                </View>
                <TouchableOpacity
                  style={styles.heartButton}
                  onPress={() => dispatch(toggleFavorite(name.id))}
                  activeOpacity={0.7}
                >
                  <Text style={styles.heartIcon}>{isFav ? "❤️" : "🤍"}</Text>
                </TouchableOpacity>
              </View>
            );
          })
        )}
        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    backgroundColor: theme.colors.white,
    paddingTop: theme.spacing["3xl"],
    paddingHorizontal: theme.spacing.xl,
    paddingBottom: theme.spacing.lg,
    borderBottomLeftRadius: theme.borderRadius["2xl"],
    borderBottomRightRadius: theme.borderRadius["2xl"],
    ...theme.shadows.md,
  },
  backButton: {
    paddingBottom: theme.spacing.sm,
  },
  backText: {
    color: theme.colors.textSecondary,
    fontSize: theme.fontSize.base,
  },
  headerTitle: {
    fontSize: theme.fontSize["2xl"],
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.textPrimary,
    textAlign: "center",
    marginBottom: theme.spacing.xs,
  },
  headerSubtitle: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
    textAlign: "center",
    marginBottom: theme.spacing.md,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.gray100,
    borderRadius: theme.borderRadius.lg,
    paddingHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  searchInput: {
    flex: 1,
    paddingVertical: theme.spacing.sm,
    fontSize: theme.fontSize.base,
    color: theme.colors.textPrimary,
  },
  searchIcon: {
    fontSize: 18,
  },
  filterRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: theme.spacing.sm,
  },
  filterChip: {
    paddingVertical: theme.spacing.xs,
    paddingHorizontal: theme.spacing.md,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.gray100,
    borderWidth: 1,
    borderColor: theme.colors.gray200,
  },
  filterChipActive: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  filterChipFavorite: {
    backgroundColor: "#FCE4EC",
    borderColor: "#F06292",
  },
  filterChipText: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textPrimary,
    fontWeight: theme.fontWeight.medium,
  },
  content: {
    flex: 1,
    paddingHorizontal: theme.spacing.xl,
  },
  countText: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
    textAlign: "right",
    marginTop: theme.spacing.md,
    marginBottom: theme.spacing.sm,
  },
  nameCard: {
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    ...theme.shadows.sm,
  },
  nameLeft: {
    flex: 1,
    alignItems: "flex-end",
  },
  nameAr: {
    fontSize: theme.fontSize["2xl"],
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.primary,
    marginBottom: 2,
  },
  nameLatin: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.xs,
  },
  nameMeaning: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.sm,
    textAlign: "right",
  },
  tagRow: {
    flexDirection: "row",
    gap: theme.spacing.xs,
  },
  originTag: {
    backgroundColor: theme.colors.primaryLight,
    paddingVertical: 2,
    paddingHorizontal: theme.spacing.sm,
    borderRadius: theme.borderRadius.md,
  },
  originTagText: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.primary,
  },
  genderTag: {
    paddingVertical: 2,
    paddingHorizontal: theme.spacing.sm,
    borderRadius: theme.borderRadius.md,
  },
  genderTagText: {
    fontSize: theme.fontSize.xs,
    fontWeight: theme.fontWeight.medium,
  },
  heartButton: {
    padding: theme.spacing.sm,
    marginLeft: theme.spacing.md,
  },
  heartIcon: {
    fontSize: 28,
  },
  emptyState: {
    alignItems: "center",
    paddingVertical: theme.spacing["3xl"],
  },
  emptyEmoji: {
    fontSize: 60,
    marginBottom: theme.spacing.md,
  },
  emptyText: {
    fontSize: theme.fontSize.base,
    color: theme.colors.textSecondary,
  },
});
