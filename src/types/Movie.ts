export type Movie = {
  id: string;
  title: string;
  watched: boolean;
  posterColor: string;
};

export type MovieFilter = "all" | "unwatched" | "watched";
