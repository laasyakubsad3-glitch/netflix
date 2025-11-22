"use client";

import { Navbar } from "@/components/navbar";
import { MovieGrid } from "@/components/movie-grid";
import { MOVIES } from "@/lib/mock-data";

export default function TVShowsPage() {
    const tvShows = MOVIES.filter((m) => m.type === "tv");
    const dramas = tvShows.filter((m) => m.genre === "Drama");
    const comedies = tvShows.filter((m) => m.genre === "Comedy");

    return (
        <div className="min-h-screen bg-black text-white">
            <Navbar />
            <div className="pt-32 pb-20 space-y-12 pl-4 md:pl-12">
                <h1 className="text-4xl font-bold">TV Shows</h1>
                <MovieGrid title="All TV Shows" movies={tvShows} />
                <MovieGrid title="Dramas" movies={dramas} />
                <MovieGrid title="Comedies" movies={comedies} />
            </div>
        </div>
    );
}
