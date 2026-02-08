"use client";

import { API_ENDPOINTS } from "@/config/endpoint";
import { useDebounce } from "@/hooks/useDebounce";
import useFetchPagination from "@/services/fetch/useFetchPagination";
import { Loader2, Search, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { FC, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BaseDataState } from "@/components/shared/BaseDataState";

type Suggestion = {
    name: string;
};

export const SearchAutocomplete: FC = () => {
    const [query, setQuery] = useState("");
    const [isOpen, setIsOpen] = useState(false);
    const router = useRouter();
    const wrapperRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    const debouncedQuery = useDebounce(query, 300);

    const { flatData: suggestions, isLoading, isEmpty } = useFetchPagination<Suggestion>(
        API_ENDPOINTS.AUTOCOMPLETE,
        {
            key: ["autocomplete", debouncedQuery],
            enabled: debouncedQuery.length > 0,
            params: `q=${debouncedQuery}`,
            limit: 5,
        }
    );



    const handleSearch = (term: string) => {
        if (!term.trim()) return;
        setIsOpen(false);
        setQuery(term);
        router.push(`/search/${encodeURIComponent(term)}`);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter") {
            handleSearch(query);
        }
    };

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);


    return (
        <div ref={wrapperRef} className="relative w-full max-w-4xl mx-auto group">
            <div className="flex items-center gap-0 shadow-lg rounded-md overflow-hidden transition-shadow duration-300 hover:shadow-xl hover:shadow-purple-500/20 focus-within:shadow-purple-500/30">
                <div className="relative flex-grow bg-white">
                    <Input
                        ref={inputRef}
                        type="text"
                        value={query}
                        onChange={(e) => {
                            setQuery(e.target.value);
                            setIsOpen(true);
                        }}
                        onKeyDown={handleKeyDown}
                        onFocus={() => setIsOpen(true)}
                        placeholder="Search for GIFs and Stickers"
                        className="w-full h-12 pl-4 pr-10 text-lg bg-transparent border-0 rounded-none focus-visible:ring-0 text-black placeholder:text-gray-400 caret-black"
                    />
                    {query && (
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => {
                                setQuery("");
                                setIsOpen(false);
                                inputRef.current?.focus();
                            }}
                            className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 hover:bg-gray-100/50 text-gray-400 hover:text-gray-600 rounded-full transition-colors"
                        >
                            <X size={18} />
                        </Button>
                    )}
                </div>
                <Button
                    onClick={() => handleSearch(query)}
                    className="h-12 px-6 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-l-none hover:opacity-95 transition-all duration-300 font-bold tracking-wide cursor-pointer"
                >
                    <Search className="text-white w-6 h-6" />
                </Button>
            </div>

            {isOpen && query.length > 0 && (
                <div className="absolute top-full left-0 right-0 z-50 mt-1 bg-background/95 backdrop-blur-md shadow-xl rounded-md overflow-hidden border border-border/50 animate-in fade-in zoom-in-95 duration-200">
                    <BaseDataState
                        loading={isLoading || query !== debouncedQuery}
                        isEmpty={isEmpty && query === debouncedQuery}
                        emptyTitle="No Results Found"
                        emptyDescription={`We couldn't find any suggestions for "${query}"`}
                        loader={
                            <div className="p-6 flex justify-center items-center text-muted-foreground">
                                <Loader2 className="w-6 h-6 animate-spin mr-2" />
                                Loading...
                            </div>
                        }
                    >
                        <ul>
                            {suggestions.map((item, index) => (
                                <li key={index}>
                                    <Button
                                        variant="ghost"
                                        onClick={() => handleSearch(item.name)}
                                        className="w-full justify-start text-left h-auto px-4 py-3 hover:bg-accent/50 text-foreground font-medium text-lg gap-3 transition-colors group/item cursor-pointer"
                                    >
                                        <Search size={18} className="text-muted-foreground group-hover/item:text-purple-400 transition-colors" />
                                        {item.name}
                                    </Button>
                                </li>
                            ))}
                        </ul>
                    </BaseDataState>
                </div>
            )}
        </div>
    );
};
