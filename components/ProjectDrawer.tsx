"use client";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import AnimatedButton from "@/components/AnimatedButton";
import ExpandableText from "@/components/ExpandableText";
import ZoomableSlider from "@/components/ZoomableSlider";
import SideDrawer from "@/components/SideDrawer";
import projects from "@/library/projects.json";

export type Project = (typeof projects.items)[number];

type ProjectDrawerProps = {
  project: Project | null;
  open: boolean;
  onClose: () => void;
};

export default function ProjectDrawer({ project, open, onClose }: ProjectDrawerProps) {
  return (
    <SideDrawer open={open} onClose={onClose} closeLabel={projects.closeLabel}>
      {project && (
        <>
          {project.screenshots.length > 0 ? (
            <ZoomableSlider images={project.screenshots} />
          ) : (
            <Box className="image-slider-frame" />
          )}

          <Stack direction="row" spacing={3} sx={{ alignItems: "center", mt: 2 }}>
            {project.liveUrl && (
              <AnimatedButton href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                {projects.liveLabel}
              </AnimatedButton>
            )}
            <Button className="btn-4" href={project.sourceUrl} target="_blank" rel="noopener noreferrer">
              {projects.sourceLabel}
            </Button>
          </Stack>

          <Typography variant="h5" component="h3" className="text-heading font-main" sx={{ fontWeight: 600, mt: 2 }}>
            {project.name}
          </Typography>
          <Typography variant="body1" className="text-body" sx={{ mt: 1 }}>
            {project.description}
          </Typography>

          <Typography variant="overline" component="h4" className="text-label" sx={{ display: "block", mt: 2 }}>
            {projects.overviewTitle}
          </Typography>
          <ExpandableText paragraphs={[project.overview]} className="text-body" />

          <Typography variant="overline" component="h4" className="text-label" sx={{ display: "block", mt: 2 }}>
            {projects.featuresTitle}
          </Typography>
          <Box component="ul" className="text-body" sx={{ mt: 0, mb: 0, pl: 2.5 }}>
            {project.features.map((feature) => (
              <Typography component="li" variant="body2" key={feature} sx={{ mb: 0.75 }}>
                {feature}
              </Typography>
            ))}
          </Box>

          <Typography variant="overline" component="h4" className="text-label" sx={{ display: "block", mt: 2 }}>
            {projects.techTitle}
          </Typography>
          <Stack direction="row" sx={{ flexWrap: "wrap", gap: 0.75 }}>
            {project.techStack.map((tech) => (
              <Chip key={tech} label={tech} size="small" className="chip glossy" />
            ))}
          </Stack>

          {project.links.length > 0 && (
            <>
              <Typography variant="overline" component="h4" className="text-label" sx={{ display: "block", mt: 2 }}>
                {projects.linksTitle}
              </Typography>
              <Stack spacing={0.5} sx={{ alignItems: "flex-start" }}>
                {project.links.map((link) => (
                  <Button key={link.url} className="btn-4" href={link.url} target="_blank" rel="noopener noreferrer">
                    {link.label}
                  </Button>
                ))}
              </Stack>
            </>
          )}
        </>
      )}
    </SideDrawer>
  );
}
