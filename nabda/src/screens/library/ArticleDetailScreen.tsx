import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RouteProp } from "@react-navigation/native";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";
import { sampleArticles } from "../../data/libraryData";

type ArticleDetailScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  "ArticleDetail"
>;
type ArticleDetailScreenRouteProp = RouteProp<
  RootStackParamList,
  "ArticleDetail"
>;

interface Props {
  navigation: ArticleDetailScreenNavigationProp;
  route: ArticleDetailScreenRouteProp;
}

export default function ArticleDetailScreen({ navigation, route }: Props) {
  const { articleId } = route.params;
  const article = sampleArticles.find((a) => a.id === articleId);

  if (!article) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>المقال غير موجود</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}
        >
          <Text style={styles.backIcon}>→</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.favoriteButton} activeOpacity={0.7}>
          <Text style={styles.favoriteIcon}>
            {article.isFavorite ? "⭐" : "☆"}
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        {/* Article Header */}
        <View style={styles.articleHeader}>
          <View style={styles.metaRow}>
            <Text style={styles.readTime}>{article.readTime} دقائق</Text>
            <Text style={styles.category}>{article.category}</Text>
          </View>
          <Text style={styles.title}>{article.title}</Text>
          <View style={styles.tagsContainer}>
            {article.tags.map((tag, index) => (
              <View key={index} style={styles.tag}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Article Content */}
        <View style={styles.articleContent}>
          <Text style={styles.contentText}>{article.content}</Text>
        </View>

        {/* Related Articles */}
        <View style={styles.relatedSection}>
          <Text style={styles.relatedTitle}>مقالات ذات صلة</Text>
          {sampleArticles
            .filter(
              (a) => a.id !== articleId && a.category === article.category,
            )
            .slice(0, 3)
            .map((relatedArticle) => (
              <TouchableOpacity
                key={relatedArticle.id}
                style={styles.relatedCard}
                onPress={() => {
                  navigation.push("ArticleDetail", {
                    articleId: relatedArticle.id,
                  });
                }}
                activeOpacity={0.7}
              >
                <Text style={styles.relatedCardTitle}>
                  {relatedArticle.title}
                </Text>
                <Text style={styles.relatedCardMeta}>
                  {relatedArticle.readTime} دقائق
                </Text>
              </TouchableOpacity>
            ))}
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
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: theme.spacing["3xl"],
    paddingHorizontal: theme.spacing.xl,
    paddingBottom: theme.spacing.md,
    backgroundColor: theme.colors.white,
    ...theme.shadows.sm,
  },
  backButton: {
    padding: theme.spacing.sm,
  },
  backIcon: {
    fontSize: 24,
    color: theme.colors.textPrimary,
  },
  favoriteButton: {
    padding: theme.spacing.sm,
  },
  favoriteIcon: {
    fontSize: 24,
  },
  content: {
    flex: 1,
  },
  articleHeader: {
    backgroundColor: theme.colors.white,
    padding: theme.spacing.xl,
    marginBottom: theme.spacing.md,
  },
  metaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: theme.spacing.sm,
  },
  category: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.primary,
    fontWeight: theme.fontWeight.semiBold,
  },
  readTime: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textLight,
  },
  title: {
    fontSize: theme.fontSize["2xl"],
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.md,
    textAlign: "right",
    lineHeight: 32,
  },
  tagsContainer: {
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
  articleContent: {
    backgroundColor: theme.colors.white,
    padding: theme.spacing.xl,
    marginBottom: theme.spacing.md,
  },
  contentText: {
    fontSize: theme.fontSize.base,
    color: theme.colors.textPrimary,
    lineHeight: 28,
    textAlign: "right",
  },
  relatedSection: {
    backgroundColor: theme.colors.white,
    padding: theme.spacing.xl,
    marginBottom: theme.spacing.xl,
  },
  relatedTitle: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.md,
    textAlign: "right",
  },
  relatedCard: {
    backgroundColor: theme.colors.gray100,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing.sm,
  },
  relatedCardTitle: {
    fontSize: theme.fontSize.base,
    fontWeight: theme.fontWeight.medium,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.xs,
    textAlign: "right",
  },
  relatedCardMeta: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.textLight,
    textAlign: "right",
  },
  errorText: {
    fontSize: theme.fontSize.lg,
    color: theme.colors.textSecondary,
    textAlign: "center",
    marginTop: theme.spacing["3xl"],
  },
});
