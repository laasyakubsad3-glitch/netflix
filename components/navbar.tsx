"use client";

import { useState, useEffect } from "react";
import { Bell, Search, User, X } from "lucide-react";
import clsx from "clsx";
import Link from "next/link";

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 0) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={clsx(
                "fixed top-0 z-50 w-full transition-all duration-400",
                isScrolled ? "bg-black shadow-md" : "bg-gradient-to-b from-black/80 to-transparent"
            )}
        >
            <div className="flex items-center justify-between px-4 py-4 md:px-12">
                <div className="flex items-center gap-8">
                    <Link href="/">
                        <img
                            src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
                            alt="Logo"
                            className="h-4 md:h-7 cursor-pointer"
                        />
                    </Link>

                    <ul className="hidden md:flex items-center gap-6 text-sm text-gray-300">
                        <li className="cursor-pointer hover:text-white transition font-medium"><Link href="/">Home</Link></li>
                        <li className="cursor-pointer hover:text-white transition"><Link href="/tv">TV Shows</Link></li>
                        <li className="cursor-pointer hover:text-white transition"><Link href="/movies">Movies</Link></li>
                        <li className="cursor-pointer hover:text-white transition"><Link href="/latest">New & Popular</Link></li>
                        <li className="cursor-pointer hover:text-white transition"><Link href="/my-list">My List</Link></li>
                    </ul>
                </div>

                <div className="flex items-center gap-6 text-white">
                    <div className={clsx("flex items-center transition-all duration-300", isSearchOpen ? "bg-black/80 border border-white/50 px-2 py-1 rounded-full" : "")}>
                        {isSearchOpen && (
                            <input
                                type="text"
                                placeholder="Titles, people, genres"
                                className="bg-transparent border-none outline-none text-sm w-48 md:w-64 px-2 text-white placeholder-gray-400"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                autoFocus
                            />
                        )}
                        {isSearchOpen ? (
                            <X className="w-5 h-5 cursor-pointer hover:text-gray-300" onClick={() => setIsSearchOpen(false)} />
                        ) : (
                            <Search className="w-5 h-5 cursor-pointer hover:text-gray-300" onClick={() => setIsSearchOpen(true)} />
                        )}
                    </div>

                    <Bell className="w-5 h-5 cursor-pointer hover:text-gray-300" onClick={() => alert("Notifications clicked")} />
                    <Link href="/account">
                        <div className="flex items-center gap-2 cursor-pointer group">
                            <div className="w-8 h-8 rounded bg-red-600 flex items-center justify-center">
                                <User className="w-5 h-5" />
                            </div>
                        </div>
                    </Link>
                </div>
            </div>
        </header>
    );
}
