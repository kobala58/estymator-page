import { GradientBackground } from "@/components/GradientBackground"
import { HeroSection } from "@/components/sections/HeroSection"
import { AboutSection } from "@/components/sections/AboutSection"
import { ContactSection } from "@/components/sections/ContactSection"

export const LandingPage = () => {
  return (
    <div className="relative">
      <GradientBackground />
      <HeroSection />
      <AboutSection />
      <ContactSection />
    </div>
  )
}
