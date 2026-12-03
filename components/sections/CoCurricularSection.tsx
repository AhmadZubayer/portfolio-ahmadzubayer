import Section from "@/components/Section";
import EntryList from "@/components/EntryList";
import Entry from "@/components/Entry";
import { getActivities } from "@/lib/getActivities";
import cocurricular from "@/library/cocurricular.json";

export default function CoCurricularSection() {
  return (
    <Section id={cocurricular.id} title={cocurricular.title}>
      <EntryList>
        {getActivities().map((item) => (
          <Entry
            key={item.id}
            title={item.title}
            subtitle={item.org}
            subtitleUrl={item.link}
            logo={item.logo}
            date={item.timeline}
            description={item.description}
            images={item.gallery}
          />
        ))}
      </EntryList>
    </Section>
  );
}
