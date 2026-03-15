import React from "react";
import { StackNavigationProp } from "@react-navigation/stack";
import { RouteProp } from "@react-navigation/native";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";

type Prop = { navigation: StackNavigationProp<RootStackParamList, "Article">; route: RouteProp<RootStackParamList, "Article"> };

const ARTICLES: Record<string, { body: string; source?: string }> = {
  "bf-positions": { body: "الوضعية الكلاسيكية: أمسكي رأس طفلك بيدك وتأكدي من أن بطنه ملاصق لبطنك. وضعية الكرة: احملي طفلك من تحت ذراعك كالكرة. وضعية الاستلقاء: مريحة جدًا ليلًا.", source: "WHO" },
  "bf-issues": { body: "تشقق الحلمات: استخدمي كريم اللانولين. احتقان الثدي: أرضعي كثيرًا أو احلبي. إذا استمرت المشكلة استشيري مرشدة رضاعة.", source: "WHO" },
  default: { body: "هذا المحتوى سيتوفر قريبًا. نحن نعمل على إضافة مقالات عالية الجودة مستندة إلى إرشادات منظمة الصحة العالمية.", source: "WHO" },
};

export default function ArticleDetailScreen({ navigation, route }: Prop) {
  const { title, articleId } = route.params ?? { title: "المقالة", articleId: "default" };
  const content = ARTICLES[articleId] ?? ARTICLES.default;

  return (
    <View style={s.container}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={s.back}>
        <Text style={s.backTxt}>← رجوع</Text>
      </TouchableOpacity>
      <ScrollView contentContainerStyle={s.content}>
        <Text style={s.title}>{title}</Text>
        <View style={s.bodyCard}>
          <Text style={s.body}>{content.body}</Text>
        </View>
        {content.source && (
          <View style={s.sourceRow}>
            <Text style={s.source}>📋 المصدر: {content.source}</Text>
          </View>
        )}
        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background, paddingTop: 64 },
  back: { paddingHorizontal: 32, marginBottom: 8 },
  backTxt: { fontSize: 13, color: theme.colors.textSecondary },
  content: { padding: 32 },
  title: { fontSize: 24, fontWeight: "700", color: theme.colors.textPrimary, textAlign: "right", marginBottom: 20, lineHeight: 34 },
  bodyCard: { backgroundColor: theme.colors.white, borderRadius: 20, borderWidth: 0.5, borderColor: theme.colors.cardBorder, padding: 24, marginBottom: 16, shadowColor: "#E8889A", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.07, shadowRadius: 12, elevation: 2 },
  body: { fontSize: 16, color: theme.colors.textPrimary, lineHeight: 28, textAlign: "right" },
  sourceRow: { paddingHorizontal: 8 },
  source: { fontSize: 12, color: theme.colors.textSecondary, textAlign: "right" },
});
