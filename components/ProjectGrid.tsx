"use client";

import { useState } from "react";
import Image from "next/image";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import ProjectDrawer, { type Project } from "@/components/ProjectDrawer";
import SleekCard from "@/components/SleekCard";
import projects from "@/library/projects.json";

export default function ProjectGrid() {
  const [selected, setSelected] = useState<Project | null>(null);
  const [open, setOpen] = useState(false);

  function openProject(project: Project) {
    setSelected(project);
    setOpen(true);
  }

  return (
    <>
      <Grid container spacing={2}>
        {projects.items.map((project) => (
          <Grid key={project.id} size={{ xs: 12, sm: 6, md: 4 }}>
            <SleekCard className="project-card" onClick={() => openProject(project)}>
              <Box className="sleek-card-image">
                {project.screenshots.length > 0 && (
                  <Image
                    src={project.screenshots[0].src}
                    alt={project.screenshots[0].alt}
                    width={project.screenshots[0].width}
                    height={project.screenshots[0].height}
                    sizes="(max-width: 600px) 100vw, 360px"
                  />
                )}
              </Box>
              <Typography variant="subtitle1" component="h3" className="sleek-card-title font-main" sx={{ mt: 2 }}>
                {project.name}
              </Typography>
              <Typography variant="body2" className="text-muted sleek-card-description" sx={{ mt: 0.5 }}>
                {project.description}
              </Typography>
              <Stack direction="row" sx={{ flexWrap: "wrap", gap: 0.75, mt: 1.5 }}>
                {project.tags.map((tag) => (
                  <Chip key={tag} label={tag} size="small" className="chip glossy" />
                ))}
              </Stack>
              <Box sx={{ mt: "auto", pt: 1.5 }}>
                <Button className="btn-4">{projects.viewMoreLabel}</Button>
              </Box>
            </SleekCard>
          </Grid>
        ))}
      </Grid>

      <ProjectDrawer project={selected} open={open} onClose={() => setOpen(false)} />
    </>
  );
}
