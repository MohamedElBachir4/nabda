import React, { useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ImageBackground,
  Dimensions,
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Platform,
  Pressable,
} from "react-native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";
import { brand } from "../../constants/brand";
import { Button } from "../../ui";

type Props = { navigation: StackNavigationProp<RootStackParamList, "FirstVisit"> };

const { width } = Dimensions.get("window");

const FEATURES = [
  "متابعة أسبوع الحمل بوضوح وهدوء",
  "مواعيد وتذكيرات طبية في مكان واحد",
  "سجل طبي لقراءاتكِ وصور الموجات",
  "مكتبة ومحتوى داعم لكِ ولعائلتكِ",
  "مساعد ذكي يجيب عن أسئلتكِ فورًا",
];

const VOICE_TEXT =
  "مرحبًا بكم في تسعة أشهر بأمان. رحلتكم بأمان، خطوة بخطوة. نحن معكم بصوتنا ودعمنا طوال أشهر الحمل.";

function speakIntro() {
  if (Platform.OS === "web" && typeof window !== "undefined") {
    const synth = (window as any).speechSynthesis;
    if (!synth) return;
    synth.cancel();
    const utter = new SpeechSynthesisUtterance(VOICE_TEXT);
    utter.lang = "ar-SA";
    utter.rate = 0.95;
    synth.speak(utter);
  }
}

export default function FirstVisitScreen({ navigation }: Props) {
  const [index, setIndex] = useState(0);
  const listRef = useRef<FlatList>(null);

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const i = Math.round(e.nativeEvent.contentOffset.x / width);
    if (i !== index) setIndex(i);
  };

  const goNext = () => {
    if (index < 1) {
      listRef.current?.scrollToIndex({ index: 1, animated: true });
      setIndex(1);
      return;
    }
    navigation.navigate("SignUp");
  };

  const slides = [
    <View key="welcome" style={styles.slide}>
      <Image
        source={require("../../../assets/brand/intro-welcome.jpg")}
        style={styles.heroImage}
        resizeMode="cover"
      />
      <View style={styles.panel}>
        <Image source={brand.logo} style={styles.logo} resizeMode="cover" />
        <Text style={styles.hello}>Hello MOMS عزيزاتي الحوامل</Text>
        <Text style={styles.sub}>أتمنى أنكم بخير… أهلاً بكم في رحلتكم</Text>
        <Text style={styles.brandTitle}>{brand.name}</Text>
        <Text style={styles.slogan}>رحلتكِ بأمان… خطوة بخطوة</Text>
        <Text style={styles.swipeHint}>اسحبي للمتابعة ←</Text>
      </View>
    </View>,

    <View key="intro" style={styles.slide}>
      <ImageBackground
        source={require("../../../assets/brand/intro-parents.jpg")}
        style={styles.bg}
        imageStyle={styles.bgImage}
      >
        <View style={styles.overlay}>
          <View style={styles.phone}>
            <View style={styles.phoneNotch} />
            <Text style={styles.phoneTitle}>ماذا يقدّم تطبيقنا؟</Text>
            {FEATURES.map((f) => (
              <Text key={f} style={styles.feature}>
                • {f}
              </Text>
            ))}
            <Pressable style={styles.voiceBtn} onPress={speakIntro}>
              <Text style={styles.voiceBtnTxt}>بصوتنا نتحدث</Text>
              <Text style={styles.voiceBtnSub}>اضغطي للاستماع</Text>
            </Pressable>
          </View>
        </View>
      </ImageBackground>
    </View>,
  ];

  return (
    <View style={styles.root}>
      <FlatList
        ref={listRef}
        data={slides}
        keyExtractor={(_, i) => String(i)}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={16}
        renderItem={({ item }) => item}
        getItemLayout={(_, i) => ({ length: width, offset: width * i, index: i })}
      />

      <View style={styles.footer}>
        <View style={styles.dots}>
          {[0, 1].map((i) => (
            <View key={i} style={[styles.dot, index === i && styles.dotActive]} />
          ))}
        </View>
        <Button
          title={index === 0 ? "التالي" : "ابدئي التسجيل"}
          onPress={goNext}
        />
        <Pressable onPress={() => navigation.navigate("SignIn")} style={styles.skip}>
          <Text style={styles.skipTxt}>لديكِ حساب؟ سجّلي الدخول</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: theme.colors.background },
  slide: { width, flex: 1 },
  heroImage: { width: "100%", height: "48%" },
  panel: {
    flex: 1,
    backgroundColor: theme.colors.surface,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    marginTop: -24,
    paddingHorizontal: 24,
    paddingTop: 20,
    alignItems: "center",
  },
  logo: {
    width: 72,
    height: 72,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: theme.colors.hairline,
    marginBottom: 12,
  },
  hello: {
    fontSize: 20,
    fontWeight: "800",
    color: theme.colors.ink,
    textAlign: "center",
  },
  sub: {
    marginTop: 8,
    fontSize: 15,
    color: theme.colors.textSecondary,
    textAlign: "center",
    lineHeight: 24,
  },
  brandTitle: {
    marginTop: 16,
    fontSize: 22,
    fontWeight: "800",
    color: theme.colors.primaryDark,
    textAlign: "center",
  },
  slogan: {
    marginTop: 6,
    fontSize: 14,
    color: theme.colors.secondaryDark,
    textAlign: "center",
    fontWeight: "600",
  },
  swipeHint: {
    marginTop: 18,
    fontSize: 13,
    color: theme.colors.primary,
    fontWeight: "700",
  },
  bg: { flex: 1, width: "100%" },
  bgImage: { opacity: 0.35 },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(247, 232, 226, 0.72)",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  phone: {
    width: Math.min(320, width - 48),
    backgroundColor: theme.colors.surface,
    borderRadius: 36,
    borderWidth: 3,
    borderColor: theme.colors.ink,
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 22,
    ...theme.shadows.lg,
  },
  phoneNotch: {
    alignSelf: "center",
    width: 90,
    height: 10,
    borderRadius: 8,
    backgroundColor: theme.colors.gray300,
    marginBottom: 14,
  },
  phoneTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: theme.colors.ink,
    textAlign: "right",
    marginBottom: 10,
  },
  feature: {
    fontSize: 13,
    color: theme.colors.textPrimary,
    textAlign: "right",
    lineHeight: 22,
    marginBottom: 4,
  },
  voiceBtn: {
    marginTop: 14,
    backgroundColor: theme.colors.primaryLight,
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 14,
    alignItems: "center",
    borderWidth: 1,
    borderColor: theme.colors.hairline,
  },
  voiceBtnTxt: {
    fontSize: 15,
    fontWeight: "800",
    color: theme.colors.primaryDark,
  },
  voiceBtnSub: { marginTop: 2, fontSize: 11, color: theme.colors.textSecondary },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: Platform.OS === "web" ? 24 : 32,
    paddingTop: 8,
    backgroundColor: theme.colors.background,
    gap: 8,
  },
  dots: { flexDirection: "row", justifyContent: "center", gap: 8, marginBottom: 4 },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.colors.gray300,
  },
  dotActive: {
    width: 22,
    backgroundColor: theme.colors.primary,
  },
  skip: { alignItems: "center", paddingVertical: 6 },
  skipTxt: { color: theme.colors.primaryDark, fontWeight: "700", fontSize: 13 },
});
