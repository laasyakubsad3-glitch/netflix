"use client";

import { motion } from "framer-motion";
import { Movie } from "@/lib/mock-data";
import { Play, Plus, ThumbsUp, ChevronDown, Info } from "lucide-react";

interface MovieCardProps {
    movie: Movie;
}

export function MovieCard({ movie }: MovieCardProps) {
    return (
        <motion.div
            className="group relative h-28 min-w-[180px] cursor-pointer md:h-36 md:min-w-[260px]"
            whileHover={{ scale: 1.05, zIndex: 20 }}
            transition={{ duration: 0.2 }}
        >
            <img
                src={movie.thumbnail}
                alt={movie.title}
                className="rounded-md object-cover transition duration-200 group-hover:rounded-b-none shadow-md h-full w-full"
            />

            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-2 lg:p-4 rounded-md">
                <div className="flex items-center gap-2 mb-2">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-white hover:bg-neutral-200 transition cursor-pointer">
                        <Play className="w-4 h-4 fill-black text-black" />
                    </div>
                    <div className="flex items-center justify-center w-8 h-8 rounded-full border-2 border-gray-300 hover:border-white text-white cursor-pointer bg-black/20">
                        <Plus className="w-4 h-4" />
                    </div>
                    <div className="ml-auto flex items-center justify-center w-8 h-8 rounded-full border-2 border-gray-300 hover:border-white text-white cursor-pointer bg-black/20">
                        <Info className="w-4 h-4" />
                    </div>
                </div>

                <div className="flex flex-col gap-0.5">
                    <h3 className="text-white font-bold text-sm drop-shadow-md">{movie.title}</h3>
                    <div className="flex flex-row items-center gap-2 text-[10px] text-white/90 font-medium">
                        <span className="text-green-400">98% Match</span>
                        <span className="border border-white/40 px-1 rounded text-[9px] bg-black/20">HD</span>
                        <span>{movie.genre}</span>
                    </div>
                    <div className="flex flex-row items-center gap-2 text-[10px] text-gray-300">
                        {movie.tags.slice(0, 2).join(" • ")}
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
