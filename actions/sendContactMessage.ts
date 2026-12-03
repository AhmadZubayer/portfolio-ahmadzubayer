"use server";

import nodemailer from "nodemailer";
import contact from "@/library/contact.json";

export type ContactResult = {
  success: boolean;
  message: string;
};

const MAX_LENGTH = 5000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function readField(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim().slice(0, MAX_LENGTH) : "";
}

function singleLine(text: string) {
  return text.replace(/[\r\n]+/g, " ");
}

export async function sendContactMessage(formData: FormData): Promise<ContactResult> {
  const name = singleLine(readField(formData, "name"));
  const details = singleLine(readField(formData, "details"));
  const subject = singleLine(readField(formData, "subject"));
  const message = readField(formData, "message");

  if (!name || !details || !subject || !message) {
    return { success: false, message: contact.form.missingMessage };
  }

  const transporter = nodemailer.createTransport({
    host: process.env.MAIL_HOST,
    port: Number(process.env.MAIL_PORT),
    secure: Number(process.env.MAIL_PORT) === 465,
    auth: {
      user: process.env.MAIL_USER,
      pass: process.env.MAIL_PASS,
    },
  });

  const text = [
    `Name: ${name}`,
    `Contact details: ${details}`,
    `Subject: ${subject}`,
    "",
    message,
  ].join("\n");

  try {
    await transporter.sendMail({
      from: { name: contact.form.mailSenderName, address: process.env.MAIL_USER || "" },
      to: contact.email,
      replyTo: EMAIL_PATTERN.test(details) ? details : undefined,
      subject: `${contact.form.mailSubjectPrefix} ${subject}`,
      text,
    });
    return { success: true, message: contact.form.successMessage };
  } catch (error) {
    console.error("Contact form email failed", error);
    return { success: false, message: contact.form.errorMessage };
  }
}
