import React, { useState, useEffect } from "react";
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  Animated,
  Easing 
} from "react-native";
import { PageTemplate } from "../../components/PageTemplate";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";

type P = { navigation: StackNavigationProp<RootStackParamList, "LuckyBox"> };

const AFFIRMATIONS = [
  "🌟 أنتِ أقوى مما تتخيلين",
  "🌸 كل يوم تقتربين أكثر من لقائه",
  "❤️ حبك لطفلك يبدأ الآن، قبل أن تريه",
  "✨ جسمك يصنع معجزة. أنتِ المعجزة",
  "🌙 كل غثيانية وكل إرهاق هو حب خفي",
  "🦋 الأم لا تُولد في اليوم الأول — هي تتشكل مع كل لحظة",
  "💪 تحملتِ الكثير. وستتحملين أكثر. وستكونين بخير",
];

export default function LuckyBoxScreen({ navigation }: P) {
  const [opened, setOpened] = useState(false);
  const [affirmation, setAffirmation] = useState("");
  const scaleAnim = new Animated.Value(1);
  const rotateAnim = new Animated.Value(0);

  useEffect(() => {
    setAffirmation(AFFIRMATIONS[new Date().getDay() % AFFIRMATIONS.length]);
  }, []);

  const openBox = () => {
    if (opened) return;
    
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 1.2,
        duration: 200,
        useNativeDriver: true,
        easing: Easing.back(1)
      }),
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
        easing: Easing.elastic(1)
      })
    ]).start(() => setOpened(true));
  };

  const rotation = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"]
  });

  return (
    <PageTemplate
      title="صندوق الحظ"
      kicker="نَبضة"
      onBack={() => navigation.goBack()}
    >
      <View style={s.content}>
        {!opened ? (
          <TouchableOpacity activeOpacity={0.8} onPress={openBox}>
            <Animated.View style={[s.boxContainer, { transform: [{ scale: scaleAnim }, { rotate: rotation }] }]}>
              <Text style={s.boxEmoji}>🎁</Text>
              <Text style={s.tapHint}>اضغطي لفتح هديتك اليومية ✨</Text>
            </Animated.View>
          </TouchableOpacity>
        ) : (
          <Animated.View style={s.giftContainer}>
            <Text style={s.giftEmoji}>✨</Text>
            <View style={s.affirmationCard}>
              <Text style={s.affirmationText}>{affirmation}</Text>
            </View>
            <TouchableOpacity style={s.closeBtn} onPress={() => navigation.goBack()}>
              <Text style={s.closeBtnText}>شكرًا لكِ ❤️</Text>
            </TouchableOpacity>
          </Animated.View>
        )}
      </View>
    </PageTemplate>
  );
}

const s = StyleSheet.create({
  content: { alignItems: "center", paddingVertical: 32 },
  boxContainer: { alignItems: "center" },
  boxEmoji: { fontSize: 120, marginBottom: 24 },
  tapHint: { fontSize: 16, color: theme.colors.textSecondary, fontWeight: "600", textAlign: "center" },
  giftContainer: { alignItems: "center", width: "100%" },
  giftEmoji: { fontSize: 80, marginBottom: 24 },
  affirmationCard: { 
    backgroundColor: "white", 
    borderRadius: 24, 
    padding: 32, 
    width: "100%", 
    ...theme.shadows.lg,
    borderWidth: 1,
    borderColor: theme.colors.primaryLight,
    marginBottom: 40
  },
  affirmationText: { fontSize: 22, color: theme.colors.textPrimary, textAlign: "center", lineHeight: 36, fontWeight: "bold" },
  closeBtn: { backgroundColor: theme.colors.primary, paddingVertical: 14, paddingHorizontal: 32, borderRadius: 16 },
  closeBtnText: { color: "white", fontWeight: "bold", fontSize: 16 },
});
