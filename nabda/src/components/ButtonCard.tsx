import React from "react";
import {
  TouchableOpacity,
  View,
  Text,
  Image,
  StyleSheet,
  Platform,
  ImageSourcePropType,
} from "react-native";
import { theme } from "../constants/theme";
import { Icon, hasIcon } from "../ui/Icon";

export interface ButtonCardProps {
  icon: string;
  image?: ImageSourcePropType;
  label: string;
  subtitle?: string;
  color: string;
  onPress: () => void;
  disabled?: boolean;
}

export function ButtonCard({
  icon,
  image,
  label,
  subtitle,
  color,
  onPress,
  disabled = false,
}: ButtonCardProps) {
  return (
    <TouchableOpacity
      style={[styles.card, disabled && styles.disabled]}
      onPress={onPress}
      activeOpacity={0.86}
      disabled={disabled}
    >
      {image ? (
        <View style={[styles.imageWrap, { backgroundColor: color + "14" }]}>
          <Image source={image} style={styles.image} resizeMode="cover" />
        </View>
      ) : (
        <View style={[styles.iconBox, { backgroundColor: color + "1A" }]}>
          {hasIcon(icon) ? (
            <Icon name={icon} size={22} color={color} />
          ) : (
            <Text style={[styles.iconText, { color }]}>{icon}</Text>
          )}
        </View>
      )}
      <View style={styles.copy}>
        <Text style={styles.label} numberOfLines={2}>
          {label}
        </Text>
        {subtitle ? (
          <Text style={styles.subtitle} numberOfLines={2}>
            {subtitle}
          </Text>
        ) : null}
      </View>
      <View style={styles.arrow}>
        <Icon name="chevronLeft" size={14} color={theme.colors.gray400} strokeWidth={2.4} />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minHeight: 168,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.xl,
    borderWidth: 1,
    borderColor: theme.colors.hairline,
    padding: 12,
    alignItems: "flex-end",
    justifyContent: "space-between",
    ...theme.shadows.sm,
    ...(Platform.OS === "web"
      ? ({ cursor: "pointer", transition: "transform 160ms ease, box-shadow 160ms ease" } as any)
      : {}),
  },
  disabled: { opacity: 0.45 },
  imageWrap: {
    width: "100%",
    height: 88,
    borderRadius: 16,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  iconBox: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  iconText: { fontSize: 20, fontWeight: theme.fontWeight.bold },
  copy: { alignSelf: "stretch", marginTop: 10, paddingHorizontal: 2 },
  label: {
    fontSize: 15,
    fontWeight: "700",
    color: theme.colors.ink,
    textAlign: "right",
    lineHeight: 22,
  },
  subtitle: {
    marginTop: 2,
    fontSize: 12,
    color: theme.colors.textSecondary,
    textAlign: "right",
    lineHeight: 18,
  },
  arrow: {
    position: "absolute",
    left: 12,
    bottom: 12,
  },
});
