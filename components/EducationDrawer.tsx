"use client";

import Image from "next/image";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import ActivityDetails from "@/components/ActivityDetails";
import SideDrawer from "@/components/SideDrawer";
import { type Activity } from "@/lib/getActivities";
import education from "@/library/education.json";
import uniAiub from "@/library/uni-aiub.json";

export type EducationDetails = typeof uniAiub;

type EducationDrawerProps = {
  details: EducationDetails | null;
  activities: Activity[];
  open: boolean;
  onClose: () => void;
};

export default function EducationDrawer({ details, activities, open, onClose }: EducationDrawerProps) {
  const clubs = details ? activities.filter((item) => item.uni === details.uni) : [];

  return (
    <SideDrawer open={open} onClose={onClose} closeLabel={education.closeLabel}>
      {details && (
        <>
          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            <Image src={details.logo} alt={`${details.institution} logo`} width={96} height={96} className="entry-logo" />
            <Box>
              <Typography variant="h5" component="h3" className="text-heading font-main" sx={{ fontWeight: 600 }}>
                {details.degree}
              </Typography>
              <Typography variant="body1" className="text-body" sx={{ mt: 0.5 }}>
                {details.institution}
              </Typography>
              <Typography variant="body2" className="text-muted" sx={{ mt: 0.25 }}>
                {details.date}
              </Typography>
            </Box>
          </Stack>

          <Stack direction="row" sx={{ flexWrap: "wrap", gap: 0.75, mt: 2 }}>
            {details.highlights.map((highlight) => (
              <Chip key={highlight} label={highlight} size="small" className="chip glossy" />
            ))}
          </Stack>

          {details.groups.map((group) => (
            <Box key={group.title}>
              <Typography variant="overline" component="h4" className="text-label" sx={{ display: "block", mt: 2 }}>
                {group.title}
              </Typography>
              <Box component="ul" className="text-body" sx={{ mt: 0, mb: 0, pl: 2.5 }}>
                {group.items.map((item) => (
                  <Typography component="li" variant="body2" key={item} sx={{ mb: 0.75 }}>
                    {item}
                  </Typography>
                ))}
              </Box>
            </Box>
          ))}

          {clubs.length > 0 && (
            <>
              <Typography variant="overline" component="h4" className="text-label" sx={{ display: "block", mt: 2, mb: 1 }}>
                {education.clubsTitle}
              </Typography>
              <Stack spacing={2} divider={<Divider className="divider" />}>
                {clubs.map((club) => (
                  <ActivityDetails key={club.id} activity={club} />
                ))}
              </Stack>
            </>
          )}
        </>
      )}
    </SideDrawer>
  );
}
