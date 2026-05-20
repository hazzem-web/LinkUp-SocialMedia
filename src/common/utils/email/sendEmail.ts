import nodemailer from "nodemailer";
import { env } from "./../../../config/env.service";
import Mail from "nodemailer/lib/mailer/index.js";

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  pool: true,          // Reconnect with the same connection if fail
  maxConnections: 1,   // connection واحد بس عشان Gmail ما يعملش throttling
  auth: {
    user: env.AppEmail,
    pass: env.AppPassword,
  },
});
export const sendEmail = async ({
  to,
  subject,
  html,
}: Mail.Options = {}): Promise<void> => {
  try {
    const info = await transporter.sendMail({
      from: `"LinkUp" <${env.AppEmail}>`,
      to,
      subject,
      html,
    });
    console.log("Message sent:", info.messageId);
  } catch (err) {
    console.error("sendEmail failed:", err);
  }
};