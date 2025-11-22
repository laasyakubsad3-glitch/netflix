"use client";

import { Movie } from "@/lib/mock-data";
import { MovieCard } from "@/components/movie-card";

interface MovieGridProps {
    title: string;
    movies: Movie[];
}

export function MovieGrid({ title, movies }: MovieGridProps) {
    return (
        <div className="space-y-4 px-4 md:px-12 mt-4">
            <h2 className="text-xl font-semibold text-[#e5e5e5] transition duration-200 hover:text-white md:text-2xl">
                {title}
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {movies.map((movie) => (
                    <MovieCard key={movie.id} movie={movie} />
                ))}
            </div>
        </div>
    );
}
