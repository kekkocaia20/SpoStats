export interface TopTrackItem {
  rank: number;
  id: string;
  name: string;
  artists: string[];
  album_image: string | null;
}

export interface TopArtistItem {
  rank: number;
  id: string;
  name: string;
  genres: string[];
  image: string | null;
}

export interface RecentPlayItem {
  played_at: string;
  id: string;
  name: string;
  artists: string[];
}

export interface DailySnapshot {
  date: string;
  top_tracks: TopTrackItem[];
  top_artists: TopArtistItem[];
  recently_played: RecentPlayItem[];
}

export interface IndexData {
  dates: string[];
}