import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
} from "react-native";
import { ScrollWrapper } from "../../components/ScrollWrapper";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";
import { motherStories, Story } from "../../data/wellnessData";

type StoriesScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  "Stories"
>;

interface Props {
  navigation: StoriesScreenNavigationProp;
}

export default function StoriesScreen({ navigation }: Props) {
  const [selectedStory, setSelectedStory] = useState<Story | null>(null);

  const typeLabel = (type: Story["type"]) => {
    if (type === "birth") return "قصة ولادة";
    if (type === "pregnancy") return "قصة حمل";
    return "ما بعد الولادة";
  };

  const typeColor = (type: Story["type"]) => {
    if (type === "birth") return "#E57373";
    if (type === "pregnancy") return "#C084C8";
    return "#64B5F6";
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <View style={{flexDirection:"row-reverse",alignItems:"center",backgroundColor:"#ffffff",paddingHorizontal:16,paddingVertical:10,borderRadius:24,shadowColor:"#E8889A",shadowOffset:{width:0,height:4},shadowOpacity:0.12,shadowRadius:12,elevation:4,alignSelf:"flex-start"}}><Text style={{fontSize:18,color:"#E8889A",marginLeft:8}}>❯</Text><Text style={{fontSize:15,fontWeight:"700",color:"#4B5563"}}>رجوع</Text></View>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>قصص الأمهات 📖</Text>
        <Text style={styles.headerSubtitle}>
          تجارب حقيقية تشعرك بأنك لست وحدك
        </Text>
      </View>

      <ScrollWrapper style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.introCard}>
          <Text style={styles.introText}>
            🤝 كل رحلة حمل فريدة... هنا أمهات شاركن لحظاتهن الأصدق
          </Text>
        </View>

        {motherStories.map((story) => (
          <TouchableOpacity
            key={story.id}
            style={styles.storyCard}
            onPress={() => setSelectedStory(story)}
            activeOpacity={0.8}
          >
            <View style={styles.storyTop}>
              <Text style={styles.storyEmoji}>{story.emoji}</Text>
              <View
                style={[
                  styles.typeBadge,
                  { backgroundColor: typeColor(story.type) + "22" },
                ]}
              >
                <Text
                  style={[styles.typeBadgeText, { color: typeColor(story.type) }]}
                >
                  {typeLabel(story.type)}
                </Text>
              </View>
            </View>
            <Text style={styles.storyTitle}>{story.title}</Text>
            <Text style={styles.storyExcerpt} numberOfLines={2}>
              {story.excerpt}
            </Text>
            {story.week && (
              <Text style={styles.storyWeek}>الأسبوع {story.week}</Text>
            )}
            <Text style={styles.readMoreText}>اقرئي القصة كاملة ←</Text>
          </TouchableOpacity>
        ))}

        <View style={styles.anonymousNote}>
          <Text style={styles.anonymousNoteText}>
            🔒 جميع القصص مشاركة بشكل مجهول ومعتدلة مسبقًا
          </Text>
        </View>
        <View style={{ height: 40 }} />
      </ScrollWrapper>

      {/* Story detail modal */}
      <Modal
        visible={selectedStory !== null}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        {selectedStory && (
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <TouchableOpacity
                onPress={() => setSelectedStory(null)}
                style={styles.modalClose}
              >
                <Text style={styles.modalCloseText}>✕ إغلاق</Text>
              </TouchableOpacity>
            </View>
            <ScrollWrapper style={styles.modalContent}>
              <Text style={styles.modalEmoji}>{selectedStory.emoji}</Text>
              <Text style={styles.modalTitle}>{selectedStory.title}</Text>
              <Text style={styles.modalBody}>{selectedStory.content}</Text>
              {selectedStory.week && (
                <Text style={styles.modalWeek}>
                  📅 شاركتها في الأسبوع {selectedStory.week}
                </Text>
              )}
              <View style={{ height: 40 }} />
            </ScrollWrapper>
          </View>
        )}
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  header: {
    backgroundColor: theme.colors.white,
    paddingTop: theme.spacing["3xl"],
    paddingHorizontal: theme.spacing.xl,
    paddingBottom: theme.spacing.lg,
    borderBottomLeftRadius: theme.borderRadius["2xl"],
    borderBottomRightRadius: theme.borderRadius["2xl"],
    ...theme.shadows.md,
    alignItems: "center",
  },
  backButton: { alignSelf: "flex-start", paddingBottom: theme.spacing.sm },
  backText: { color: theme.colors.textSecondary, fontSize: theme.fontSize.base },
  headerTitle: {
    fontSize: theme.fontSize["2xl"],
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.xs,
  },
  headerSubtitle: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
    textAlign: "center",
  },
  content: { flex: 1, padding: theme.spacing.xl },
  introCard: {
    backgroundColor: "#E8C4E8",
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.lg,
  },
  introText: {
    fontSize: theme.fontSize.sm,
    color: "#5B2C6F",
    textAlign: "center",
    lineHeight: 22,
    fontWeight: theme.fontWeight.medium,
  },
  storyCard: {
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.md,
    ...theme.shadows.sm,
  },
  storyTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: theme.spacing.sm,
  },
  storyEmoji: { fontSize: 32 },
  typeBadge: {
    paddingVertical: 4,
    paddingHorizontal: theme.spacing.sm,
    borderRadius: theme.borderRadius.md,
  },
  typeBadgeText: { fontSize: theme.fontSize.xs, fontWeight: theme.fontWeight.semiBold },
  storyTitle: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.textPrimary,
    textAlign: "right",
    marginBottom: theme.spacing.sm,
  },
  storyExcerpt: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
    textAlign: "right",
    lineHeight: 22,
    marginBottom: theme.spacing.sm,
  },
  storyWeek: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.primary,
    textAlign: "right",
    marginBottom: theme.spacing.xs,
  },
  readMoreText: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.primary,
    fontWeight: theme.fontWeight.semiBold,
    textAlign: "right",
  },
  anonymousNote: {
    backgroundColor: theme.colors.gray100,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    marginTop: theme.spacing.md,
  },
  anonymousNoteText: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.textMuted || theme.colors.textSecondary,
    textAlign: "center",
  },
  modalContainer: { flex: 1, backgroundColor: theme.colors.background },
  modalHeader: {
    paddingTop: theme.spacing["3xl"],
    paddingHorizontal: theme.spacing.xl,
    paddingBottom: theme.spacing.md,
    backgroundColor: theme.colors.white,
    ...theme.shadows.sm,
  },
  modalClose: { alignSelf: "flex-end" },
  modalCloseText: { color: theme.colors.primary, fontSize: theme.fontSize.base, fontWeight: theme.fontWeight.semiBold },
  modalContent: { flex: 1, padding: theme.spacing.xl },
  modalEmoji: { fontSize: 60, textAlign: "center", marginBottom: theme.spacing.md },
  modalTitle: {
    fontSize: theme.fontSize["2xl"],
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.textPrimary,
    textAlign: "center",
    marginBottom: theme.spacing.lg,
  },
  modalBody: {
    fontSize: theme.fontSize.base,
    color: theme.colors.textPrimary,
    textAlign: "right",
    lineHeight: 28,
  },
  modalWeek: {
    marginTop: theme.spacing.lg,
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
    textAlign: "right",
  },
});
