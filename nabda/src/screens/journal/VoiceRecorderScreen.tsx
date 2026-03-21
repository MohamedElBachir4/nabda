import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";

type VoiceRecorderNavigationProp = StackNavigationProp<RootStackParamList, "VoiceRecorder">;
interface Props { navigation: VoiceRecorderNavigationProp; }

export default function VoiceRecorderScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
        <View style={{flexDirection:"row-reverse",alignItems:"center",backgroundColor:"#ffffff",paddingHorizontal:16,paddingVertical:10,borderRadius:24,shadowColor:"#E8889A",shadowOffset:{width:0,height:4},shadowOpacity:0.12,shadowRadius:12,elevation:4,alignSelf:"flex-start"}}><Text style={{fontSize:18,color:"#E8889A",marginLeft:8}}>❯</Text><Text style={{fontSize:15,fontWeight:"700",color:"#4B5563"}}>رجوع</Text></View>
      </TouchableOpacity>
      <View style={styles.center}>
        <Text style={styles.emoji}>🎙️</Text>
        <Text style={styles.title}>ملاحظات صوتية</Text>
        <Text style={styles.subtitle}>
          هذه الميزة تتطلب إذن الميكروفون وستكون متاحة في الإصدار القادم
        </Text>
        <View style={styles.comingSoon}>
          <Text style={styles.comingSoonText}>قريبًا • Phase 2</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background, paddingTop: theme.spacing["3xl"] },
  backButton: { paddingHorizontal: theme.spacing.xl, marginBottom: theme.spacing.sm },
  backText: { fontSize: 13, color: theme.colors.textSecondary, fontWeight: theme.fontWeight.medium },
  center: { flex: 1, justifyContent: "center", alignItems: "center", padding: theme.spacing.xl },
  emoji: { fontSize: 80, marginBottom: theme.spacing.lg },
  title: { fontSize: theme.fontSize["2xl"], fontWeight: theme.fontWeight.bold, color: theme.colors.textPrimary, marginBottom: theme.spacing.sm },
  subtitle: { fontSize: theme.fontSize.base, color: theme.colors.textSecondary, textAlign: "center", lineHeight: 26, marginBottom: theme.spacing.xl },
  comingSoon: {
    backgroundColor: theme.colors.primaryLight,
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.xl,
    borderRadius: theme.borderRadius.full,
  },
  comingSoonText: { color: theme.colors.primary, fontWeight: theme.fontWeight.semiBold },
});
