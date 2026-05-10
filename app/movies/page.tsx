import { movies } from "@/app/data/movies";
import MoviesClient from "./MoviesClient";

export default function MoviesPage() {
  return <MoviesClient movies={movies} />;
}