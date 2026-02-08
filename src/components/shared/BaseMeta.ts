import { Metadata } from 'next';

type BaseMetaProps = {
    title?: string;
    description?: string;
    openGraph?: {
        title?: string;
        description?: string;
        images?: string[];
    };
};

export const BaseMeta = ({
    title = 'GifNova',
    description = 'Discover and share the best GIFs on GifNova',
    openGraph,
}: BaseMetaProps = {}): Metadata => {
    const fullTitle = title === 'GifNova' ? title : `${title} | GifNova`;

    return {
        title: fullTitle,
        description,

        openGraph: {
            title: fullTitle,
            description,
            type: 'website',
            siteName: 'GifNova',
            ...openGraph,
        },
        twitter: {
            card: 'summary_large_image',
            title: fullTitle,
            description,
        },
    };
};
