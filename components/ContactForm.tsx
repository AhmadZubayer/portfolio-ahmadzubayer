"use client";

import { useState } from "react";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import AnimatedButton from "@/components/AnimatedButton";
import SleekCard from "@/components/SleekCard";
import { sendContactMessage, type ContactResult } from "@/actions/sendContactMessage";
import contact from "@/library/contact.json";

export default function ContactForm() {
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<ContactResult | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;

    setSending(true);
    setResult(null);
    const response = await sendContactMessage(new FormData(form));
    setSending(false);
    setResult(response);

    if (response.success) {
      form.reset();
    }
  }

  return (
    <SleekCard className="contact-card">
      <Typography variant="h6" component="h3" className="sleek-card-title">
        {contact.form.title}
      </Typography>

      <Stack component="form" onSubmit={handleSubmit} spacing={2} sx={{ mt: 2 }}>
        <TextField name="name" label={contact.form.nameLabel} required fullWidth size="small" className="contact-field" />
        <TextField
          name="details"
          label={contact.form.contactLabel}
          helperText={contact.form.contactHelper}
          required
          fullWidth
          size="small"
          className="contact-field"
        />
        <TextField name="subject" label={contact.form.subjectLabel} required fullWidth size="small" className="contact-field" />
        <TextField
          name="message"
          label={contact.form.messageLabel}
          required
          fullWidth
          multiline
          minRows={4}
          className="contact-field"
        />

        {result && (
          <Alert severity={result.success ? "success" : "error"} className="contact-alert">
            {result.message}
          </Alert>
        )}

        <Box>
          <AnimatedButton type="submit" disabled={sending}>
            {sending ? contact.form.sendingLabel : contact.form.sendLabel}
          </AnimatedButton>
        </Box>
      </Stack>
    </SleekCard>
  );
}
