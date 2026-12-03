import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import SocialLinks from "@/components/SocialLinks";
import contact from "@/library/contact.json";

export default function ContactFooter() {
  return (
    <Box component="footer" className="footer">
      <Container maxWidth={false} className="content-width" sx={{ py: 6 }}>
        <Stack spacing={0.5} sx={{ alignItems: "center", textAlign: "center" }}>
          <Typography variant="body2" className="text-body">
            {contact.email}
          </Typography>
          <Typography variant="body2" className="text-muted">
            {contact.location}
          </Typography>
          <Box sx={{ pt: 1 }}>
            <SocialLinks />
          </Box>
        </Stack>

        <Divider className="divider" sx={{ my: 4 }} />

        <Typography variant="body2" className="text-muted" sx={{ textAlign: "center" }}>
          {contact.copyright}
        </Typography>
      </Container>
    </Box>
  );
}
