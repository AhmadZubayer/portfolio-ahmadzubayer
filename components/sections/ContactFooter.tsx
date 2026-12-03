import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import SocialLinks from "@/components/SocialLinks";
import contact from "@/library/contact.json";

export default function ContactFooter() {
  return (
    <Box component="footer" className="footer glossy">
      <Container maxWidth={false} className="content-width" sx={{ py: 4 }}>
        <Stack spacing={0.5} sx={{ alignItems: "center", textAlign: "center" }}>
          {process.env.MAIL && (
            <Typography variant="body2" className="text-body">
              {process.env.MAIL}
            </Typography>
          )}
          <Typography variant="body2" className="text-muted">
            {contact.location}
          </Typography>
          <Box sx={{ pt: 1 }}>
            <SocialLinks email={process.env.MAIL} />
          </Box>
          <Typography variant="caption" className="text-muted" sx={{ pt: 1 }}>
            {contact.privacyNote}
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}
