import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

type EmptyStateProps = { filtered: boolean };

export default function EmptyState({ filtered }: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <View style={styles.icon}>
        <Ionicons name={filtered ? "search-outline" : "film-outline"} size={27} color="#47735D" />
      </View>
      <Text style={styles.title}>{filtered ? "Bu bölmə boşdur" : "Siyahın hələ boşdur"}</Text>
      <Text style={styles.description}>
        {filtered ? "Başqa filtr seç və ya filmin statusunu dəyiş." : "Yuxarıdan ilk filmini əlavə et."}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: "center", paddingVertical: 38, paddingHorizontal: 24 },
  icon: { width: 58, height: 58, borderRadius: 21, backgroundColor: "#E8F1E9", alignItems: "center", justifyContent: "center", marginBottom: 14 },
  title: { color: "#20352A", fontSize: 15, fontWeight: "800" },
  description: { color: "#8B958D", fontSize: 12, textAlign: "center", marginTop: 6, lineHeight: 18 },
});
