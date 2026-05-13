import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Linking,
} from "react-native";
import { ScrollWrapper } from "../../components/ScrollWrapper";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";
import { useAuth } from "../../hooks/useAuth";
import { useProfile } from "../../hooks/useProfile";
import { getWeeklyData, getWeek3DImage, DANGER_SIGNS } from "../../data/pregnancyData";
import { ActivityIndicator, Image, Modal, TouchableWithoutFeedback } from "react-native";

type TrackingNavigationProp = StackNavigationProp<RootStackParamList, "Tracking">;
interface Props { navigation: TrackingNavigationProp; }

const { width } = Dimensions.get("window");

export default function TrackingScreen({ navigation }: Props) {
  const { user } = useAuth();
  const { profile, loading } = useProfile(user);

  const currentWeek = profile?.current_week ?? 1;
  const [selectedWeek, setSelectedWeek] = useState(currentWeek);
  const [activeTab, setActiveTab] = useState<"development" | "mother" | "tips" | "danger">("development");
  const [isImageExpanded, setIsImageExpanded] = useState(false);

  // Auto-update selected week when profile changes
  useEffect(() => {
    if (profile?.current_week) {
      setSelectedWeek(profile.current_week);
    }
  }, [profile?.current_week]);

  const data = getWeeklyData(selectedWeek);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  const renderWeekSlider = () => (
    <View style={styles.sliderWrapper}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.sliderContent}
      >
        {Array.from({ length: 40 }, (_, i) => i + 1).map((w) => (
          <TouchableOpacity
            key={w}
            style={[styles.weekBtn, selectedWeek === w && styles.weekBtnActive]}
            onPress={() => setSelectedWeek(w)}
          >
            <Text style={[styles.weekBtnText, selectedWeek === w && styles.weekBtnTextActive]}>
              {w}
            </Text>
            {w === currentWeek && <View style={styles.currentIndicator} />}
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );

  const renderTabs = () => {
    const tabs = [
      { id: "development", label: "الجنين", icon: "👶" },
      { id: "mother", label: "الأم", icon: "🤰" },
      { id: "tips", label: "نصائح", icon: "💡" },
      { id: "danger", label: "تحذير", icon: "⚠️" },
    ] as const;

    return (
      <View style={styles.tabBar}>
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab.id}
            style={[styles.tabBtn, activeTab === tab.id && styles.tabBtnActive]}
            onPress={() => setActiveTab(tab.id)}
          >
            <Text style={styles.tabIcon}>{tab.icon}</Text>
            <Text style={[styles.tabLabel, activeTab === tab.id && styles.tabLabelActive]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  const renderDevelopment = () => (
    <ScrollWrapper style={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.fetusHero}>
        <TouchableOpacity 
          activeOpacity={0.9} 
          onPress={() => setIsImageExpanded(true)}
          style={styles.imageFrameContainer}
        >
          <View style={styles.imageFrameInner}>
            <Image 
              source={getWeek3DImage(selectedWeek)} 
              style={styles.framedImage} 
              resizeMode="cover"
            />
            <View style={styles.expandBadge}>
              <Text style={styles.expandBadgeText}>🔍 تكبير الصورة</Text>
            </View>
          </View>
        </TouchableOpacity>
        <Text style={styles.fetusTitle}>الأسبوع {selectedWeek}: حجم الـ {data.fruit}</Text>
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>الطول</Text>
            <Text style={styles.statVal}>{data.length}</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>الوزن</Text>
            <Text style={styles.statVal}>{data.weight}</Text>
          </View>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>ماذا يتطور هذا الأسبوع؟</Text>
        {data.developments.map((dev, i) => (
          <View key={i} style={styles.listItem}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.listText}>{dev}</Text>
          </View>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>🥗 نصائح غذائية</Text>
        {data.nutritionTips.map((tip, i) => (
          <View key={i} style={styles.listItem}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.listText}>{tip}</Text>
          </View>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>🏃‍♀️ تمارين مقترحة</Text>
        {data.exerciseTips.map((tip, i) => (
          <View key={i} style={styles.listItem}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.listText}>{tip}</Text>
          </View>
        ))}
      </View>
      <View style={{ height: 40 }} />
    </ScrollWrapper>
  );

  const renderMom = () => (
    <ScrollWrapper style={styles.content} showsVerticalScrollIndicator={false}>
      <Text style={styles.sectionTitle}>تغيرات جسمكِ هذا الأسبوع</Text>
      {data.motherSymptoms.map((s, i) => (
        <View key={i} style={styles.symptomCard}>
          <View style={styles.symptomHeader}>
            <Text style={styles.symptomIcon}>{s.icon}</Text>
            <Text style={styles.symptomTitle}>{s.title}</Text>
          </View>
          <Text style={styles.symptomDesc}>{s.description}</Text>
          <View style={styles.reliefAction}>
            <Text style={styles.reliefText}>💡 {s.relief}</Text>
          </View>
        </View>
      ))}
      <View style={{ height: 40 }} />
    </ScrollWrapper>
  );

  const renderTips = () => (
    <View style={styles.content}>
      <View style={styles.dailyTipCard}>
        <Text style={styles.tipDecoration}>✨</Text>
        <Text style={styles.tipLabel}>نصيحة اليوم للأسبوع {selectedWeek}</Text>
        <Text style={styles.tipQuote}>{data.tipOfDay}</Text>
        {selectedWeek >= 28 && (
          <TouchableOpacity 
            style={[styles.moreLibBtn, { backgroundColor: theme.colors.mint + "30" }]}
            onPress={() => navigation.navigate("HospitalBag")}
          >
            <Text style={[styles.moreLibText, { color: theme.colors.mint }]}>🧳 جهزي حقيبة الولادة الآن</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity 
          style={[styles.moreLibBtn, { marginTop: 12, backgroundColor: theme.colors.sage + "22" }]}
          onPress={() => navigation.navigate("Library")}
        >
          <Text style={[styles.moreLibText, { color: theme.colors.sage }]}>اقرئي المزيد في المكتبة</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderDanger = () => (
    <ScrollWrapper style={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.dangerHeader}>
        <Text style={styles.dangerTitle}>علامات تستدعي الانتباه ⚠️</Text>
        <Text style={styles.dangerSub}>لا تترددي في طلب المساعدة الطبية عند الشعور بأي من هذه الأعراض</Text>
      </View>
      
      {DANGER_SIGNS.map((sign) => (
        <View key={sign.id} style={styles.dangerCard}>
          <View style={styles.dangerTop}>
            <Text style={styles.dangerIcon}>{sign.icon}</Text>
            <Text style={styles.dangerSignTitle}>{sign.title}</Text>
          </View>
          <Text style={styles.dangerSignDesc}>{sign.description}</Text>
          <TouchableOpacity 
            style={[styles.signAction, sign.action === "hospital" && styles.signActionRed]}
            onPress={() => sign.action === "call" ? Linking.openURL("tel:112") : null}
          >
            <Text style={styles.signActionText}>{sign.actionText}</Text>
          </TouchableOpacity>
        </View>
      ))}

      <TouchableOpacity 
        style={styles.sosBtn}
        onPress={() => Linking.openURL("tel:112")}
      >
        <Text style={styles.sosEmoji}>🚨</Text>
        <Text style={styles.sosText}>اتصال طوارئ سريع</Text>
      </TouchableOpacity>
      <View style={{ height: 40 }} />
    </ScrollWrapper>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <View style={{flexDirection:"row-reverse",alignItems:"center",backgroundColor:"#ffffff",paddingHorizontal:16,paddingVertical:10,borderRadius:24,shadowColor:"#E8889A",shadowOffset:{width:0,height:4},shadowOpacity:0.12,shadowRadius:12,elevation:4,alignSelf:"flex-start"}}><Text style={{fontSize:18,color:"#E8889A",marginLeft:8}}>❯</Text><Text style={{fontSize:15,fontWeight:"700",color:"#4B5563"}}>رجوع</Text></View>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>متابعة الحمل</Text>
      </View>

      {renderWeekSlider()}
      {renderTabs()}

      <View style={styles.main}>
        {activeTab === "development" && renderDevelopment()}
        {activeTab === "mother" && renderMom()}
        {activeTab === "tips" && renderTips()}
        {activeTab === "danger" && renderDanger()}
      </View>

      <Modal
        visible={isImageExpanded}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setIsImageExpanded(false)}
      >
        <View style={styles.modalOverlay}>
          <TouchableOpacity 
            style={styles.modalCloseArea} 
            activeOpacity={1} 
            onPress={() => setIsImageExpanded(false)} 
          />
          <View style={styles.modalContent}>
            <TouchableOpacity 
              style={styles.closeButton} 
              onPress={() => setIsImageExpanded(false)}
            >
              <Text style={styles.closeButtonText}>✕</Text>
            </TouchableOpacity>
            <Image 
              source={getWeek3DImage(selectedWeek)} 
              style={styles.fullscreenImage} 
              resizeMode="contain"
            />
            <Text style={styles.modalTitle}>تطور الجنين - الأسبوع {selectedWeek}</Text>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  loadingContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: theme.colors.white,
    paddingBottom: 16,
  },
  backBtn: { padding: 8 },
  backTxt: { fontSize: 13, color: theme.colors.textSecondary },
  headerTitle: { fontSize: 18, fontWeight: "bold", color: theme.colors.textPrimary },
  
  sliderWrapper: {
    backgroundColor: theme.colors.white,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.gray100,
  },
  sliderContent: { paddingHorizontal: 20, paddingVertical: 12, gap: 12 },
  weekBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: theme.colors.gray100,
    justifyContent: "center",
    alignItems: "center",
  },
  weekBtnActive: { backgroundColor: theme.colors.primary },
  weekBtnText: { fontSize: 16, color: theme.colors.textSecondary, fontWeight: "500" },
  weekBtnTextActive: { color: theme.colors.white, fontWeight: "bold" },
  currentIndicator: {
    position: "absolute",
    bottom: -4,
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: theme.colors.primary,
  },

  tabBar: {
    flexDirection: "row-reverse",
    backgroundColor: theme.colors.white,
    paddingHorizontal: 20,
    paddingVertical: 10,
    gap: 8,
  },
  tabBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 8,
    borderRadius: 12,
    backgroundColor: theme.colors.gray100,
    gap: 4,
  },
  tabBtnActive: { backgroundColor: theme.colors.primaryLight },
  tabIcon: { fontSize: 16 },
  tabLabel: { fontSize: 12, color: theme.colors.textSecondary, fontWeight: "500" },
  tabLabelActive: { color: theme.colors.primary, fontWeight: "600" },

  main: { flex: 1 },
  content: { flex: 1, padding: 20 },

  fetusHero: {
    backgroundColor: theme.colors.white,
    borderRadius: 24,
    padding: 24,
    alignItems: "center",
    marginBottom: 20,
    ...theme.shadows.md,
  },
  imageFrameContainer: {
    width: width * 0.75,
    height: width * 0.75,
    marginBottom: 20,
    borderRadius: 200, // Circular frame
    padding: 8,
    backgroundColor: theme.colors.white,
    ...theme.shadows.lg,
    elevation: 8,
    shadowColor: theme.colors.primary,
  },
  imageFrameInner: {
    flex: 1,
    borderRadius: 200,
    overflow: "hidden",
    backgroundColor: "#FAF5F7", // Very subtle warm tint
    borderWidth: 2,
    borderColor: theme.colors.primaryLight,
  },
  framedImage: {
    width: "100%",
    height: "100%",
  },
  expandBadge: {
    position: "absolute",
    bottom: 16,
    alignSelf: "center",
    backgroundColor: "rgba(255, 255, 255, 0.85)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  expandBadgeText: {
    fontSize: 10,
    fontWeight: "bold",
    color: theme.colors.primary,
  },
  fetusEmoji: { fontSize: 80, marginBottom: 16 },
  fetusTitle: { fontSize: 18, fontWeight: "700", color: theme.colors.textPrimary, marginBottom: 16 },
  statsRow: { flexDirection: "row", alignItems: "center", gap: 32 },
  statBox: { alignItems: "center" },
  statLabel: { fontSize: 12, color: theme.colors.textSecondary, marginBottom: 4 },
  statVal: { fontSize: 18, fontWeight: "bold", color: theme.colors.primary },
  statDivider: { width: 1, height: 30, backgroundColor: theme.colors.gray200 },

  card: {
    backgroundColor: theme.colors.white,
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    ...theme.shadows.sm,
  },
  cardTitle: { fontSize: 16, fontWeight: "bold", color: theme.colors.textPrimary, marginBottom: 12, textAlign: "right" },
  listItem: { flexDirection: "row-reverse", marginBottom: 8, paddingRight: 4 },
  bullet: { color: theme.colors.primary, fontSize: 18, marginLeft: 8 },
  listText: { flex: 1, fontSize: 14, color: theme.colors.textPrimary, textAlign: "right", lineHeight: 22 },

  sectionTitle: { fontSize: 18, fontWeight: "bold", color: theme.colors.textPrimary, marginBottom: 16, textAlign: "right" },
  symptomCard: {
    backgroundColor: theme.colors.white,
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    ...theme.shadows.sm,
  },
  symptomHeader: { flexDirection: "row-reverse", alignItems: "center", gap: 12, marginBottom: 10 },
  symptomIcon: { fontSize: 24 },
  symptomTitle: { fontSize: 16, fontWeight: "bold", color: theme.colors.textPrimary },
  symptomDesc: { fontSize: 14, color: theme.colors.textSecondary, textAlign: "right", lineHeight: 20, marginBottom: 12 },
  reliefAction: { backgroundColor: theme.colors.primaryLight, padding: 12, borderRadius: 12 },
  reliefText: { fontSize: 13, color: "#7D5260", textAlign: "right", fontWeight: "500" },

  dailyTipCard: {
    backgroundColor: theme.colors.white,
    borderRadius: 30,
    padding: 40,
    alignItems: "center",
    marginTop: 40,
    ...theme.shadows.lg,
    borderWidth: 1,
    borderColor: theme.colors.primaryLight,
  },
  tipDecoration: { fontSize: 40, marginBottom: 20 },
  tipLabel: { fontSize: 14, color: theme.colors.textSecondary, marginBottom: 12, fontWeight: "600" },
  tipQuote: { fontSize: 18, color: theme.colors.textPrimary, textAlign: "center", lineHeight: 30, fontWeight: "500" },
  moreLibBtn: { marginTop: 32, paddingVertical: 12, paddingHorizontal: 24, borderRadius: 20, backgroundColor: theme.colors.primaryLight },
  moreLibText: { color: theme.colors.primary, fontWeight: "bold" },

  dangerHeader: { marginBottom: 24 },
  dangerTitle: { fontSize: 20, fontWeight: "bold", color: theme.colors.danger, textAlign: "right", marginBottom: 8 },
  dangerSub: { fontSize: 14, color: theme.colors.textSecondary, textAlign: "right", lineHeight: 20 },
  dangerCard: {
    backgroundColor: theme.colors.white,
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: theme.colors.danger + "20",
    ...theme.shadows.sm,
  },
  dangerTop: { flexDirection: "row-reverse", alignItems: "center", gap: 12, marginBottom: 8 },
  dangerIcon: { fontSize: 24 },
  dangerSignTitle: { fontSize: 16, fontWeight: "bold", color: theme.colors.danger },
  dangerSignDesc: { fontSize: 14, color: theme.colors.textSecondary, textAlign: "right", lineHeight: 20, marginBottom: 16 },
  signAction: { backgroundColor: theme.colors.gray100, paddingVertical: 10, borderRadius: 12, alignItems: "center" },
  signActionRed: { backgroundColor: theme.colors.danger },
  signActionText: { fontSize: 14, fontWeight: "bold", color: theme.colors.textPrimary },
  sosBtn: {
    backgroundColor: theme.colors.danger,
    marginTop: 20,
    paddingVertical: 16,
    borderRadius: 24,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
    ...theme.shadows.md,
  },
  sosEmoji: { fontSize: 24 },
  sosText: { color: theme.colors.white, fontSize: 18, fontWeight: "bold" },

  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.75)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalCloseArea: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  modalContent: {
    width: width * 0.9,
    height: width * 1.2,
    backgroundColor: theme.colors.white,
    borderRadius: 24,
    padding: 20,
    alignItems: "center",
    justifyContent: "center",
    ...theme.shadows.xl,
  },
  closeButton: {
    position: "absolute",
    top: 16,
    right: 16,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: theme.colors.gray100,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10,
  },
  closeButtonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: theme.colors.textSecondary,
  },
  fullscreenImage: {
    width: "100%",
    height: "80%",
    borderRadius: 16,
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: theme.colors.textPrimary,
  },
});
