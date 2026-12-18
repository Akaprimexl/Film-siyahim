import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import AppButton from "@/components/AppButton";
import SurfaceCard from "@/components/SurfaceCard";
import type { Movie } from "@/types/Movie";

type MovieRowProps = {
  movie: Movie;
  onDelete: (id: string) => void;
  onToggleWatched: (id: string) => void;
};

export default function MovieRow({ movie, onDelete, onToggleWatched }: MovieRowProps) {
  return (
    <SurfaceCard style={styles.card}>
      <View style={[styles.poster, { backgroundColor: movie.posterColor }]}>
        <Ionicons name="film" size={23} color="#FFFFFF" />
        <View style={styles.posterLine} />
      </View>
      <View style={styles.details}>
        <Text numberOfLines={2} style={[styles.movieTitle, movie.watched && styles.watchedTitle]}>
          {movie.title}
        </Text>
        <View style={styles.statusRow}>
          <View style={[styles.statusDot, movie.watched && styles.statusDotWatched]} />
          <Text style={styles.status}>{movie.watched ? "Baxılıb" : "İzləmə siyahısında"}</Text>
        </View>
      </View>
      <View style={styles.actions}>
        <AppButton
          title={movie.watched ? "Baxıldı" : "Baxdım"}
          icon={movie.watched ? "checkmark" : "eye-outline"}
          onPress={() => onToggleWatched(movie.id)}
          color={movie.watched ? "#E8F1E9" : "#2E654E"}
          textColor={movie.watched ? "#2E654E" : "#FFFFFF"}
          compact
          accessibilityLabel={`${movie.title} filminin baxılma statusunu dəyiş`}
        />
        <AppButton
          title="Sil"
          icon="trash-outline"
          onPress={() => onDelete(movie.id)}
          color="#B84C43"
          textColor="#B84C43"
          outlined
          compact
          accessibilityLabel={`${movie.title} filmini sil`}
        />
      </View>
    </SurfaceCard>
  );
}

const styles = StyleSheet.create({
  card: { minHeight: 94, padding: 12, flexDirection: "row", alignItems: "center", gap: 12 },
  poster: { width: 52, height: 66, borderRadius: 14, alignItems: "center", justifyContent: "center", overflow: "hidden" },
  posterLine: { position: "absolute", bottom: 8, width: 24, height: 3, borderRadius: 9, backgroundColor: "rgba(255,255,255,0.65)" },
  details: { flex: 1, minWidth: 0, justifyContent: "center", gap: 8 },
  movieTitle: { color: "#20352A", fontSize: 13, lineHeight: 17, fontWeight: "800" },
  watchedTitle: { color: "#7F8981", textDecorationLine: "line-through" },
  statusRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  statusDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: "#E5A342" },
  statusDotWatched: { backgroundColor: "#4F9568" },
  status: { color: "#89938B", fontSize: 10, fontWeight: "600" },
  actions: { alignItems: "flex-end", justifyContent: "center", gap: 7 },
});
