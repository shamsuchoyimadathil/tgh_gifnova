"use client";
import { GifGridView } from "@/features/home/components/GifGridView";
import { API_ENDPOINTS } from "@/config/endpoint";
import useFetchPagination from "@/services/fetch/useFetchPagination";
import { TGif } from "@/features/home/types/home.type";
import { FC } from "react";

type SearchViewProps = {
    keyword: string;
};

export const SearchView: FC<SearchViewProps> = ({ keyword }) => {
    const fetchState = useFetchPagination<TGif>(API_ENDPOINTS.SEARCH, {
        key: ["search", keyword],
        params: `q=${keyword}`,
    });

    return (
        <GifGridView
            fetchState={fetchState}
            emptyTitle={`No results found for "${decodeURIComponent(keyword)}"`}
            emptyDescription="Try searching for something else."
        />
    )
}