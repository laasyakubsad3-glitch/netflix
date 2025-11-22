"use client";

import { Movie } from "@/lib/mock-data";
import { MovieCard } from "@/components/movie-card";
import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface MovieRowProps {
    title: string;
    movies: Movie[];
}

export function MovieRow({ title, movies }: MovieRowProps) {
    const rowRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: "left" | "right") => {
        if (rowRef.current) {
            const { scrollLeft, clientWidth } = rowRef.current;
            const scrollTo =
                direction === "left"
                    ? scrollLeft - clientWidth
                    : scrollLeft + clientWidth;
            rowRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
        }
    };

    return (
        <div className="space-y-0.5 md:space-y-2 px-4 md:px-12 mt-4">
            <h2 className="w-56 cursor-pointer text-sm font-semibold text-[#e5e5e5] transition duration-200 hover:text-white md:text-2xl">
                {title}
            </h2>

            <div className="group relative md:-ml-2">
                <div
                    className="absolute top-0 bottom-0 left-2 z-40 m-auto h-full w-12 cursor-pointer opacity-0 transition group-hover:opacity-100 bg-black/30 hover:bg-black/60 flex items-center justify-center"
                    onClick={() => scroll("left")}
                >
                    <ChevronLeft className="h-9 w-9 text-white" />
                </div>

                <div
                    ref={rowRef}
                    className="flex items-center space-x-0.5 overflow-x-scroll scrollbar-hide md:space-x-2.5 md:p-2 scroll-smooth"
                >
                    {movies.map((movie) => (
                        <MovieCard key={movie.id} movie={movie} />
                    ))}
                </div>

                <div
                    className="absolute top-0 bottom-0 right-2 z-40 m-auto h-full w-12 cursor-pointer opacity-0 transition group-hover:opacity-100 bg-black/30 hover:bg-black/60 flex items-center justify-center"
                    onClick={() => scroll("right")}
                >
                    <ChevronRight className="h-9 w-9 text-white" />
                </div>
            </div>
        </div>
    );
}
