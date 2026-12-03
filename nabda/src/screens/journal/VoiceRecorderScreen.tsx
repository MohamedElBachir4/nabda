import React, { useEffect } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { PageTemplate } from "../../components/PageTemplate";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";

type VoiceRecorderNavigationProp = StackNavigationProp<RootStackParamList, "VoiceRecorder">;
interface Props {
  navigation: VoiceRecorderNavigationProp;
}

export default function VoiceRecorderScreen({ navigation }: Props) {
  useEffect(() => {
    // Voice notes are saved as part of a journal entry
    const t = setTimeout(() => {
      navigation.replace("NewEntry", { isLetter: false });
    }, 600);
    return () => clearTimeout(t);
  }, [navigation]);

  return (
    <PageTemplate
      title="ملاحظات صوتية"
      kicker="نَبضة"
      onBack={() => navigation.goBack()}
    >
      <View style={styles.center}>
        <Text style={styles.emoji}>🎙️</Text>
        <Text style={styles.subtitle}>
          يمكنكِ تسجيل ملاحظة صوتية ضمن اليومية الجديدة.
        </Text>
        <TouchableOpacity
          style={styles.btn}
          onPress={() => navigation.replace("NewEntry", { isLetter: false })}
          activeOpacity={0.85}
        >
          <Text style={styles.btnText}>فتح يومية جديدة</Text>
        </TouchableOpacity>
      </View>
    </PageTemplate>
  );
}

const styles = StyleSheet.create({
  center: { alignItems: "center", paddingVertical: theme.spacing["2xl"] },
  emoji: { fontSize: 80, marginBottom: theme.spacing.lg },
  subtitle: {
    fontSize: theme.fontSize.base,
    color: theme.colors.textSecondary,
    textAlign: "center",
    lineHeight: 26,
    marginBottom: theme.spacing.xl,
  },
  btn: {
    backgroundColor: theme.colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 16,
  },
  btnText: { color: "#fff", fontWeight: "800" },
});
