import { HomeView } from "@/features/home/components/HomeView";
import { BaseMeta } from "@/components/shared/BaseMeta";
import { Metadata } from "next";

export const metadata: Metadata = BaseMeta({
  title: "Trending GIFs | GifNova",
  description: "Discover the latest trending GIFs on GifNova.",
});

export default function Home() {
  return <HomeView />;
}
