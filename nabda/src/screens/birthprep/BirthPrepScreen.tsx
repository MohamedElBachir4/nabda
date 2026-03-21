import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { GridScreen } from "../../components/GridScreen";
import { theme } from "../../constants/theme";
import { useAuth } from "../../hooks/useAuth";
import { useProfile } from "../../hooks/useProfile";
import { differenceInDays, parseISO } from "date-fns";

type BirthPrepNavigationProp = StackNavigationProp<RootStackParamList, "BirthPrep">;
interface Props { navigation: BirthPrepNavigationProp; }

export default function BirthPrepScreen({ navigation }: Props) {
  const { user } = useAuth();
  const { profile } = useProfile(user);

  let daysLeft = 0;
  if (profile?.edd) {
    daysLeft = Math.max(0, differenceInDays(parseISO(profile.edd), new Date()));
  } else {
    const week = profile?.current_week ?? 22;
    daysLeft = Math.max(0, 280 - week * 7);
  }

  const heroCard = (
    <View style={styles.countdown}>
      <Text style={styles.countdownNumber}>{daysLeft}</Text>
      <Text style={styles.countdownLabel}>يومًا حتى موعد ولادتك المتوقع</Text>
      <View style={styles.divider} />
      <Text style={styles.countdownSub}>
        {daysLeft > 60 ? "لديكِ وقت كافٍ للتحضير 🌸" :
         daysLeft > 14 ? "الاستعداد الآن يطمئنك 🤰" :
         "أنتِ على وشك لقائه! ❤️"}
      </Text>
    </View>
  );

  return (
    <GridScreen
      title="التحضير للولادة 🍼"
      onBack={() => navigation.goBack()}
      heroCard={heroCard}
      buttons={[
        {
          icon: "📖",
          label: "فهم الولادة",
          subtitle: "المراحل والعلامات",
          color: theme.colors.lavender,
          onPress: () => navigation.navigate("LaborInfo"),
        },
        {
          icon: "🧘‍♀️",
          label: "التحضير الجسدي",
          subtitle: "تنفس وتمارين",
          color: theme.colors.mint,
          onPress: () => navigation.navigate("BirthPreparation"),
        },
        {
          icon: "🏥",
          label: "يوم الولادة",
          subtitle: "ما يحدث في المستشفى",
          color: theme.colors.skyBlue,
          onPress: () => navigation.navigate("DeliveryDay"),
        },
        {
          icon: "🧳",
          label: "حقيبة المستشفى",
          subtitle: "قائمة تفاعلية",
          color: theme.colors.peach,
          onPress: () => navigation.navigate("HospitalBag"),
        },
        {
          icon: "❤️",
          label: "ما بعد الولادة فورا",
          subtitle: "أبغار، فيتامين K..",
          color: theme.colors.rose,
          onPress: () => navigation.navigate("PostBirth"),
        },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  countdown: {
    backgroundColor: theme.colors.white,
    borderRadius: 20,
    borderWidth: 0.5,
    borderColor: theme.colors.cardBorder,
    padding: theme.spacing.lg,
    alignItems: "center",
    shadowColor: "#E8889A",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.10,
    shadowRadius: 12,
    elevation: 3,
  },
  countdownNumber: {
    fontSize: 56,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.primary,
    lineHeight: 64,
  },
  countdownLabel: {
    fontSize: theme.fontSize.base,
    color: theme.colors.textPrimary,
    fontWeight: theme.fontWeight.semiBold,
    marginTop: 4,
  },
  divider: {
    height: 1,
    width: 40,
    backgroundColor: theme.colors.primaryLight,
    marginVertical: 12,
  },
  countdownSub: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
    marginTop: 4,
  },
});
