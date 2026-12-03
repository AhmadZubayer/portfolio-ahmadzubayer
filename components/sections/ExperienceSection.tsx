import Section from "@/components/Section";
import EntryList from "@/components/EntryList";
import Entry from "@/components/Entry";
import experience from "@/library/experience.json";

export default function ExperienceSection() {
  return (
    <Section id={experience.id} title={experience.title} className={experience.className}>
      <EntryList>
        {experience.items.map((job) => (
          <Entry
            key={job.role + job.company}
            title={job.role}
            subtitle={`${job.company} · ${job.location}`}
            date={`${job.start} – ${job.end}`}
            points={job.points}
          />
        ))}
      </EntryList>
    </Section>
  );
}
