import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { ScrollWrapper } from "../../components/ScrollWrapper";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";
import { physicalRecoveryCards } from "../../data/postpartumData";

type PhysicalRecoveryNavigationProp = StackNavigationProp<RootStackParamList, "PhysicalRecovery">;

interface Props { navigation: PhysicalRecoveryNavigationProp; }

const statusConfig = {
  normal: { color: "#81C784", bg: "#E8F5E9", label: "طبيعي ✓" },
  monitor: { color: "#FFB74D", bg: "#FFF8E1", label: "راقبي" },
  doctor: { color: "#E57373", bg: "#FFEBEE", label: "طبيبة" },
};

export default function PhysicalRecoveryScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <View style={{flexDirection:"row-reverse",alignItems:"center",backgroundColor:"#ffffff",paddingHorizontal:16,paddingVertical:10,borderRadius:24,shadowColor:"#E8889A",shadowOffset:{width:0,height:4},shadowOpacity:0.12,shadowRadius:12,elevation:4,alignSelf:"flex-start"}}><Text style={{fontSize:18,color:"#E8889A",marginLeft:8}}>❯</Text><Text style={{fontSize:15,fontWeight:"700",color:"#4B5563"}}>رجوع</Text></View>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>التعافي الجسدي 🌿</Text>
        <Text style={styles.headerSubtitle}>جسمك يتعافى بطريقة رائعة — دعيه يأخذ وقته</Text>
      </View>

      <ScrollWrapper style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Status legend */}
        <View style={styles.legend}>
          {Object.entries(statusConfig).map(([key, val]) => (
            <View key={key} style={[styles.legendItem, { backgroundColor: val.bg }]}>
              <Text style={[styles.legendText, { color: val.color }]}>{val.label}</Text>
            </View>
          ))}
        </View>

        {physicalRecoveryCards.map((card) => {
          const cfg = statusConfig[card.status];
          return (
            <View key={card.id} style={[styles.card, { borderLeftColor: cfg.color }]}>
              <View style={styles.cardHeader}>
                <Text style={styles.cardEmoji}>{card.emoji}</Text>
                <View style={[styles.statusBadge, { backgroundColor: cfg.bg }]}>
                  <Text style={[styles.statusBadgeText, { color: cfg.color }]}>{cfg.label}</Text>
                </View>
              </View>
              <Text style={styles.cardTitle}>{card.title}</Text>
              <Text style={styles.cardContent}>{card.content}</Text>
            </View>
          );
        })}

        {/* Pelvic floor tip */}
        <View style={styles.tipCard}>
          <Text style={styles.tipTitle}>💪 تمرين قاع الحوض</Text>
          <Text style={styles.tipContent}>
            ابدئي من اليوم الأول: شدّي عضلات قاع الحوض، احتفظي 5 ثوانٍ، ثم أرخي. كرري 10 مرات، 3 جلسات يوميًا. يساعد على التعافي السريع وتجنب مشاكل لاحقة.
          </Text>
        </View>

        <View style={{ height: 40 }} />
      </ScrollWrapper>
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
  legend: { flexDirection: "row", gap: theme.spacing.sm, marginBottom: theme.spacing.md, justifyContent: "flex-end" },
  legendItem: { paddingVertical: 4, paddingHorizontal: theme.spacing.sm, borderRadius: theme.borderRadius.md },
  legendText: { fontSize: theme.fontSize.xs, fontWeight: theme.fontWeight.semiBold },
  card: {
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
    borderLeftWidth: 4,
    ...theme.shadows.sm,
  },
  cardHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: theme.spacing.sm },
  cardEmoji: { fontSize: 28 },
  statusBadge: { paddingVertical: 3, paddingHorizontal: theme.spacing.sm, borderRadius: theme.borderRadius.md },
  statusBadgeText: { fontSize: theme.fontSize.xs, fontWeight: theme.fontWeight.semiBold },
  cardTitle: {
    fontSize: theme.fontSize.base,
    fontWeight: theme.fontWeight.semiBold,
    color: theme.colors.textPrimary,
    textAlign: "right",
    marginBottom: theme.spacing.sm,
  },
  cardContent: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
    textAlign: "right",
    lineHeight: 22,
  },
  tipCard: {
    backgroundColor: "#E8F5E9",
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.lg,
    marginTop: theme.spacing.sm,
  },
  tipTitle: { fontSize: theme.fontSize.base, fontWeight: theme.fontWeight.bold, color: "#2E7D32", textAlign: "right", marginBottom: theme.spacing.sm },
  tipContent: { fontSize: theme.fontSize.sm, color: "#2E7D32", textAlign: "right", lineHeight: 22 },
});
