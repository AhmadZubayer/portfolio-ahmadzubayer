import Chip from "@mui/material/Chip";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Section from "@/components/Section";
import skills from "@/library/skills.json";

export default function SkillsSection() {
  return (
    <Section id={skills.id} title={skills.title}>
      <Grid container spacing={2}>
        {skills.groups.map((group) => (
          <Grid key={group.id} size={{ xs: 12, sm: 6, md: 4 }}>
            <Typography variant="subtitle1" className="text-heading" sx={{ fontWeight: 600 }}>
              {group.name}
            </Typography>
            <Stack direction="row" sx={{ flexWrap: "wrap", gap: 0.75, mt: 1.5 }}>
              {group.skills.map((skill) => (
                <Chip key={skill} label={skill} size="small" className="chip glossy" />
              ))}
            </Stack>
          </Grid>
        ))}
      </Grid>
    </Section>
  );
}
