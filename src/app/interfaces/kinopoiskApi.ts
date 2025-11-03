export interface KinopoiskApiResponse {
  docs: Film[];
  total: number;
  limit: number;
  page: number;
  pages: number;
}
export interface Film {
  id: number;
  name: string;
  alternativeName: string | null;
  year: number;
  rating: {
    kp: number;
    imdb: number;
  };
  poster: {
    url: string;
    previewUrl: string;
  } | null;
  genres: Array<{ name: string }>;
  description: string | null;
}
