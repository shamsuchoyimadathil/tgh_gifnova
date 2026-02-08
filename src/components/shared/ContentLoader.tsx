'use client';

import { FC, useState } from "react";

const COLORS = [
    "bg-purple-500",
    "bg-red-500",
    "bg-green-500",
    "bg-yellow-500",
    "bg-blue-500",
];

export const ContentLoader: FC = () => {
    // Generate a deterministic or random set of heights for the skeleton
    const [placeholders] = useState(() => Array.from({ length: 12 }).map((_, i) => ({
        id: i,
        height: 150 + (i % 4) * 85, // Deterministic height to avoid hydration mismatch
        color: COLORS[i % COLORS.length],
    })));

    return (
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
            {placeholders.map((item) => (
                <div
                    key={item.id}
                    className={`w-full rounded-md animate-pulse ${item.color}`}
                    style={{ height: `${item.height}px` }}
                />
            ))}
        </div>
    );
};
