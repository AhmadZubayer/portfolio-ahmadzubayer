import Section from "@/components/Section";
import EntryList from "@/components/EntryList";
import Entry from "@/components/Entry";
import achievements from "@/library/achievements.json";

export default function AchievementsSection() {
  return (
    <Section id={achievements.id} title={achievements.title}>
      <EntryList>
        {achievements.items.map((item) => (
          <Entry
            key={item.title + item.event}
            title={item.title}
            subtitle={item.event}
            date={item.year}
            description={item.description}
            url={item.url}
          />
        ))}
      </EntryList>
    </Section>
  );
}
