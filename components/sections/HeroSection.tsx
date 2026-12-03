import Image from "next/image";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import PersonIcon from "@mui/icons-material/Person";
import SocialLinks from "@/components/SocialLinks";
import AnimatedButton from "@/components/AnimatedButton";
import hero from "@/library/hero.json";

export default function HeroSection() {
  return (
    <Container component="section" id={hero.id} maxWidth={false} className="content-width section hero">
      <Grid container spacing={4} sx={{ alignItems: "center" }}>
        <Grid size={{ xs: 12, sm: 8 }}>
          <Typography variant="overline" className="text-label">
            {hero.greeting}
          </Typography>
          <Typography variant="h3" component="h1" className="text-heading" sx={{ fontWeight: 600 }}>
            {hero.name}
          </Typography>
          <Typography variant="h6" component="p" className="text-body font-main" sx={{ fontWeight: 400, mt: 1 }}>
            {hero.subtitle}
          </Typography>
          <Typography variant="body1" className="text-muted" sx={{ mt: 2, maxWidth: 520 }}>
            {hero.description}
          </Typography>

          <Stack direction="row" spacing={1.5} sx={{ mt: 3, alignItems: "center" }}>
            {hero.buttons.map((button) => {
              const ButtonType = button.style === "btn-5" ? AnimatedButton : Button;

              return (
                <ButtonType
                  key={button.label}
                  className={button.style}
                  href={button.url}
                  target={button.newTab ? "_blank" : undefined}
                  rel={button.newTab ? "noopener noreferrer" : undefined}
                >
                  {button.label}
                </ButtonType>
              );
            })}
          </Stack>

          <Box sx={{ mt: 2, ml: -1 }}>
            <SocialLinks email={process.env.MAIL} />
          </Box>
        </Grid>

        <Grid size={{ xs: 12, sm: 4 }} sx={{ display: "flex", justifyContent: { xs: "flex-start", sm: "flex-end" } }}>
          {hero.photo.src ? (
            <Image
              src={hero.photo.src}
              alt={hero.photo.alt}
              width={hero.photo.width}
              height={hero.photo.height}
              sizes="(max-width: 600px) 100vw, 280px"
              preload
              className="hero-photo"
            />
          ) : (
            <Avatar variant="rounded" className="avatar" sx={{ width: 180, height: 210 }}>
              <PersonIcon sx={{ fontSize: 96 }} />
            </Avatar>
          )}
        </Grid>
      </Grid>
    </Container>
  );
}
