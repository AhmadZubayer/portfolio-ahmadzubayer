import Section from "@/components/Section";
import EntryList from "@/components/EntryList";
import Entry from "@/components/Entry";
import cocurricular from "@/library/cocurricular.json";

export default function CoCurricularSection() {
  return (
    <Section id={cocurricular.id} title={cocurricular.title}>
      <EntryList>
        {cocurricular.items.map((item) => (
          <Entry
            key={item.role + item.organization}
            title={item.role}
            subtitle={item.organization}
            date={`${item.start} – ${item.end}`}
            description={item.description}
          />
        ))}
      </EntryList>
    </Section>
  );
}
