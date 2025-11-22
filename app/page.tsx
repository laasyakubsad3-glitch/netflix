"use client";

import { Hero } from "@/components/hero";
import { MovieRow } from "@/components/movie-row";
import { Navbar } from "@/components/navbar";
import { SubscriptionModal } from "@/components/subscription-modal";
import { getMoviesByGenre, getRecommendations, getTrendingMovies, MOVIES } from "@/lib/mock-data";

export default function Home() {
  const trendingMovies = getTrendingMovies();
  const actionMovies = getMoviesByGenre("Action");
  const comedyMovies = getMoviesByGenre("Comedy");
  const sciFiMovies = getMoviesByGenre("Sci-Fi");

  // Mock recommendation based on "Stranger Things" (ID: 1)
  const recommendedMovies = getRecommendations("1");

  return (
    <main className="relative bg-black min-h-screen text-white overflow-x-hidden">
      <Navbar />
      <Hero />

      <div className="relative z-10 -mt-32 pb-20 space-y-4 md:space-y-12 pl-4 md:pl-0">
        <MovieRow title="Trending Now" movies={trendingMovies} />
        <MovieRow title="Top Rated" movies={MOVIES} />
        <MovieRow title="Action Thrillers" movies={actionMovies} />
        <MovieRow title="Comedies" movies={comedyMovies} />
        <MovieRow title="Sci-Fi & Fantasy" movies={sciFiMovies} />

        {recommendedMovies.length > 0 && (
          <MovieRow title="Because you watched Stranger Things" movies={recommendedMovies} />
        )}
      </div>

      {/* Hidden trigger for subscription modal - can be connected to buttons later */}
      <div className="fixed bottom-4 right-4 z-50">
        <SubscriptionModal />
      </div>
    </main>
  );
}
