export type TGifImage = {
    url: string;
    width: string;
    height: string;
};

export type TGifImages = {
    original: TGifImage;
    fixed_width: TGifImage;
};

export type TGif = {
    id: string;
    title: string;
    images: TGifImages;
};
