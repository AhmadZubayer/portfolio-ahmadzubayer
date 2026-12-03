import Section from "@/components/Section";
import EntryList from "@/components/EntryList";
import Entry from "@/components/Entry";
import { getImages } from "@/lib/getImages";
import research from "@/library/research.json";

export default function ResearchSection() {
  return (
    <Section id={research.id} title={research.title}>
      <EntryList>
        {research.items.map((paper) => (
          <Entry
            key={paper.id}
            title={paper.title}
            subtitle={paper.authors}
            date={paper.year}
            description={paper["conf-name"]}
            location={paper["venue-location"]}
            tag={paper.status}
            images={getImages(`${research.imageFolder}/${paper.id}`, paper.title)}
            url={paper.url}
            linkLabel="Read paper ↗"
          />
        ))}
      </EntryList>
    </Section>
  );
}
