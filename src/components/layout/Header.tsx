"use client";

import { FC } from "react";
import Link from "next/link";
import { SearchAutocomplete } from "@/features/search/components/SearchAutocomplete";

export const Header: FC = () => {
    return (
        <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-md border-b border-border/40 shadow-sm">
            <div className="container mx-auto px-4 py-3 md:py-4 flex flex-col md:flex-row items-center justify-between gap-4">
                <Link href="/" className="shrink-0 hover:opacity-90 transition-opacity">
                    <div className="flex items-center gap-1 select-none">
                        <span className="text-3xl md:text-4xl font-black tracking-tighter bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                            GIFNOVA
                        </span>
                        <div className="h-2 w-2 rounded-full bg-pink-500 mt-3 animate-pulse" />
                    </div>
                </Link>

                <div className="w-full max-w-3xl">
                    <SearchAutocomplete />
                </div>
            </div>
        </header>
    );
};