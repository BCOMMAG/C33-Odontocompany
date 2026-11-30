import { Hero } from "@/components/Hero";
import { UnimedBanner } from "@/components/UnimedBanner";
import { StatsSection } from "@/components/StatsSection";
import { TreatmentsGrid } from "@/components/TreatmentsGrid";
import { ClinicGallery } from "@/components/ClinicGallery";
import { ReviewsSection } from "@/components/ReviewsSection";
import { BlogPreview } from "@/components/BlogPreview";
import { FaqSection } from "@/components/FaqSection";
import { LocationSection } from "@/components/LocationSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <UnimedBanner />
      <StatsSection />
      <TreatmentsGrid />
      <ClinicGallery />
      <ReviewsSection />
      <BlogPreview />
      <FaqSection />
      <LocationSection />
    </>
  );
}
