"use server";

import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

interface SendEmailParams {
  username: string;
  email: string;
  subject: string;
  message: string;
}

export async function sendEmail({
  username,
  email,
  subject,
  message,
}: SendEmailParams) {
  const { error } = await resend.emails.send({
    from: `${username} <${email}>`,
    to: ["alevindrajaya@gmail.com"],
    subject: subject,
    text: message,
  });
  if (error) {
    console.error(`error occurred during send email: ${JSON.stringify(error)}`);
    return false;
  }

  return true;
}
