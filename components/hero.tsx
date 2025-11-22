"use client";

import { BackgroundCircles } from "@/components/ui/background-circles";
import { Play, Info } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
    return (
        <div className="relative h-screen w-full overflow-hidden">
            <BackgroundCircles
                title="Stranger Things"
                description="When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces, and one strange little girl."
                variant="secondary"
            />

            <div className="absolute bottom-32 left-4 md:left-12 z-20 flex gap-4">
                <Button
                    className="bg-white text-black hover:bg-white/90 px-8 py-6 text-lg font-bold rounded-md flex items-center gap-2"
                >
                    <Play className="w-6 h-6 fill-black" />
                    Play
                </Button>
                <Button
                    className="bg-gray-500/70 text-white hover:bg-gray-500/50 px-8 py-6 text-lg font-bold rounded-md flex items-center gap-2 backdrop-blur-sm"
                >
                    <Info className="w-6 h-6" />
                    More Info
                </Button>
            </div>
        </div>
    );
}
