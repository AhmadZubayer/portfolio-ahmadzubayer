import MeshBackground from "@/components/MeshBackground";
import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";
import HeroSection from "@/components/sections/HeroSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import SkillsSection from "@/components/sections/SkillsSection";
import EducationSection from "@/components/sections/EducationSection";
import ResearchSection from "@/components/sections/ResearchSection";
import CoCurricularSection from "@/components/sections/CoCurricularSection";
import AchievementsSection from "@/components/sections/AchievementsSection";
import CoursesSection from "@/components/sections/CoursesSection";
import ContactSection from "@/components/sections/ContactSection";
import ContactFooter from "@/components/sections/ContactFooter";

export default function Home() {
  return (
    <>
      <MeshBackground />
      <ScrollProgress />
      <Navbar />
      <main>
        <HeroSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <EducationSection />
        <ResearchSection />
        <CoCurricularSection />
        <AchievementsSection />
        <CoursesSection />
        <ContactSection />
      </main>
      <ContactFooter />
    </>
  );
}
