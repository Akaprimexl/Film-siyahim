import { StyleSheet, View, type ViewStyle } from "react-native";
import type { ReactNode } from "react";

type SurfaceCardProps = {
  children: ReactNode;
  style?: ViewStyle;
};

export default function SurfaceCard({ children, style }: SurfaceCardProps) {
  return <View style={[styles.card, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "#E8EBE5",
  },
});
