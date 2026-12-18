import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

type AppHeaderProps = {
  watchedCount: number;
  totalCount: number;
};

export default function AppHeader({ watchedCount, totalCount }: AppHeaderProps) {
  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <View style={styles.brand}>
          <View style={styles.logo}>
            <Ionicons name="film-outline" size={20} color="#2E654E" />
          </View>
          <Text style={styles.eyebrow}>ŞƏXSİ KOLLEKSİYA</Text>
        </View>
        <View style={styles.countPill}>
          <Ionicons name="checkmark-circle" size={16} color="#2E654E" />
          <Text style={styles.countText}>Baxılıb: {watchedCount} / {totalCount}</Text>
        </View>
      </View>
      <Text style={styles.title}>Film siyahım</Text>
      <Text style={styles.subtitle}>Yadda saxla, izlədiklərini işarələ.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 11, paddingTop: 10, paddingBottom: 22 },
  topRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 8 },
  brand: { flexDirection: "row", alignItems: "center", gap: 9 },
  logo: { width: 38, height: 38, borderRadius: 14, backgroundColor: "#E7F0E8", alignItems: "center", justifyContent: "center" },
  eyebrow: { color: "#869087", fontSize: 9, fontWeight: "800", letterSpacing: 1.2 },
  countPill: { flexDirection: "row", alignItems: "center", gap: 6, backgroundColor: "#E8F1E9", paddingHorizontal: 11, paddingVertical: 9, borderRadius: 999 },
  countText: { color: "#2E654E", fontSize: 11, fontWeight: "800" },
  title: { color: "#20352A", fontSize: 31, lineHeight: 36, fontWeight: "900", letterSpacing: -0.8 },
  subtitle: { color: "#7E8981", fontSize: 14 },
});
