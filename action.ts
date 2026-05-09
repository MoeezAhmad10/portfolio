'use server';

import { Resend } from 'resend';
import { z } from 'zod';

const resend = new Resend(process.env.RESEND_API_KEY);

const schema = z.object({
  name: z.string().trim().min(1, "Name required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  message: z.string().trim().min(5, "Message too short").max(1000),
});

export async function sendContactEmail(formData: FormData) {
  if (!process.env.RESEND_API_KEY) {
    return { success: false, error: "RESEND_API_KEY is missing." };
  }
  if (!process.env.RESEND_FROM_EMAIL) {
    return { success: false, error: "RESEND_FROM_EMAIL is missing." };
  }
  if (!process.env.YOUR_EMAIL) {
    return { success: false, error: "YOUR_EMAIL is missing." };
  }

  const validated = schema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    message: formData.get('message'),
  });

  if (!validated.success) {
    return { success: false, error: validated.error.issues[0].message };
  }

  const { name, email, message } = validated.data;

  try {
    const { error } = await resend.emails.send({
      from: `Contact Form <${process.env.RESEND_FROM_EMAIL}>`,
      to: [process.env.YOUR_EMAIL],
      replyTo: email,
      subject: `New message from ${name}`,
      html: `
        <h2>New Contact Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong></p>
        <p style="white-space: pre-wrap;">${message}</p>
        <hr />
        <p><small>Sent from your portfolio website</small></p>
      `,
    });

    if (error) throw error;

    return { success: true };
  } catch (err) {
    console.error("Resend error:", err);
    return { success: false, error: "Failed to send email. Please try again." };
  }
}