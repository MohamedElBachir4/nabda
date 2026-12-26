import React, { useCallback } from "react";
import { View, Text, StyleSheet } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { PageTemplate } from "../../components/PageTemplate";
import { theme } from "../../constants/theme";
import { useAuth } from "../../hooks/useAuth";
import { useProfile } from "../../hooks/useProfile";
import { Button, Card, confirmAction, Icon } from "../../ui";
import { calculatePregnancyWeek, parseLocalDate } from "../../utils/dateCalculations";

type Props = { navigation: StackNavigationProp<RootStackParamList, "Account"> };

function Row({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

export default function AccountScreen({ navigation }: Props) {
  const { user, signOut } = useAuth();
  const { profile, refetch, loading } = useProfile(user);

  useFocusEffect(
    useCallback(() => {
      refetch();
    }, [refetch]),
  );

  const name = profile?.name?.trim() || "بدون اسم";
  const email = user?.email || "—";
  const week =
    profile?.lmp_date
      ? calculatePregnancyWeek(parseLocalDate(profile.lmp_date))
      : profile?.current_week ?? "—";
  const initial = (name !== "بدون اسم" ? name[0] : email[0] || "ح").toUpperCase();

  return (
    <PageTemplate
      title="الحساب"
      subtitle="معلومات حسابكِ ومتابعتكِ"
      loading={loading && !profile}
      loadingMessage="جاري تحميل الحساب..."
      bottomInset={24}
    >
      <Card style={styles.hero}>
        <View style={styles.avatar}>
          <Text style={styles.avatarTxt}>{initial}</Text>
        </View>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.email}>{email}</Text>
      </Card>

      <Card style={styles.section}>
        <View style={styles.sectionHead}>
          <Icon name="user" size={18} color={theme.colors.primary} />
          <Text style={styles.sectionTitle}>معلومات الحساب</Text>
        </View>
        <Row label="الاسم" value={name} />
        <Row label="البريد الإلكتروني" value={email} />
      </Card>

      <Card style={styles.section}>
        <View style={styles.sectionHead}>
          <Icon name="heart" size={18} color={theme.colors.primary} />
          <Text style={styles.sectionTitle}>متابعة الحمل</Text>
        </View>
        <Row label="الأسبوع الحالي" value={String(week)} />
        <Row label="تاريخ آخر دورة" value={profile?.lmp_date || "—"} />
        <Row label="موعد الولادة المتوقع" value={profile?.edd || "—"} />
        <Row
          label="الحمل الأول"
          value={profile?.is_first_pregnancy === false ? "لا" : "نعم"}
        />
        <Row
          label="الولادات السابقة"
          value={String(profile?.previous_pregnancies ?? 0)}
        />
        <Row
          label="الوزن"
          value={profile?.weight != null ? `${profile.weight} كغ` : "—"}
        />
        <Row
          label="الطول"
          value={profile?.height != null ? `${profile.height} سم` : "—"}
        />
        <Row
          label="الحالات الطبية"
          value={
            profile?.medical_conditions?.length
              ? profile.medical_conditions.join("، ")
              : "لا يوجد"
          }
        />
      </Card>

      <Button
        title="تعديل تاريخ آخر دورة"
        variant="secondary"
        onPress={() => navigation.navigate("LMPDate")}
        style={{ marginBottom: 12 }}
      />

      <Button
        title="تسجيل الخروج"
        variant="danger"
        onPress={() =>
          confirmAction(
            "تسجيل الخروج",
            "هل تريدين تسجيل الخروج من حسابكِ؟",
            () => {
              signOut().catch(() => undefined);
            },
            "تسجيل الخروج",
          )
        }
      />
    </PageTemplate>
  );
}

const styles = StyleSheet.create({
  hero: {
    alignItems: "center",
    paddingVertical: 22,
    marginBottom: 14,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 24,
    backgroundColor: theme.colors.primaryLight,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  avatarTxt: {
    fontSize: 28,
    fontWeight: "800",
    color: theme.colors.primaryDark,
  },
  name: {
    fontSize: 20,
    fontWeight: "800",
    color: theme.colors.ink,
    textAlign: "center",
  },
  email: {
    marginTop: 4,
    fontSize: 13,
    color: theme.colors.textSecondary,
    textAlign: "center",
  },
  section: { marginBottom: 14 },
  sectionHead: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 8,
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: theme.colors.ink,
    textAlign: "right",
  },
  row: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.hairline,
  },
  label: {
    fontSize: 13,
    color: theme.colors.textSecondary,
    fontWeight: "600",
  },
  value: {
    flex: 1,
    fontSize: 14,
    color: theme.colors.ink,
    fontWeight: "700",
    textAlign: "left",
  },
});
