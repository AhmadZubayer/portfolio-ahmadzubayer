"use client";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import useMediaQuery from "@mui/material/useMediaQuery";
import { type Theme } from "@mui/material/styles";
import CloseIcon from "@mui/icons-material/Close";
import AnimatedButton from "@/components/AnimatedButton";
import ProjectScreenshots from "@/components/ProjectScreenshots";
import projects from "@/library/projects.json";

export type Project = (typeof projects.items)[number];

type ProjectDrawerProps = {
  project: Project | null;
  open: boolean;
  onClose: () => void;
};

export default function ProjectDrawer({ project, open, onClose }: ProjectDrawerProps) {
  const isMobile = useMediaQuery((theme: Theme) => theme.breakpoints.down("md"));

  return (
    <Drawer anchor={isMobile ? "bottom" : "right"} open={open} onClose={onClose} slotProps={{ paper: { className: "project-drawer" } }}>
      {project && (
        <>
          <Box className="project-drawer-header">
            <IconButton aria-label={projects.closeLabel} onClick={onClose} className="project-drawer-close">
              <CloseIcon />
            </IconButton>
          </Box>

          <Box className="project-drawer-content">
            {project.screenshots.length > 0 ? (
              <ProjectScreenshots screenshots={project.screenshots} />
            ) : (
              <Box className="project-slider-image" />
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

            <Typography variant="h5" component="h3" className="text-heading" sx={{ fontWeight: 600, mt: 3 }}>
              {project.name}
            </Typography>
            <Typography variant="body1" className="text-body" sx={{ mt: 1 }}>
              {project.description}
            </Typography>

            <Typography variant="overline" component="h4" className="text-label" sx={{ display: "block", mt: 3 }}>
              {projects.overviewTitle}
            </Typography>
            <Typography variant="body2" className="text-body">
              {project.overview}
            </Typography>

            <Typography variant="overline" component="h4" className="text-label" sx={{ display: "block", mt: 3 }}>
              {projects.featuresTitle}
            </Typography>
            <Box component="ul" className="text-body" sx={{ mt: 0, mb: 0, pl: 2.5 }}>
              {project.features.map((feature) => (
                <Typography component="li" variant="body2" key={feature} sx={{ mb: 0.75 }}>
                  {feature}
                </Typography>
              ))}
            </Box>

            <Typography variant="overline" component="h4" className="text-label" sx={{ display: "block", mt: 3 }}>
              {projects.techTitle}
            </Typography>
            <Stack direction="row" sx={{ flexWrap: "wrap", gap: 0.75 }}>
              {project.techStack.map((tech) => (
                <Chip key={tech} label={tech} size="small" className="chip" />
              ))}
            </Stack>

            {project.links.length > 0 && (
              <>
                <Typography variant="overline" component="h4" className="text-label" sx={{ display: "block", mt: 3 }}>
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
          </Box>
        </>
      )}
    </Drawer>
  );
}
