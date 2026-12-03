import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";

type SectionProps = {
  id: string;
  title: string;
  className?: string;
  children: React.ReactNode;
};

export default function Section({ id, title, className = "", children }: SectionProps) {
  return (
    <Container component="section" id={id} maxWidth={false} className={`content-width section ${className}`}>
      <Typography variant="h5" component="h2" className="section-title" sx={{ mb: 2 }}>
        {title}
      </Typography>
      {children}
    </Container>
  );
}
