import Section from "@/components/Section";
import EntryList from "@/components/EntryList";
import Entry from "@/components/Entry";
import { getImages } from "@/lib/getImages";
import achievements from "@/library/achievements.json";

export default function AchievementsSection() {
  return (
    <Section id={achievements.id} title={achievements.title}>
      <EntryList>
        {achievements.items.map((item) => (
          <Entry
            key={item.id}
            title={item.title}
            subtitle={item.event}
            date={item.year}
            description={item.description}
            url={item.url}
            images={getImages(`${achievements.imageFolder}/${item.id}`, item.title)}
          />
        ))}
      </EntryList>
    </Section>
  );
}
