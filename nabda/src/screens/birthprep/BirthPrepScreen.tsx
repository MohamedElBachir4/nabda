import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { GridScreen } from "../../components/GridScreen";
import { theme, gradient } from "../../constants/theme";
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
    <View style={styles.hero}>
      <Image
        source={require("../../../assets/sections/birthprep.jpg")}
        style={styles.heroImg}
        resizeMode="cover"
      />
      <View style={[styles.countdown, gradient(theme.colors.heroFrom, theme.colors.heroTo)]}>
        <Text style={styles.countdownNumber}>{daysLeft}</Text>
        <Text style={styles.countdownLabel}>يومًا حتى موعد ولادتك المتوقع</Text>
        <Text style={styles.countdownSub}>
          {daysLeft > 60
            ? "لديكِ وقت كافٍ للتحضير"
            : daysLeft > 14
              ? "الاستعداد الآن يطمئنك"
              : "أنتِ على وشك لقائه!"}
        </Text>
      </View>
    </View>
  );

  return (
    <GridScreen
      title="استعدي للولادة"
      subtitle="تحضير هادئ وواضح ليوم اللقاء"
      kicker="نَبضة"
      onBack={() => navigation.goBack()}
      heroCard={heroCard}
      buttons={[
        {
          icon: "book",
          image: require("../../../assets/sections/library.jpg"),
          label: "فهم الولادة",
          subtitle: "المراحل والعلامات",
          color: theme.colors.lavender,
          onPress: () => navigation.navigate("LaborInfo"),
        },
        {
          icon: "heart",
          image: require("../../../assets/sections/wellness.jpg"),
          label: "التحضير الجسدي",
          subtitle: "تنفس وتمارين",
          color: theme.colors.mint,
          onPress: () => navigation.navigate("BirthPreparation"),
        },
        {
          icon: "clock",
          image: require("../../../assets/sections/appointments.jpg"),
          label: "يوم الولادة",
          subtitle: "ما يحدث في المستشفى",
          color: theme.colors.skyBlue,
          onPress: () => navigation.navigate("DeliveryDay"),
        },
        {
          icon: "box",
          image: require("../../../assets/sections/birthprep.jpg"),
          label: "حقيبة الولادة",
          subtitle: "قائمة تفاعلية",
          color: theme.colors.peach,
          onPress: () => navigation.navigate("HospitalBag"),
        },
        {
          icon: "baby",
          image: require("../../../assets/sections/postpartum.jpg"),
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
  hero: {
    borderRadius: theme.borderRadius["2xl"],
    overflow: "hidden",
    borderWidth: 1,
    borderColor: theme.colors.hairline,
    ...theme.shadows.md,
  },
  heroImg: { width: "100%", height: 140 },
  countdown: {
    padding: theme.spacing.lg,
    alignItems: "center",
  },
  countdownNumber: {
    fontSize: 52,
    fontWeight: "800",
    color: "#fff",
    lineHeight: 58,
  },
  countdownLabel: {
    fontSize: 15,
    color: "rgba(255,255,255,0.95)",
    fontWeight: "700",
    marginTop: 4,
    textAlign: "center",
  },
  countdownSub: {
    fontSize: 13,
    color: "rgba(255,255,255,0.85)",
    marginTop: 8,
    textAlign: "center",
  },
});
