import Section from "@/components/Section";
import EntryList from "@/components/EntryList";
import Entry from "@/components/Entry";
import education from "@/library/education.json";

export default function EducationSection() {
  return (
    <Section id={education.id} title={education.title}>
      <EntryList>
        {education.items.map((item) => (
          <Entry
            key={item.degree + item.institution}
            title={item.degree}
            subtitle={item.institution}
            logo={item.logo}
            date={item.date}
            tag={item.result}
            description={item.details}
            button={item.button}
          />
        ))}
      </EntryList>
    </Section>
  );
}
