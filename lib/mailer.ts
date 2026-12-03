import nodemailer from "nodemailer";

export function createMailer() {
  const port = Number(process.env.MAIL_PORT);

  return nodemailer.createTransport({
    host: process.env.MAIL_HOST,
    port,
    secure: port === 465,
    auth: {
      user: process.env.MAIL_USER,
      pass: process.env.MAIL_PASS,
    },
  });
}
