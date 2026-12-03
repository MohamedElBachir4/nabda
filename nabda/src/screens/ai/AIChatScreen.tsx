import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Platform,
  KeyboardAvoidingView,
  FlatList,
  ActivityIndicator,
} from "react-native";
import { ScrollWrapper } from "../../components/ScrollWrapper";
import { PageTemplate } from "../../components/PageTemplate";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";
import { useAIChat } from "../../hooks/useAIChat";


type AIChatScreenNavigationProp = StackNavigationProp<RootStackParamList, "AIChat">;
interface Props { navigation: AIChatScreenNavigationProp; }

export default function AIChatScreen({ navigation }: Props) {
  const { messages, sendMessage, isTyping } = useAIChat();
  const [inputText, setInputText] = useState("");

  const handleSend = () => {
    if (!inputText.trim()) return;
    sendMessage(inputText);
    setInputText("");
  };

  const handleSuggestion = (suggestion: string) => {
    sendMessage(suggestion);
  };

  const renderMessage = ({ item }: { item: any }) => {
    const isAi = item.sender === "ai";
    return (
      <View style={[styles.messageRow, isAi ? styles.aiRow : styles.userRow]}>
        <View style={[styles.bubble, isAi ? styles.aiBubble : styles.userBubble]}>
          <Text style={[styles.messageText, isAi ? styles.aiText : styles.userText]}>
            {item.text}
          </Text>
          <Text style={styles.timestamp}>
            {item.timestamp.toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit" })}
          </Text>
        </View>
        {isAi && item.suggestions && item.suggestions.length > 0 && (
          <View style={styles.suggestionsContainer}>
            {item.suggestions.map((s: string, i: number) => (
              <TouchableOpacity
                key={i}
                style={styles.suggestionChip}
                onPress={() => handleSuggestion(s)}
              >
                <Text style={styles.suggestionText}>{s}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>
    );
  };

  const Container = Platform.OS === "web" ? View : KeyboardAvoidingView;

  return (
    <PageTemplate
      title="نَبضة الذكية"
      kicker="نَبضة"
      onBack={() => navigation.goBack()}
      right={
        <View style={styles.onlineBadge}>
          <View style={styles.dot} />
          <Text style={styles.onlineText}>متصل الآن</Text>
        </View>
      }
      scroll={false}
      bottomInset={0}
    >
      <Container
        style={styles.container}
        {...(Platform.OS !== "web" ? {
          behavior: Platform.OS === "ios" ? "padding" : undefined,
          keyboardVerticalOffset: Platform.OS === "ios" ? 90 : 0
        } : {})}
      >
        {/* Chat Area */}
        <ScrollWrapper
          style={{ flex: 1 }}
          contentContainerStyle={styles.chatContent}
          showsVerticalScrollIndicator={false}
        >
          {messages.map((item) => (
            <React.Fragment key={item.id}>
              {renderMessage({ item })}
            </React.Fragment>
          ))}
          {isTyping && (
            <View style={styles.typingIndicator}>
              <ActivityIndicator size="small" color={theme.colors.primary} />
              <Text style={styles.typingText}>نبضة تكتب...</Text>
            </View>
          )}
        </ScrollWrapper>

        {/* Input Area */}
        <View style={styles.inputContainer}>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              placeholder="اسألي أي شيء..."
              value={inputText}
              onChangeText={setInputText}
              multiline
              textAlign="right"
            />
            <TouchableOpacity
              style={[styles.sendButton, !inputText.trim() && styles.sendButtonDisabled]}
              onPress={handleSend}
              disabled={!inputText.trim()}
            >
              <Text style={styles.sendIcon}>↑</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Container>
    </PageTemplate>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    minHeight: 0,
    ...(Platform.OS === "web" ? { height: "100%" as any } : {}),
  },
  onlineBadge: { flexDirection: "row", alignItems: "center", marginTop: 2 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: "#4CAF50", marginLeft: 4 },
  onlineText: { fontSize: 10, color: "#4CAF50", fontWeight: theme.fontWeight.medium },
  chatContent: { 
    paddingVertical: theme.spacing.md,
    paddingBottom: theme.spacing["2xl"],
  },
  messageRow: { marginBottom: theme.spacing.lg, maxWidth: "85%" },
  aiRow: { alignSelf: "flex-start", alignItems: "flex-start" },
  userRow: { alignSelf: "flex-end", alignItems: "flex-end" },
  bubble: { padding: theme.spacing.md, borderRadius: theme.borderRadius.xl, ...theme.shadows.sm },
  aiBubble: { backgroundColor: theme.colors.white, borderBottomLeftRadius: 6, borderWidth: 1, borderColor: theme.colors.hairline },
  userBubble: { backgroundColor: theme.colors.primary, borderBottomRightRadius: 6 },
  messageText: { fontSize: 15, lineHeight: 22 },
  aiText: { color: theme.colors.textPrimary, textAlign: "right" },
  userText: { color: theme.colors.white, textAlign: "right" },
  timestamp: { fontSize: 9, color: theme.colors.textLight, marginTop: 4, textAlign: "left" },
  suggestionsContainer: { flexDirection: "row", flexWrap: "wrap", marginTop: theme.spacing.sm, gap: 8, justifyContent: "flex-end" },
  suggestionChip: { backgroundColor: theme.colors.primaryLight, paddingHorizontal: 12, paddingVertical: 7, borderRadius: theme.borderRadius.md, borderWidth: 1, borderColor: theme.colors.primaryLight },
  suggestionText: { fontSize: 12, color: theme.colors.primaryDark, fontWeight: theme.fontWeight.medium },
  typingIndicator: { flexDirection: "row", alignItems: "center", marginTop: 8, marginLeft: 8 },
  typingText: { fontSize: 12, color: theme.colors.textSecondary, marginLeft: 8 },
  inputContainer: { 
    paddingVertical: theme.spacing.md,
    paddingBottom: Platform.OS === "ios" ? theme.spacing.xl : theme.spacing.md,
  },
  inputWrapper: { flexDirection: "row", alignItems: "center", backgroundColor: theme.colors.surfaceMuted, borderRadius: theme.borderRadius.xl, borderWidth: 1, borderColor: theme.colors.hairline, paddingHorizontal: 14, paddingVertical: 6 },
  input: { flex: 1, maxHeight: 100, fontSize: 16, color: theme.colors.textPrimary, paddingVertical: 8, outlineStyle: "none" as any },
  sendButton: { width: 40, height: 40, borderRadius: theme.borderRadius.md, backgroundColor: theme.colors.primary, justifyContent: "center", alignItems: "center", marginLeft: 8 },
  sendButtonDisabled: { backgroundColor: theme.colors.gray300 },
  sendIcon: { fontSize: 18, color: "#fff", fontWeight: "700" },
});
