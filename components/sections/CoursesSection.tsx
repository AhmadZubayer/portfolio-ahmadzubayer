import Section from "@/components/Section";
import EntryList from "@/components/EntryList";
import Entry from "@/components/Entry";
import { getImages } from "@/lib/getImages";
import courses from "@/library/courses.json";

export default function CoursesSection() {
  return (
    <Section id={courses.id} title={courses.title}>
      <EntryList>
        {courses.items.map((course) => (
          <Entry
            key={course.id}
            title={course.name}
            subtitle={course.provider}
            date={course.year}
            url={course.url}
            images={getImages(`${courses.imageFolder}/${course.id}`, course.name)}
            linkLabel="View certificate ↗"
          />
        ))}
      </EntryList>
    </Section>
  );
}
