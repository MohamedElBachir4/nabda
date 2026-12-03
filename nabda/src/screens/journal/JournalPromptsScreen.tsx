import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { PageTemplate } from "../../components/PageTemplate";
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
    <PageTemplate
      title="أسئلة للتأمل"
      subtitle="اختاري سؤالًا يلهمك للكتابة اليوم"
      kicker="نَبضة"
      onBack={() => navigation.goBack()}
    >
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
    </PageTemplate>
  );
}

const styles = StyleSheet.create({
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
    shadowColor: "#E11D48",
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
