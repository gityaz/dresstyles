import { HeroSection } from "@/components/home/HeroSection"
import { FeaturedCollections } from "@/components/home/FeaturedCollections"
import { BrandStory } from "@/components/home/BrandStory"

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturedCollections />
      <BrandStory />
    </>
  )
}