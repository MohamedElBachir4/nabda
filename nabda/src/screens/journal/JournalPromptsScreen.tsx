import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
} from "react-native";
import { ScrollWrapper } from "../../components/ScrollWrapper";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";

type JournalPromptsNavigationProp = StackNavigationProp<RootStackParamList, "JournalPrompts">;
interface Props { navigation: JournalPromptsNavigationProp; }

const PROMPTS = [
  { emoji: "💫", text: "كيف عرفتِ بحملك؟", placeholder: "يوم عرفتُ بحملي كان..." },
  { emoji: "🌸", text: "أجمل لحظة في رحلة حملك", placeholder: "أجمل لحظة عشتها خلال الحمل كانت..." },
  { emoji: "💪", text: "أصعب يوم مررتِ به", placeholder: "أصعب يوم كان عندما..." },
  { emoji: "🌟", text: "ما الذي علّمتكِ إياه هذه التجربة؟", placeholder: "علّمتني هذه الرحلة أن..." },
];

export default function JournalPromptsScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
        <View style={{flexDirection:"row-reverse",alignItems:"center",backgroundColor:"#ffffff",paddingHorizontal:16,paddingVertical:10,borderRadius:24,shadowColor:"#E8889A",shadowOffset:{width:0,height:4},shadowOpacity:0.12,shadowRadius:12,elevation:4,alignSelf:"flex-start"}}><Text style={{fontSize:18,color:"#E8889A",marginLeft:8}}>❯</Text><Text style={{fontSize:15,fontWeight:"700",color:"#4B5563"}}>رجوع</Text></View>
      </TouchableOpacity>

      <ScrollWrapper style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>أسئلة للتأمل 💡</Text>
        <Text style={styles.subtitle}>
          اختاري سؤالًا يلهمك للكتابة اليوم
        </Text>

        {PROMPTS.map((prompt, i) => (
          <TouchableOpacity
            key={i}
            style={styles.promptCard}
            onPress={() =>
              navigation.navigate("NewEntry", {
                isLetter: false,
                promptText: prompt.placeholder,
              })
            }
            activeOpacity={0.78}
          >
            <Text style={styles.promptEmoji}>{prompt.emoji}</Text>
            <View style={styles.promptRight}>
              <Text style={styles.promptText}>{prompt.text}</Text>
              <Text style={styles.promptHint}>اضغطي للكتابة ←</Text>
            </View>
          </TouchableOpacity>
        ))}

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
  scroll: { flex: 1 },
  content: { padding: theme.spacing.xl },
  title: { fontSize: theme.fontSize["2xl"], fontWeight: theme.fontWeight.bold, color: theme.colors.textPrimary, textAlign: "right", marginBottom: theme.spacing.xs },
  subtitle: { fontSize: theme.fontSize.sm, color: theme.colors.textSecondary, textAlign: "right", marginBottom: theme.spacing.xl },
  promptCard: {
    backgroundColor: theme.colors.white,
    borderRadius: 20,
    borderWidth: 0.5,
    borderColor: theme.colors.cardBorder,
    padding: theme.spacing.lg,
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.md,
    marginBottom: theme.spacing.md,
    shadowColor: "#E8889A",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.07,
    shadowRadius: 10,
    elevation: 2,
  },
  promptEmoji: { fontSize: 36 },
  promptRight: { flex: 1, alignItems: "flex-end" },
  promptText: { fontSize: theme.fontSize.base, fontWeight: theme.fontWeight.semiBold, color: theme.colors.textPrimary, textAlign: "right", lineHeight: 24 },
  promptHint: { fontSize: theme.fontSize.xs, color: theme.colors.primary, marginTop: 6 },
});
