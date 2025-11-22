export interface Movie {
    id: string;
    title: string;
    description: string;
    thumbnail: string;
    videoUrl: string;
    genre: string;
    tags: string[];
    type: 'movie' | 'tv';
}

export const MOVIES: Movie[] = [
    {
        id: "1",
        title: "Stranger Things",
        description: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments.",
        thumbnail: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=2070&auto=format&fit=crop",
        videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-forest-stream-in-the-sunlight-529-large.mp4",
        genre: "Sci-Fi",
        tags: ["Supernatural", "Teen", "Horror"],
        type: 'tv',
    },
    {
        id: "2",
        title: "The Crown",
        description: "Follows the political rivalries and romance of Queen Elizabeth II's reign.",
        thumbnail: "https://images.unsplash.com/photo-1595769816263-9b910be24d5f?q=80&w=2079&auto=format&fit=crop",
        videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-waves-in-the-water-1164-large.mp4",
        genre: "Drama",
        tags: ["Royalty", "History", "British"],
        type: 'tv',
    },
    {
        id: "3",
        title: "Inception",
        description: "A thief who steals corporate secrets through the use of dream-sharing technology.",
        thumbnail: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=2025&auto=format&fit=crop",
        videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-stars-in-space-1610-large.mp4",
        genre: "Action",
        tags: ["Sci-Fi", "Thriller", "Mind-bending"],
        type: 'movie',
    },
    {
        id: "4",
        title: "The Office",
        description: "A mockumentary on a group of typical office workers, where the workday consists of ego clashes.",
        thumbnail: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=2070&auto=format&fit=crop",
        videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-people-working-in-an-office-1297-large.mp4",
        genre: "Comedy",
        tags: ["Sitcom", "Workplace", "Funny"],
        type: 'tv',
    },
    {
        id: "5",
        title: "Interstellar",
        description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
        thumbnail: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop",
        videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-stars-in-space-1610-large.mp4",
        genre: "Sci-Fi",
        tags: ["Space", "Adventure", "Drama"],
        type: 'movie',
    },
    {
        id: "6",
        title: "Breaking Bad",
        description: "A high school chemistry teacher turned methamphetamine manufacturing drug dealer.",
        thumbnail: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=2070&auto=format&fit=crop",
        videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-forest-stream-in-the-sunlight-529-large.mp4",
        genre: "Drama",
        tags: ["Crime", "Thriller", "Suspense"],
        type: 'tv',
    },
    {
        id: "7",
        title: "The Dark Knight",
        description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham.",
        thumbnail: "https://images.unsplash.com/photo-1509347528160-9a9e33742cd4?q=80&w=2070&auto=format&fit=crop",
        videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-stars-in-space-1610-large.mp4",
        genre: "Action",
        tags: ["Superhero", "Crime", "Noir"],
        type: 'movie',
    },
    {
        id: "8",
        title: "Friends",
        description: "Follows the personal and professional lives of six twenty to thirty-something-year-old friends living in Manhattan.",
        thumbnail: "https://images.unsplash.com/photo-1522071901873-411886a10004?q=80&w=2070&auto=format&fit=crop",
        videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-people-working-in-an-office-1297-large.mp4",
        genre: "Comedy",
        tags: ["Sitcom", "Romance", "Ensemble"],
        type: 'tv',
    },
    {
        id: "9",
        title: "Avengers: Endgame",
        description: "After the devastating events of Infinity War, the universe is in ruins.",
        thumbnail: "https://images.unsplash.com/photo-1608889476561-6242cfdbf622?q=80&w=2070&auto=format&fit=crop",
        videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-stars-in-space-1610-large.mp4",
        genre: "Action",
        tags: ["Superhero", "Sci-Fi", "Epic"],
        type: 'movie',
    },
    {
        id: "10",
        title: "The Witcher",
        description: "Geralt of Rivia, a solitary monster hunter, struggles to find his place in a world where people often prove more wicked than beasts.",
        thumbnail: "https://images.unsplash.com/photo-1519074069444-1ba4fff66d16?q=80&w=2070&auto=format&fit=crop",
        videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-forest-stream-in-the-sunlight-529-large.mp4",
        genre: "Sci-Fi",
        tags: ["Fantasy", "Magic", "Adventure"],
        type: 'tv',
    },
    {
        id: "11",
        title: "Brooklyn Nine-Nine",
        description: "Comedy series following the exploits of Det. Jake Peralta and his diverse, lovable colleagues as they police the NYPD's 99th Precinct.",
        thumbnail: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?q=80&w=2070&auto=format&fit=crop",
        videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-people-working-in-an-office-1297-large.mp4",
        genre: "Comedy",
        tags: ["Sitcom", "Police", "Funny"],
        type: 'tv',
    },
    {
        id: "12",
        title: "Dune",
        description: "Feature adaptation of Frank Herbert's science fiction novel about the son of a noble family entrusted with the protection of the most valuable asset and most vital element in the galaxy.",
        thumbnail: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?q=80&w=2070&auto=format&fit=crop",
        videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-stars-in-space-1610-large.mp4",
        genre: "Sci-Fi",
        tags: ["Space", "Epic", "Adventure"],
        type: 'movie',
    },
    {
        id: "13",
        title: "Squid Game",
        description: "Hundreds of cash-strapped players accept a strange invitation to compete in children's games.",
        thumbnail: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=2025&auto=format&fit=crop",
        videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-waves-in-the-water-1164-large.mp4",
        genre: "Drama",
        tags: ["Thriller", "Survival", "Korean"],
        type: 'tv',
    },
    {
        id: "14",
        title: "Spider-Man: No Way Home",
        description: "With Spider-Man's identity now revealed, Peter asks Doctor Strange for help.",
        thumbnail: "https://images.unsplash.com/photo-1635805737707-575885ab0820?q=80&w=2070&auto=format&fit=crop",
        videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-stars-in-space-1610-large.mp4",
        genre: "Action",
        tags: ["Superhero", "Adventure", "Marvel"],
        type: 'movie',
    },
    {
        id: "15",
        title: "Ted Lasso",
        description: "American college football coach Ted Lasso heads to London to manage AFC Richmond, a struggling English Premier League football team.",
        thumbnail: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=2070&auto=format&fit=crop",
        videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-people-working-in-an-office-1297-large.mp4",
        genre: "Comedy",
        tags: ["Sports", "Feel-good", "Drama"],
        type: 'tv',
    },
    {
        id: "16",
        title: "The Matrix",
        description: "A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.",
        thumbnail: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=2070&auto=format&fit=crop",
        videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-stars-in-space-1610-large.mp4",
        genre: "Sci-Fi",
        tags: ["Action", "Cyberpunk", "Classic"],
        type: 'movie',
    },
    {
        id: "17",
        title: "Peaky Blinders",
        description: "A gangster family epic set in 1900s England, centering on a gang who sew razor blades in the peaks of their caps, and their fierce boss Tommy Shelby.",
        thumbnail: "https://images.unsplash.com/photo-1605218427368-35b019b8db5c?q=80&w=2070&auto=format&fit=crop",
        videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-waves-in-the-water-1164-large.mp4",
        genre: "Drama",
        tags: ["Crime", "Historical", "Gangster"],
        type: 'tv',
    },
    {
        id: "18",
        title: "Black Panther",
        description: "T'Challa, heir to the hidden but advanced kingdom of Wakanda, must step forward to lead his people into a new future and must confront a challenger from his country's past.",
        thumbnail: "https://images.unsplash.com/photo-1635805737707-575885ab0820?q=80&w=2070&auto=format&fit=crop",
        videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-stars-in-space-1610-large.mp4",
        genre: "Action",
        tags: ["Superhero", "Marvel", "Adventure"],
        type: 'movie',
    },
    {
        id: "19",
        title: "Seinfeld",
        description: "The continuing misadventures of neurotic New York City stand-up comedian Jerry Seinfeld and his equally neurotic New York City friends.",
        thumbnail: "https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?q=80&w=2070&auto=format&fit=crop",
        videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-people-working-in-an-office-1297-large.mp4",
        genre: "Comedy",
        tags: ["Sitcom", "Classic", "New York"],
        type: 'tv',
    },
    {
        id: "20",
        title: "Blade Runner 2049",
        description: "Young Blade Runner K's discovery of a long-buried secret leads him to track down former Blade Runner Rick Deckard, who's been missing for thirty years.",
        thumbnail: "https://images.unsplash.com/photo-1535905557558-afc4877a26fc?q=80&w=2070&auto=format&fit=crop",
        videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-stars-in-space-1610-large.mp4",
        genre: "Sci-Fi",
        tags: ["Cyberpunk", "Thriller", "Visuals"],
        type: 'movie',
    }
];

export function getRecommendations(movieId: string): Movie[] {
    const movie = MOVIES.find((m) => m.id === movieId);
    if (!movie) return [];

    return MOVIES.filter(
        (m) =>
            m.id !== movieId &&
            (m.genre === movie.genre || m.tags.some((t) => movie.tags.includes(t)))
    );
}

export function getMoviesByGenre(genre: string): Movie[] {
    return MOVIES.filter((m) => m.genre === genre);
}

export function getTrendingMovies(): Movie[] {
    return MOVIES.slice(0, 4);
}
