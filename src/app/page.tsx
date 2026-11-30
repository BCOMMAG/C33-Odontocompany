import { Hero } from "@/components/Hero";
import { UnimedBanner } from "@/components/UnimedBanner";
import { TreatmentsGrid } from "@/components/TreatmentsGrid";
import { ClinicGallery } from "@/components/ClinicGallery";
import { TeamSection } from "@/components/TeamSection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { BlogPreview } from "@/components/BlogPreview";
import { FaqSection } from "@/components/FaqSection";
import { LocationSection } from "@/components/LocationSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <UnimedBanner />
      <TreatmentsGrid />
      <ClinicGallery />
      <TeamSection />
      <ReviewsSection />
      <BlogPreview />
      <FaqSection />
      <LocationSection />
    </>
  );
}
