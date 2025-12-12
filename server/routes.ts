import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import * as nodemailer from "nodemailer";
import * as z from "zod";

const contactFormSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
});

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Contact Form Endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      // Validate request
      const validationResult = contactFormSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({ 
          error: "Invalid form data",
          details: validationResult.error.flatten()
        });
      }

      const { name, email, message } = validationResult.data;

      // Check environment variables
      const smtpHost = process.env.SMTP_HOST;
      const smtpPort = process.env.SMTP_PORT;
      const smtpUser = process.env.SMTP_USER;
      const smtpPassword = process.env.SMTP_PASSWORD;
      const contactEmail = process.env.CONTACT_EMAIL || "akashthewarrior2176@gmail.com";

      if (!smtpHost || !smtpPort || !smtpUser || !smtpPassword) {
        console.error("Email credentials not configured");
        return res.status(500).json({ 
          error: "Email service not configured" 
        });
      }

      // Create transporter
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: parseInt(smtpPort),
        secure: smtpPort === "465", // true for 465, false for other ports
        auth: {
          user: smtpUser,
          pass: smtpPassword,
        },
      });

      // Send email to business
      await transporter.sendMail({
        from: smtpUser,
        to: contactEmail,
        subject: `New Contact Form Submission from ${name}`,
        html: `
          <h2>New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Message:</strong></p>
          <p>${message.replace(/\n/g, "<br>")}</p>
        `,
      });

      // Send confirmation email to user
      await transporter.sendMail({
        from: smtpUser,
        to: email,
        subject: "We received your message - EzuraArc",
        html: `
          <h2>Thank you, ${name}!</h2>
          <p>We've received your message and will get back to you as soon as possible.</p>
          <p>In the meantime, feel free to reach out directly at:</p>
          <p>Email: ${contactEmail}</p>
          <p>Phone: +91 7305594291</p>
          <br>
          <p>Best regards,<br>The EzuraArc Team</p>
        `,
      });

      res.json({ 
        success: true,
        message: "Email sent successfully"
      });
    } catch (error: any) {
      console.error("Contact form error:", error);
      res.status(500).json({ 
        error: "Failed to send message"
      });
    }
  });

  return httpServer;
}
