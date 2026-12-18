import { useMemo, useState } from "react";
import { FlatList, KeyboardAvoidingView, Platform, StyleSheet, Text, View, type ListRenderItem } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AppButton from "@/components/AppButton";
import AppHeader from "@/components/AppHeader";
import EmptyState from "@/components/EmptyState";
import MovieForm from "@/components/MovieForm";
import MovieRow from "@/components/MovieRow";
import type { Movie, MovieFilter } from "@/types/Movie";

const posterColors = ["#48745E", "#B8734F", "#5A6B91", "#9B7750", "#687C63", "#855E68"];

const starterMovies: Movie[] = [
  { id: "movie-1", title: "The Shawshank Redemption", watched: true, posterColor: "#48745E" },
  { id: "movie-2", title: "Interstellar", watched: false, posterColor: "#5A6B91" },
  { id: "movie-3", title: "The Grand Budapest Hotel", watched: true, posterColor: "#B8734F" },
  { id: "movie-4", title: "Spirited Away", watched: false, posterColor: "#687C63" },
  { id: "movie-5", title: "La La Land", watched: false, posterColor: "#9B7750" },
];

const filterOptions: { key: MovieFilter; label: string }[] = [
  { key: "all", label: "Hamısı" },
  { key: "unwatched", label: "İzlənəcək" },
  { key: "watched", label: "Baxılıb" },
];

export default function MovieListScreen() {
  const [movies, setMovies] = useState<Movie[]>(starterMovies);
  const [filter, setFilter] = useState<MovieFilter>("all");
  const watchedCount = useMemo(() => movies.filter((movie) => movie.watched).length, [movies]);

  const visibleMovies = useMemo(() => {
    if (filter === "watched") return movies.filter((movie) => movie.watched);
    if (filter === "unwatched") return movies.filter((movie) => !movie.watched);
    return movies;
  }, [filter, movies]);

  function addMovie(title: string) {
    const normalized = title.toLocaleLowerCase();
    if (movies.some((movie) => movie.title.toLocaleLowerCase() === normalized)) return false;

    const newMovie: Movie = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      title,
      watched: false,
      posterColor: posterColors[movies.length % posterColors.length],
    };
    setMovies((current) => [newMovie, ...current]);
    setFilter("all");
    return true;
  }

  function deleteMovie(id: string) {
    setMovies((current) => current.filter((movie) => movie.id !== id));
  }

  function toggleWatched(id: string) {
    setMovies((current) =>
      current.map((movie) => (movie.id === id ? { ...movie, watched: !movie.watched } : movie)),
    );
  }

  const renderMovie: ListRenderItem<Movie> = ({ item }) => (
    <MovieRow movie={item} onDelete={deleteMovie} onToggleWatched={toggleWatched} />
  );

  const listHeader = (
    <View>
      <AppHeader watchedCount={watchedCount} totalCount={movies.length} />
      <MovieForm onAdd={addMovie} />
      <View style={styles.sectionHeading}>
        <View>
          <Text style={styles.sectionTitle}>Filmlərim</Text>
          <Text style={styles.sectionSubtitle}>{movies.length} film kolleksiyada</Text>
        </View>
        <Text style={styles.sectionIcon}>✦</Text>
      </View>
      <View style={styles.filters}>
        {filterOptions.map((option) => (
          <AppButton
            key={option.key}
            title={option.label}
            onPress={() => setFilter(option.key)}
            color={filter === option.key ? "#2E654E" : "#FFFFFF"}
            textColor={filter === option.key ? "#FFFFFF" : "#6F7D73"}
            outlined={filter !== option.key}
            compact
          />
        ))}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <FlatList
          data={visibleMovies}
          renderItem={renderMovie}
          keyExtractor={(item) => item.id}
          ListHeaderComponent={listHeader}
          ListEmptyComponent={<EmptyState filtered={movies.length > 0 && filter !== "all"} />}
          contentContainerStyle={styles.content}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  safeArea: { flex: 1, backgroundColor: "#F5F6F2" },
  content: { paddingHorizontal: 19, paddingBottom: 28 },
  sectionHeading: { marginTop: 27, marginBottom: 12, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  sectionTitle: { color: "#20352A", fontSize: 17, fontWeight: "900" },
  sectionSubtitle: { color: "#929B93", fontSize: 11, marginTop: 3 },
  sectionIcon: { color: "#8AA592", fontSize: 20 },
  filters: { flexDirection: "row", gap: 7, marginBottom: 13 },
  separator: { height: 10 },
});
