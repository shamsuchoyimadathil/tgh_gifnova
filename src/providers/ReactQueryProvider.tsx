"use client";

import { queryClient } from "@/lib/queryClient";
import { FCC } from "@/types/common";
import { QueryClientProvider } from "@tanstack/react-query";

const ReactQueryProvider: FCC = ({ children }) => {
    return (
        <QueryClientProvider client={queryClient}>
            {children}
        </QueryClientProvider>
    );
};

export default ReactQueryProvider;
