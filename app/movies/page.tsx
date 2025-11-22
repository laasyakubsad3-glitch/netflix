"use client";

import { Navbar } from "@/components/navbar";
import { MovieGrid } from "@/components/movie-grid";
import { MOVIES } from "@/lib/mock-data";

export default function MoviesPage() {
    const movies = MOVIES.filter((m) => m.type === "movie");
    const actionMovies = movies.filter((m) => m.genre === "Action");
    const sciFiMovies = movies.filter((m) => m.genre === "Sci-Fi");

    return (
        <div className="min-h-screen bg-black text-white">
            <Navbar />
            <div className="pt-32 pb-20 space-y-12 pl-4 md:pl-12">
                <h1 className="text-4xl font-bold">Movies</h1>
                <MovieGrid title="All Movies" movies={movies} />
                <MovieGrid title="Action" movies={actionMovies} />
                <MovieGrid title="Sci-Fi" movies={sciFiMovies} />
            </div>
        </div>
    );
}
