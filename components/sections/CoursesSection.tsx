import Section from "@/components/Section";
import EntryList from "@/components/EntryList";
import Entry from "@/components/Entry";
import courses from "@/library/courses.json";

export default function CoursesSection() {
  return (
    <Section id={courses.id} title={courses.title}>
      <EntryList>
        {courses.items.map((course) => (
          <Entry
            key={course.name + course.provider}
            title={course.name}
            subtitle={course.provider}
            date={course.year}
            url={course.url}
            linkLabel="View certificate ↗"
          />
        ))}
      </EntryList>
    </Section>
  );
}
