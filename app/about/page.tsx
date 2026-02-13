import { AboutHero } from "@/components/about/about-hero"
import { AdditionalInfo } from "@/components/about/additional-info"
import { MissionVisionPhilosophy } from "@/components/about/mission-vision"
import { TeamSection } from "@/components/about/team-section"
import { FacilitySection } from "@/components/about/facility-section"
import { ProjectsSection } from "@/components/about/projects-section"

export default function AboutPage() {
  return (
    <div className="pt-20">
      <AboutHero />
      <AdditionalInfo />
      <MissionVisionPhilosophy />
      <TeamSection />
      <FacilitySection />
      <ProjectsSection />
    </div>
  )
}
