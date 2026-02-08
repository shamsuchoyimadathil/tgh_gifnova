import { SearchView } from "@/features/search/components/SearchView";
import { BaseMeta } from "@/components/shared/BaseMeta";
import { Metadata } from "next";

type SearchPageProps = {
    params: Promise<{
        keyword: string;
    }>;
};

export async function generateMetadata({ params }: SearchPageProps): Promise<Metadata> {
    const { keyword } = await params;
    const decodedKeyword = decodeURIComponent(keyword);
    return BaseMeta({
        title: `${decodedKeyword} GIFs`,
        description: `Explore the best GIFs for ${decodedKeyword} on GifNova.`,
    });
}

export default async function SearchPage({ params }: SearchPageProps) {
    const { keyword } = await params;
    return (
        <div>
            <SearchView keyword={keyword} />
        </div>
    )
}
