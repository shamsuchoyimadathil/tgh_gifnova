'use client';
import { AxiosResponse } from "axios";
import { useMemo } from "react";
import { env } from "@/config/env";
import { useInfiniteQuery } from "@tanstack/react-query";
import http from "@/lib/http";
import { API_CONSTANT } from "@/config/const";

export type TGiphyMeta = {
    status: number;
    msg: string;
    response_id: string;
};

export type TGiphyPagination = {
    total_count: number;
    count: number;
    offset: number;
};

export type TApiResponse<T = unknown> = {
    data: T;
    meta: TGiphyMeta;
    pagination?: TGiphyPagination;
};

export type InfinityNewType<T> = {
    data: T[];
    next?: number;
};

type UseFetchPageProps = {
    url?: string;
    params?: string;
    enabled?: boolean;
    limit?: number;
    key?: string | string[];
};


export type UseFetchPageRes<T> = {
    isEmpty: boolean;
    flatData: T[];
    isLoading: boolean;
    fetchMore: () => void;
    hasMore: boolean;
};

const useFetchPagination = <T = unknown>(
    key: string,
    options?: UseFetchPageProps,
): UseFetchPageRes<T> => {

    const fetchData = async ({
        url,
    }: UseFetchPageProps): Promise<InfinityNewType<T>> => {
        const config = {
            baseURL: env.API_URL,
            headers: {
                Accept: "application/json",
            },
        };
        const response: AxiosResponse<TApiResponse<T[]>> = await http.get(url!, config);

        const resData = response.data;

        if (!resData.pagination) {
            return {
                data: resData.data,
                next: undefined,
            }
        }

        const { offset, count, total_count } = resData.pagination;
        const nextOffset = offset + count;

        return {
            data: resData.data,
            next: nextOffset < total_count ? nextOffset : undefined,
        };
    };

    const queryKey = options?.key
        ? (Array.isArray(options.key) ? options.key : [options.key])
        : options?.params
            ? [key, options.params]
            : [key];

    const { data, isLoading, fetchNextPage, hasNextPage } =
        useInfiniteQuery({
            queryKey,
            queryFn: ({ pageParam }) => {
                const currentOffset = pageParam as number;
                const queryParams = `?api_key=${env.GIPHY_API_KEY}&limit=${options?.limit ?? API_CONSTANT.PAGE_LIMIT}&offset=${currentOffset}${options?.params ? `&${options.params}` : ""}`;

                return fetchData({
                    ...options,
                    url: `${key}${queryParams}`,
                });
            },
            initialPageParam: 0,
            getNextPageParam: (lastPage) => lastPage?.next ?? undefined,
            enabled: options?.enabled,
            refetchOnWindowFocus: false,
        });

    const flatData = useMemo(() => {
        return data?.pages?.flatMap((page) => page.data) ?? [];
    }, [data]);


    return {
        isEmpty: flatData.length === 0,
        flatData,
        isLoading,
        fetchMore: fetchNextPage,
        hasMore: !!hasNextPage,
    };
};
export default useFetchPagination;
