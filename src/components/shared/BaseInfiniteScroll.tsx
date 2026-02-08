'use client';

import { FCC } from "@/types/common";
import { Loader2 } from "lucide-react";
import { useRef, useEffect, useCallback } from "react";

interface BaseInfiniteScrollProps {
    loadMore: () => void;
    hasMore: boolean;
    showEndMessage?: boolean;
}

export const BaseInfiniteScroll: FCC<BaseInfiniteScrollProps> = ({
    children,
    loadMore,
    hasMore,
    showEndMessage = true,
}) => {
    const observerTarget = useRef<HTMLDivElement>(null);

    const handleObserver = useCallback(
        (entries: IntersectionObserverEntry[]) => {
            const target = entries[0];
            if (target.isIntersecting && hasMore) {
                loadMore();
            }
        },
        [hasMore, loadMore],
    );

    useEffect(() => {
        const observer = new IntersectionObserver(handleObserver, {
            rootMargin: "0px 0px 50px 0px",
        });

        const currentTarget = observerTarget.current;

        if (currentTarget) {
            observer.observe(currentTarget);
        }

        return () => {
            if (currentTarget) {
                observer.unobserve(currentTarget);
            }
        };
    }, [handleObserver]);

    return (
        <>
            {children}

            {hasMore && (
                <div className="flex justify-center py-4">
                    {<Loader2 className="my-4 h-8 w-8 animate-spin text-primary" />}
                </div>
            )}

            {hasMore && <div ref={observerTarget} style={{ height: "1px" }} />}

            {!hasMore && showEndMessage && (
                <div className="text-center text-muted-foreground py-4 text-sm">
                    You&apos;ve reached the end of the list.
                </div>
            )}
        </>
    );
};

