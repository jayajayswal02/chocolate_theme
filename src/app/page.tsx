import { AboutSection } from "@/components/AboutSection";
import {
  AmbientBackdrop,
  BirthdayBalloons,
  FloatingChocolates,
} from "@/components/AmbientBackdrop";
import { BirthdayCakeSection } from "@/components/BirthdayCakeSection";
import { CelebrationCountdown } from "@/components/CelebrationCountdown";
import { CelebrationProvider } from "@/components/CelebrationProvider";
import { ChocolateDripDivider } from "@/components/ChocolateDripDivider";
import { ChocolateFountainSection } from "@/components/ChocolateFountainSection";
import { ChocolateTreatsSection } from "@/components/ChocolateTreatsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { FortuneJarSection } from "@/components/FortuneJarSection";
import { GamesSection } from "@/components/GamesSection";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { RsvpSection } from "@/components/RsvpSection";
import { SurpriseSection } from "@/components/SurpriseSection";
import { SweetMemoriesSection } from "@/components/SweetMemoriesSection";
import { TimelineSection } from "@/components/TimelineSection";
import { WishWallSection } from "@/components/WishWallSection";

export default function Home() {
  return (
    <CelebrationProvider>
      <div className="relative min-h-screen bg-[#FFF1D6] text-[#2B160F]">
        <AmbientBackdrop />
        <Navbar />

        <main className="relative z-20">
          <HeroSection />

          <ChocolateDripDivider
            topColor="#F2D7AE"
            dripColor="#C58A4A"
            highlightColor="#FFF1D6"
            className="bg-[#FFF8EB]"
          />

          <AboutSection />

          <ChocolateDripDivider
            topColor="#F2D7AE"
            dripColor="#C58A4A"
            highlightColor="#FFF1D6"
            className="bg-[#FFF8EB]"
          />

          <ChocolateFountainSection />

          <CelebrationCountdown />

          <ChocolateDripDivider
            topColor="#F2D7AE"
            dripColor="#C58A4A"
            highlightColor="#FFF1D6"
            className="bg-[#FFF8EB]"
          />

          <BirthdayCakeSection />

          <ChocolateDripDivider
            topColor="#F2D7AE"
            dripColor="#C58A4A"
            highlightColor="#FFF1D6"
            className="bg-[#FFF8EB]"
          />

          <TimelineSection />

          <ChocolateDripDivider
            topColor="#F2D7AE"
            dripColor="#C58A4A"
            highlightColor="#FFF1D6"
            className="bg-[#FFF8EB]"
          />

          <SweetMemoriesSection />

          <ChocolateDripDivider
            topColor="#F2D7AE"
            dripColor="#C58A4A"
            highlightColor="#FFF1D6"
            className="bg-[#FFF8EB]"
          />

          <ChocolateTreatsSection />

          <ChocolateDripDivider
            topColor="#F2D7AE"
            dripColor="#C58A4A"
            highlightColor="#FFF1D6"
            className="bg-[#FFF8EB]"
          />

          <RsvpSection />

          <ChocolateDripDivider
            topColor="#F2D7AE"
            dripColor="#C58A4A"
            highlightColor="#FFF1D6"
            className="bg-[#FFF8EB]"
          />

          <SurpriseSection />

          <ChocolateDripDivider
            topColor="#F2D7AE"
            dripColor="#C58A4A"
            highlightColor="#FFF1D6"
            className="bg-[#FFF8EB]"
          />

          <GamesSection />

          <ChocolateDripDivider
            topColor="#F2D7AE"
            dripColor="#C58A4A"
            highlightColor="#FFF1D6"
            className="bg-[#FFF8EB]"
          />

          <FortuneJarSection />

          <ChocolateDripDivider
            topColor="#F2D7AE"
            dripColor="#C58A4A"
            highlightColor="#FFF1D6"
            className="bg-[#FFF8EB]"
          />

          <WishWallSection />

          <ChocolateDripDivider
            topColor="#F2D7AE"
            dripColor="#C58A4A"
            highlightColor="#FFF1D6"
            className="bg-[#FFF8EB]"
          />

          <ContactSection />

          {/* Final Melted Chocolate drip leading into the Dark Chocolate Footer */}
          <ChocolateDripDivider
            topColor="#2B160F"
            dripColor="#40251B"
            highlightColor="#E7B75B"
            flip
            className="bg-[#F2D7AE]"
          />
        </main>

        <FloatingChocolates />
        <BirthdayBalloons />
        <Footer />
      </div>
    </CelebrationProvider>
  );
}
