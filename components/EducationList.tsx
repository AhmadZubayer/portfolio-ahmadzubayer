"use client";

import { useState } from "react";
import EntryList from "@/components/EntryList";
import Entry from "@/components/Entry";
import EducationDrawer, { type EducationDetails } from "@/components/EducationDrawer";
import { type Activity } from "@/lib/getActivities";
import education from "@/library/education.json";
import uniAiub from "@/library/uni-aiub.json";

const detailFiles: Record<string, EducationDetails> = {
  "uni-aiub": uniAiub,
};

export default function EducationList({ activities }: { activities: Activity[] }) {
  const [selected, setSelected] = useState<EducationDetails | null>(null);
  const [open, setOpen] = useState(false);

  function openDetails(key: string) {
    setSelected(detailFiles[key]);
    setOpen(true);
  }

  return (
    <>
      <EntryList>
        {education.items.map((item) => {
          const detailsKey = item.button?.details;

          return (
            <Entry
              key={item.id}
              title={item.degree}
              subtitle={item.institution}
              logo={item.logo}
              date={item.date}
              tag={item.result}
              description={item.details}
              button={item.button}
              onButtonClick={detailsKey ? () => openDetails(detailsKey) : undefined}
            />
          );
        })}
      </EntryList>

      <EducationDrawer details={selected} activities={activities} open={open} onClose={() => setOpen(false)} />
    </>
  );
}
