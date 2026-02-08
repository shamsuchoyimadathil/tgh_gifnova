'use client';

import { X } from "lucide-react";
import { BaseDataState } from "@/components/shared/BaseDataState";
import { BaseInfiniteScroll } from "@/components/shared/BaseInfiniteScroll";
import { BaseModal } from "@/components/shared/BaseModal";
import { Button } from "@/components/ui/button";
import { ContentLoader } from "@/features/home/components/ContentLoader";
import { UseFetchPageRes } from "@/services/fetch/useFetchPagination";
import Image from "next/image";
import { FC, useEffect, useState } from "react";
import { TGif } from "@/features/home/types/home.type";

type GifGridViewProps = {
    fetchState: UseFetchPageRes<TGif>;
    emptyTitle?: string;
    emptyDescription?: string;
};

export const GifGridView: FC<GifGridViewProps> = ({
    fetchState,
    emptyTitle = "No GIFs Found",
    emptyDescription = "Try searching for something else.",
}) => {
    const { flatData, isLoading, fetchMore, hasMore, isEmpty } = fetchState;
    const [selectedGif, setSelectedGif] = useState<TGif | null>(null);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <>
            <BaseDataState
                loading={isLoading}
                loader={<ContentLoader />}
                isEmpty={isEmpty}
                emptyTitle={emptyTitle}
                emptyDescription={emptyDescription}
            >
                <BaseInfiniteScroll hasMore={hasMore} loadMore={fetchMore}>
                    <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
                        {flatData.map((gif) => (
                            <div
                                key={gif.id}
                                className="break-inside-avoid relative group rounded-lg overflow-hidden bg-muted cursor-pointer"
                                onClick={() => setSelectedGif(gif)}
                            >
                                <Image
                                    src={gif.images.fixed_width.url}
                                    alt={gif.title}
                                    className="w-full h-auto object-cover transform transition-transform duration-300 group-hover:scale-105"
                                    width={parseInt(gif.images.fixed_width.width)}
                                    height={parseInt(gif.images.fixed_width.height)}
                                    unoptimized
                                />
                            </div>
                        ))}
                    </div>
                </BaseInfiniteScroll>
            </BaseDataState>
            {selectedGif && (
                <BaseModal
                    open={!!selectedGif}
                    onClose={() => setSelectedGif(null)}
                    title={selectedGif?.title || ""}
                    className="w-auto sm:max-w-none max-w-[95vw] p-0 bg-transparent border-none shadow-none text-white overflow-hidden"
                    childrenWrapperClassName="p-0 max-h-none overflow-visible"
                    showDialogHeader={false}
                    showCloseButton={false}
                >
                    {selectedGif && (
                        <div className="relative flex items-center justify-center">
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => setSelectedGif(null)}
                                className="absolute top-2 right-2 bg-black/50 hover:bg-black/70 text-white rounded-full z-50 h-8 w-8"
                            >
                                <X className="w-4 h-4" />
                            </Button>
                            <div className="relative flex items-center justify-center">
                                <Image
                                    src={selectedGif.images.original.url}
                                    alt={selectedGif.title}
                                    width={parseInt(selectedGif.images.original.width)}
                                    height={parseInt(selectedGif.images.original.height)}
                                    className="w-auto h-[85vh] max-w-[95vw] object-contain rounded-md"
                                    unoptimized
                                />
                            </div>
                        </div>
                    )}
                </BaseModal>
            )}
        </>
    );
};
