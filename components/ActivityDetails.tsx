import Image from "next/image";
import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import ExpandableText from "@/components/ExpandableText";
import ZoomableSlider from "@/components/ZoomableSlider";
import { type Activity } from "@/lib/getActivities";

type ActivityDetailsProps = {
  activity: Activity;
};

export default function ActivityDetails({ activity }: ActivityDetailsProps) {
  return (
    <Box>
      {activity.gallery.length > 0 && (
        <Box sx={{ mb: 2 }}>
          <ZoomableSlider images={activity.gallery} />
        </Box>
      )}

      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Image src={activity.logo} alt={`${activity.org} logo`} width={96} height={96} className="entry-logo" />
        <Box>
          <Typography variant="subtitle1" component="h4" className="text-heading font-main" sx={{ fontWeight: 600 }}>
            {activity.title}
          </Typography>
          <Typography variant="body2" className="text-body" sx={{ mt: 0.5 }}>
            <Link href={activity.link} target="_blank" rel="noopener noreferrer" className="text-link">
              {activity.org}
            </Link>
          </Typography>
          <Typography variant="body2" className="text-muted" sx={{ mt: 0.25 }}>
            {activity.timeline}
          </Typography>
        </Box>
      </Stack>

      <Box sx={{ mt: 1.5 }}>
        <ExpandableText paragraphs={activity.description} className="text-body" />
      </Box>
    </Box>
  );
}
