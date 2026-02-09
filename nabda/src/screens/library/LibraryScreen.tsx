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
import {
  libraryCategories,
  sampleArticles,
  searchArticles,
  getFavoriteArticles,
} from "../../data/libraryData";

type LibraryScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  "Library"
>;

interface Props {
  navigation: LibraryScreenNavigationProp;
}

export default function LibraryScreen({ navigation }: Props) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<"all" | "favorites">("all");

  const displayedArticles =
    activeFilter === "favorites"
      ? getFavoriteArticles()
      : searchQuery
        ? searchArticles(searchQuery)
        : sampleArticles;

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>المكتبة</Text>
        <Text style={styles.headerSubtitle}>
          معلومات موثوقة ومعتمدة من منظمة الصحة العالمية
        </Text>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="ابحثي عن موضوع..."
            placeholderTextColor={theme.colors.textLight}
            value={searchQuery}
            onChangeText={setSearchQuery}
            textAlign="right"
          />
          <Text style={styles.searchIcon}>🔍</Text>
        </View>

        {/* Filter Buttons */}
        <View style={styles.filterContainer}>
          <TouchableOpacity
            style={[
              styles.filterButton,
              activeFilter === "all" && styles.filterButtonActive,
            ]}
            onPress={() => setActiveFilter("all")}
            activeOpacity={0.7}
          >
            <Text
              style={[
                styles.filterButtonText,
                activeFilter === "all" && styles.filterButtonTextActive,
              ]}
            >
              الكل
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.filterButton,
              activeFilter === "favorites" && styles.filterButtonActive,
            ]}
            onPress={() => setActiveFilter("favorites")}
            activeOpacity={0.7}
          >
            <Text
              style={[
                styles.filterButtonText,
                activeFilter === "favorites" && styles.filterButtonTextActive,
              ]}
            >
              ⭐ المفضلة
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.content}>
        {/* Categories Grid */}
        {!searchQuery && activeFilter === "all" && (
          <View style={styles.categoriesSection}>
            <Text style={styles.sectionTitle}>التصنيفات</Text>
            <View style={styles.categoriesGrid}>
              {libraryCategories.map((category) => (
                <TouchableOpacity
                  key={category.id}
                  style={[styles.categoryCard, { borderColor: category.color }]}
                  activeOpacity={0.7}
                  onPress={() => {
                    // Navigate to category articles
                  }}
                >
                  <Text style={styles.categoryIcon}>{category.icon}</Text>
                  <Text style={styles.categoryTitle}>{category.title}</Text>
                  <Text style={styles.categoryDescription}>
                    {category.description}
                  </Text>
                  <View
                    style={[
                      styles.categoryBadge,
                      { backgroundColor: category.color },
                    ]}
                  >
                    <Text style={styles.categoryBadgeText}>
                      {category.articleCount} مقال
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* Articles List */}
        <View style={styles.articlesSection}>
          <Text style={styles.sectionTitle}>
            {searchQuery
              ? `نتائج البحث (${displayedArticles.length})`
              : activeFilter === "favorites"
                ? "المقالات المفضلة"
                : "أحدث المقالات"}
          </Text>

          {displayedArticles.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateEmoji}>📚</Text>
              <Text style={styles.emptyStateText}>
                {searchQuery
                  ? "لم نجد نتائج لبحثك"
                  : "لا توجد مقالات مفضلة بعد"}
              </Text>
            </View>
          ) : (
            displayedArticles.map((article) => (
              <TouchableOpacity
                key={article.id}
                style={styles.articleCard}
                activeOpacity={0.7}
                onPress={() => {
                  navigation.navigate("ArticleDetail", {
                    articleId: article.id,
                  });
                }}
              >
                <View style={styles.articleHeader}>
                  <View style={styles.articleMeta}>
                    <Text style={styles.articleCategory}>
                      {
                        libraryCategories.find((c) => c.id === article.category)
                          ?.title
                      }
                    </Text>
                    <Text style={styles.articleReadTime}>
                      {article.readTime} دقائق
                    </Text>
                  </View>
                  <TouchableOpacity style={styles.favoriteButton}>
                    <Text style={styles.favoriteIcon}>
                      {article.isFavorite ? "⭐" : "☆"}
                    </Text>
                  </TouchableOpacity>
                </View>

                <Text style={styles.articleTitle}>{article.title}</Text>

                <View style={styles.articleTags}>
                  {article.tags.slice(0, 3).map((tag, index) => (
                    <View key={index} style={styles.tag}>
                      <Text style={styles.tagText}>{tag}</Text>
                    </View>
                  ))}
                </View>
              </TouchableOpacity>
            ))
          )}
        </View>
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
    ...theme.shadows.sm,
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
    marginBottom: theme.spacing.lg,
    lineHeight: 20,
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
    fontSize: 20,
    marginLeft: theme.spacing.sm,
  },
  filterContainer: {
    flexDirection: "row",
    gap: theme.spacing.sm,
  },
  filterButton: {
    flex: 1,
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    backgroundColor: theme.colors.gray100,
    alignItems: "center",
  },
  filterButtonActive: {
    backgroundColor: theme.colors.primary,
  },
  filterButtonText: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
    fontWeight: theme.fontWeight.medium,
  },
  filterButtonTextActive: {
    color: theme.colors.white,
    fontWeight: theme.fontWeight.semiBold,
  },
  content: {
    flex: 1,
  },
  categoriesSection: {
    padding: theme.spacing.xl,
  },
  sectionTitle: {
    fontSize: theme.fontSize.xl,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.md,
    textAlign: "right",
  },
  categoriesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: theme.spacing.md,
  },
  categoryCard: {
    width: "47%",
    backgroundColor: theme.colors.white,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.xl,
    borderWidth: 2,
    ...theme.shadows.sm,
  },
  categoryIcon: {
    fontSize: 40,
    marginBottom: theme.spacing.sm,
    textAlign: "center",
  },
  categoryTitle: {
    fontSize: theme.fontSize.base,
    fontWeight: theme.fontWeight.semiBold,
    color: theme.colors.textPrimary,
    textAlign: "center",
    marginBottom: theme.spacing.xs,
  },
  categoryDescription: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.textSecondary,
    textAlign: "center",
    marginBottom: theme.spacing.sm,
    lineHeight: 16,
  },
  categoryBadge: {
    paddingVertical: theme.spacing.xs,
    paddingHorizontal: theme.spacing.sm,
    borderRadius: theme.borderRadius.md,
    alignSelf: "center",
  },
  categoryBadgeText: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.white,
    fontWeight: theme.fontWeight.semiBold,
  },
  articlesSection: {
    padding: theme.spacing.xl,
  },
  articleCard: {
    backgroundColor: theme.colors.white,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing.md,
    ...theme.shadows.sm,
  },
  articleHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: theme.spacing.sm,
  },
  articleMeta: {
    flexDirection: "row",
    gap: theme.spacing.sm,
  },
  articleCategory: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.primary,
    fontWeight: theme.fontWeight.semiBold,
  },
  articleReadTime: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.textLight,
  },
  favoriteButton: {
    padding: theme.spacing.xs,
  },
  favoriteIcon: {
    fontSize: 20,
  },
  articleTitle: {
    fontSize: theme.fontSize.base,
    fontWeight: theme.fontWeight.semiBold,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.sm,
    textAlign: "right",
    lineHeight: 22,
  },
  articleTags: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: theme.spacing.xs,
  },
  tag: {
    backgroundColor: theme.colors.primaryLight,
    paddingVertical: theme.spacing.xs,
    paddingHorizontal: theme.spacing.sm,
    borderRadius: theme.borderRadius.md,
  },
  tagText: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.primary,
  },
  emptyState: {
    alignItems: "center",
    paddingVertical: theme.spacing["3xl"],
  },
  emptyStateEmoji: {
    fontSize: 60,
    marginBottom: theme.spacing.md,
  },
  emptyStateText: {
    fontSize: theme.fontSize.base,
    color: theme.colors.textSecondary,
    textAlign: "center",
  },
});
