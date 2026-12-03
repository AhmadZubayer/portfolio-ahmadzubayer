import Section from "@/components/Section";
import ProjectGrid from "@/components/ProjectGrid";
import projects from "@/library/projects.json";

export default function ProjectsSection() {
  return (
    <Section id={projects.id} title={projects.title}>
      <ProjectGrid />
    </Section>
  );
}
