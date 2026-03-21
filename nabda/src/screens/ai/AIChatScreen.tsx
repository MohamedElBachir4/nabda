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
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";
import { useAIChat } from "../../hooks/useAIChat";

type AIChatScreenNavigationProp = StackNavigationProp<RootStackParamList, "AIChat">;
interface Props { navigation: AIChatScreenNavigationProp; }

export default function AIChatScreen({ navigation }: Props) {
  const { messages, sendMessage, isTyping } = useAIChat();
  const [inputText, setInputText] = useState("");
  const flatListRef = useRef<FlatList>(null);

  const handleSend = () => {
    if (!inputText.trim()) return;
    sendMessage(inputText);
    setInputText("");
  };

  const handleSuggestion = (suggestion: string) => {
    sendMessage(suggestion);
  };

  useEffect(() => {
    setTimeout(() => {
      flatListRef.current?.scrollToEnd({ animated: true });
    }, 100);
  }, [messages, isTyping]);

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

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <View style={{flexDirection:"row-reverse",alignItems:"center",backgroundColor:"#ffffff",paddingHorizontal:16,paddingVertical:10,borderRadius:24,shadowColor:"#E8889A",shadowOffset:{width:0,height:4},shadowOpacity:0.12,shadowRadius:12,elevation:4,alignSelf:"flex-start"}}><Text style={{fontSize:18,color:"#E8889A",marginLeft:8}}>❯</Text><Text style={{fontSize:15,fontWeight:"700",color:"#4B5563"}}>رجوع</Text></View>
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>نبضة AI ✨</Text>
          <View style={styles.onlineBadge}>
            <View style={styles.dot} />
            <Text style={styles.onlineText}>متصل الآن</Text>
          </View>
        </View>
        <View style={{ width: 40 }} />
      </View>

      {/* Chat Area */}
      <FlatList
        ref={flatListRef}
        data={messages}
        renderItem={renderMessage}
        keyExtractor={(item) => item.id}
        style={{ flex: 1 }}
        contentContainerStyle={styles.chatContent}
        showsVerticalScrollIndicator={true}
        ListFooterComponent={
          isTyping ? (
            <View style={styles.typingIndicator}>
              <ActivityIndicator size="small" color={theme.colors.primary} />
              <Text style={styles.typingText}>نبضة تكتب...</Text>
            </View>
          ) : null
        }
      />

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
            <Text style={styles.sendIcon}>🚀</Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    ...(Platform.OS === "web" ? { height: "calc(100vh - 60px)" as any, overflow: "hidden" as any } : {}),
  },
  header: {
    backgroundColor: theme.colors.white,
    paddingTop: Platform.OS === "ios" ? theme.spacing["3xl"] : theme.spacing.xl,
    paddingHorizontal: theme.spacing.xl,
    paddingBottom: theme.spacing.md,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    ...theme.shadows.sm,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.gray100,
  },
  backButton: { padding: theme.spacing.xs },
  backIcon: { fontSize: 24, color: theme.colors.textPrimary },
  headerTitleContainer: { alignItems: "center" },
  headerTitle: { fontSize: theme.fontSize.lg, fontWeight: theme.fontWeight.bold, color: theme.colors.textPrimary },
  onlineBadge: { flexDirection: "row", alignItems: "center", marginTop: 2 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: "#4CAF50", marginLeft: 4 },
  onlineText: { fontSize: 10, color: "#4CAF50", fontWeight: theme.fontWeight.medium },
  chatContent: { 
    padding: theme.spacing.lg, 
    paddingBottom: theme.spacing["2xl"],
    ...(Platform.OS === "web" ? { maxWidth: 600, alignSelf: "center", width: "100%" as any } : {}),
  },
  messageRow: { marginBottom: theme.spacing.lg, maxWidth: "85%" },
  aiRow: { alignSelf: "flex-start", alignItems: "flex-start" },
  userRow: { alignSelf: "flex-end", alignItems: "flex-end" },
  bubble: { padding: theme.spacing.md, borderRadius: 20, ...theme.shadows.sm },
  aiBubble: { backgroundColor: theme.colors.white, borderBottomLeftRadius: 4, borderLeftWidth: 3, borderLeftColor: theme.colors.primary },
  userBubble: { backgroundColor: theme.colors.primary, borderBottomRightRadius: 4 },
  messageText: { fontSize: 15, lineHeight: 22 },
  aiText: { color: theme.colors.textPrimary, textAlign: "right" },
  userText: { color: theme.colors.white, textAlign: "right" },
  timestamp: { fontSize: 9, color: theme.colors.textLight, marginTop: 4, textAlign: "left" },
  suggestionsContainer: { flexDirection: "row", flexWrap: "wrap", marginTop: theme.spacing.sm, gap: 8, justifyContent: "flex-end" },
  suggestionChip: { backgroundColor: theme.colors.primaryLight, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16, borderWidth: 1, borderColor: theme.colors.primary },
  suggestionText: { fontSize: 12, color: theme.colors.primary, fontWeight: theme.fontWeight.medium },
  typingIndicator: { flexDirection: "row", alignItems: "center", marginTop: 8, marginLeft: 8 },
  typingText: { fontSize: 12, color: theme.colors.textSecondary, marginLeft: 8 },
  inputContainer: { 
    backgroundColor: theme.colors.white, 
    padding: theme.spacing.md, 
    paddingBottom: Platform.OS === "ios" ? theme.spacing.xl : theme.spacing.md, 
    borderTopWidth: 1, 
    borderTopColor: theme.colors.gray100,
    ...(Platform.OS === "web" ? { maxWidth: 600, alignSelf: "center", width: "100%" as any } : {}),
  },
  inputWrapper: { flexDirection: "row", alignItems: "center", backgroundColor: theme.colors.gray100, borderRadius: 24, paddingHorizontal: 16, paddingVertical: 8 },
  input: { flex: 1, maxHeight: 100, fontSize: 16, color: theme.colors.textPrimary, paddingVertical: 8, outlineStyle: "none" as any },
  sendButton: { width: 40, height: 40, borderRadius: 20, backgroundColor: theme.colors.primary, justifyContent: "center", alignItems: "center", marginLeft: 8 },
  sendButtonDisabled: { backgroundColor: theme.colors.gray300 },
  sendIcon: { fontSize: 18 },
});
