"use client";

import { useState } from "react";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Snackbar from "@mui/material/Snackbar";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import AnimatedButton from "@/components/AnimatedButton";
import { sendContactMessage, type ContactResult } from "@/actions/sendContactMessage";
import contact from "@/library/contact.json";

const emptyValues = { name: "", details: "", subject: "", message: "" };

export default function ContactForm() {
  const [values, setValues] = useState(emptyValues);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [successOpen, setSuccessOpen] = useState(false);

  function handleChange(event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setValues({ ...values, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;

    setSending(true);
    setError("");
    const response: ContactResult = await sendContactMessage(new FormData(form));
    setSending(false);

    if (response.success) {
      setValues(emptyValues);
      setSuccessOpen(true);
    } else {
      setError(response.message);
    }
  }

  function closeSuccess(_event: React.SyntheticEvent | Event, reason?: string) {
    if (reason !== "clickaway") {
      setSuccessOpen(false);
    }
  }

  return (
    <>
      <Card className="glass-card contact-card">
        <Typography variant="h4" component="h3" className="glass-card-title">
          {contact.form.title}
        </Typography>

        <Stack component="form" onSubmit={handleSubmit} spacing={2} sx={{ mt: 2 }}>
          <TextField name="name" value={values.name} onChange={handleChange} label={contact.form.nameLabel} required fullWidth size="small" className="contact-field" />
          <TextField
            name="details"
            value={values.details}
            onChange={handleChange}
            label={contact.form.contactLabel}
            helperText={contact.form.contactHelper}
            required
            fullWidth
            size="small"
            className="contact-field"
          />
          <TextField name="subject" value={values.subject} onChange={handleChange} label={contact.form.subjectLabel} required fullWidth size="small" className="contact-field" />
          <TextField
            name="message"
            value={values.message}
            onChange={handleChange}
            label={contact.form.messageLabel}
            required
            fullWidth
            multiline
            minRows={4}
            className="contact-field"
          />

          {error && (
            <Alert severity="error" className="contact-alert">
              {error}
            </Alert>
          )}

          <Box sx={{ display: "flex", justifyContent: "center" }}>
            <AnimatedButton type="submit" disabled={sending}>
              {sending ? contact.form.sendingLabel : contact.form.sendLabel}
            </AnimatedButton>
          </Box>
        </Stack>
      </Card>

      <Snackbar
        open={successOpen}
        autoHideDuration={contact.form.successDuration}
        onClose={closeSuccess}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert severity="success" variant="filled" onClose={() => setSuccessOpen(false)} className="contact-snackbar">
          {contact.form.successMessage}
        </Alert>
      </Snackbar>
    </>
  );
}
