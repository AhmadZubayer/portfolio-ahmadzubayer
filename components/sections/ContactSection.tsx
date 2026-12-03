import Box from "@mui/material/Box";
import Section from "@/components/Section";
import ContactForm from "@/components/ContactForm";
import contact from "@/library/contact.json";

export default function ContactSection() {
  return (
    <Section id={contact.id} title={contact.title}>
      <Box className="contact-form-box">
        <ContactForm />
      </Box>
    </Section>
  );
}
