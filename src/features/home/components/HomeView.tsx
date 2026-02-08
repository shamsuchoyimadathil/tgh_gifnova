"use client";
import { GifGridView } from "@/features/home/components/GifGridView";
import { API_ENDPOINTS } from "@/config/endpoint";
import useFetchPagination from "@/services/fetch/useFetchPagination";
import { FC } from "react";
import { TGif } from "@/features/home/types/home.type";

export const HomeView: FC = () => {
    const fetchState = useFetchPagination<TGif>(API_ENDPOINTS.TRENDING, {
        key: "trending",
    });

    return (
        <GifGridView
            fetchState={fetchState}
            emptyTitle="No GIFs Found"
            emptyDescription="Try checking back later for more trending GIFs."
        />

    )
}