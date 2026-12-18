import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View, type ViewStyle } from "react-native";

type IconName = keyof typeof Ionicons.glyphMap;

type AppButtonProps = {
  title: string;
  onPress: () => void;
  color?: string;
  textColor?: string;
  icon?: IconName;
  outlined?: boolean;
  compact?: boolean;
  style?: ViewStyle;
  accessibilityLabel?: string;
};

export default function AppButton({
  title,
  onPress,
  color = "#2E654E",
  textColor = "#FFFFFF",
  icon,
  outlined = false,
  compact = false,
  style,
  accessibilityLabel,
}: AppButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? title}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        compact && styles.compact,
        {
          backgroundColor: outlined ? "#FFFFFF" : color,
          borderColor: color,
          opacity: pressed ? 0.82 : 1,
        },
        style,
      ]}
    >
      <View style={styles.content}>
        {icon ? <Ionicons name={icon} size={compact ? 16 : 18} color={textColor} /> : null}
        <Text style={[styles.label, compact && styles.compactLabel, { color: textColor }]}>
          {title}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 48,
    paddingHorizontal: 18,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  compact: {
    minHeight: 38,
    paddingHorizontal: 13,
    borderRadius: 13,
  },
  content: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8 },
  label: { color: "#FFFFFF", fontSize: 14, fontWeight: "700" },
  compactLabel: { fontSize: 12 },
});
