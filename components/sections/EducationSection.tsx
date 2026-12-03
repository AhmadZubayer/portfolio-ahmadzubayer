import Section from "@/components/Section";
import EducationList from "@/components/EducationList";
import { getActivities } from "@/lib/getActivities";
import education from "@/library/education.json";

export default function EducationSection() {
  return (
    <Section id={education.id} title={education.title}>
      <EducationList activities={getActivities()} />
    </Section>
  );
}
