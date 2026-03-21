import React from "react";
import { StackNavigationProp } from "@react-navigation/stack";
import { RouteProp } from "@react-navigation/native";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";
import { View, Text, StyleSheet, TouchableOpacity, Share, Platform } from "react-native";
import { ScrollWrapper } from "../../components/ScrollWrapper";
import { sampleArticles } from "../../data/libraryData";

type Prop = { navigation: StackNavigationProp<RootStackParamList, "Article">; route: RouteProp<RootStackParamList, "Article"> };

export default function ArticleDetailScreen({ navigation, route }: Prop) {
  const { title: fallbackTitle, articleId } = route.params ?? { title: "المقالة", articleId: "" };
  
  const article = sampleArticles.find(a => a.id === articleId) || {
    title: fallbackTitle,
    content: "هذا المحتوى سيتوفر قريبًا. نحن نعمل على إضافة مقالات عالية الجودة مستندة إلى إرشادات منظمة الصحة العالمية (OMS).",
  };

  const onShare = async () => {
    try {
      await Share.share({
        message: `${article.title}\n\n${article.content}\n\nتمت المشاركة من تطبيق نَبضة 🌸`,
      });
    } catch (error) {
      console.log(error);
    }
  };

  // Simple rich text renderer for basic Markdown-like syntax
  const renderContent = (text: string) => {
    return text.split("\n").map((line, i) => {
      if (line.startsWith("**") && line.endsWith("**")) {
        return <Text key={i} style={s.boldLine}>{line.replace(/\*\*/g, "")}</Text>;
      }
      if (line.startsWith("- ")) {
        return (
          <View key={i} style={s.bulletRow}>
            <Text style={s.bulletPoint}>•</Text>
            <Text style={s.bulletText}>{line.substring(2)}</Text>
          </View>
        );
      }
      if (line.trim() === "") return <View key={i} style={{ height: 12 }} />;
      return <Text key={i} style={s.paragraph}>{line}</Text>;
    });
  };

  return (
    <View style={s.container}>
      <View style={s.nav}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={s.back}>
          <View style={{flexDirection:"row-reverse",alignItems:"center",backgroundColor:"#ffffff",paddingHorizontal:16,paddingVertical:10,borderRadius:24,shadowColor:"#E8889A",shadowOffset:{width:0,height:4},shadowOpacity:0.12,shadowRadius:12,elevation:4,alignSelf:"flex-start"}}><Text style={{fontSize:18,color:"#E8889A",marginLeft:8}}>❯</Text><Text style={{fontSize:15,fontWeight:"700",color:"#4B5563"}}>رجوع</Text></View>
        </TouchableOpacity>
        <View style={s.actions}>
          <TouchableOpacity onPress={onShare} style={s.actionBtn}>
            <Text style={{ fontSize: 18 }}>🔗</Text>
          </TouchableOpacity>
          <TouchableOpacity style={s.actionBtn} onPress={() => alert("نسخة صوتية ستتوفر قريبًا 🎙️")}>
            <Text style={{ fontSize: 18 }}>🔊</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollWrapper 
        contentContainerStyle={[
          s.content,
          Platform.OS === "web" ? { maxWidth: 700, alignSelf: "center", width: "100%" as any } : {}
        ] as any} 
        showsVerticalScrollIndicator={false}
      >
        <Text style={s.title}>{article.title}</Text>
        <View style={s.bodyCard}>
          {renderContent(article.content)}
        </View>
        <View style={s.footer}>
          <Text style={s.source}>📋 المصدر: إرشادات OMS الدولية</Text>
          <Text style={s.appNote}>نَبضة: مرافقتكِ الموثوقة طوال 9 أشهر</Text>
        </View>
        <View style={{ height: 60 }} />
      </ScrollWrapper>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  nav: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 24, paddingTop: 64, marginBottom: 16 },
  back: { padding: 8 },
  backTxt: { fontSize: 13, color: theme.colors.textSecondary },
  actions: { flexDirection: "row", gap: 12 },
  actionBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: theme.colors.white, justifyContent: "center", alignItems: "center", ...theme.shadows.sm },
  content: { padding: 24, flexGrow: 1 },
  title: { fontSize: 24, fontWeight: "700", color: theme.colors.textPrimary, textAlign: "right", marginBottom: 24, lineHeight: 34 },
  bodyCard: { backgroundColor: theme.colors.white, borderRadius: 24, padding: 24, marginBottom: 24, ...theme.shadows.md },
  paragraph: { fontSize: 16, color: theme.colors.textPrimary, lineHeight: 28, textAlign: "right", marginBottom: 8 },
  boldLine: { fontSize: 18, fontWeight: "bold", color: theme.colors.textPrimary, textAlign: "right", marginTop: 16, marginBottom: 12 },
  bulletRow: { flexDirection: "row-reverse", marginBottom: 8, paddingRight: 4 },
  bulletPoint: { color: theme.colors.primary, fontSize: 18, marginLeft: 8 },
  bulletText: { flex: 1, fontSize: 15, color: theme.colors.textPrimary, textAlign: "right", lineHeight: 24 },
  footer: { alignItems: "center", marginTop: 16 },
  source: { fontSize: 12, color: theme.colors.textSecondary, marginBottom: 8 },
  appNote: { fontSize: 12, color: theme.colors.primary, fontWeight: "600" },
});
