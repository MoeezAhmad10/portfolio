"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { z } from "zod";
import { Send } from "lucide-react";
import { Section } from "./Section";
import { SITE } from "../../app/data/portfolio";
import { toast } from "sonner";
import { GitHubIcon, LinkedInIcon, XIcon } from "./SocialIcons";

import { sendContactEmail } from "../../action";

const schema = z.object({
  name: z.string().trim().min(1, "Name required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  message: z.string().trim().min(5, "Message too short").max(1000),
});

export const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const r = schema.safeParse(form);
    if (!r.success) {
      toast.error(r.error.issues[0].message);
      return;
    }

    setSending(true);

    try {
      const formData = new FormData();
      formData.append("name", form.name);
      formData.append("email", form.email);
      formData.append("message", form.message);

      const result = await sendContactEmail(formData);

      if (result.success) {
        toast.success("Message sent — I'll be in touch.");
        setForm({ name: "", email: "", message: "" });
      } else {
        toast.error(result.error || "Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error(error);
      toast.error("Unable to send right now. Please try again later.");
    } finally {
      setSending(false);
    }
  };

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's build something."
      description="Have a project, role, or idea to chat about? I usually reply within a day."
    >
      <div className="grid md:grid-cols-5 gap-6 md:gap-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{}}
          transition={{ duration: 0.5 }}
          className="md:col-span-2 glass rounded-2xl p-4 md:p-7 flex flex-col gap-4 md:gap-5"
        >
          <div>
            <p className="text-xs md:text-sm text-muted-foreground">Email</p>
            <a href={`mailto:${SITE.email}`} className="text-sm md:text-lg font-medium hover:text-primary transition-colors">
              {SITE.email}
            </a>
          </div>
          <div>
            <p className="text-xs md:text-sm text-muted-foreground mb-3">Elsewhere</p>
            <div className="flex gap-2">
              {[
                { href: SITE.socials.github, label: "GitHub", Icon: GitHubIcon, mailto: false },
                { href: SITE.socials.linkedin, label: "LinkedIn", Icon: LinkedInIcon, mailto: false },
                { href: SITE.socials.twitter, label: "X", Icon: XIcon, mailto: false },
                { href: `mailto:${SITE.email}`, label: "Email", Icon: Send, mailto: true },
              ].map(({ href, label, Icon, mailto }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target={mailto ? undefined : "_blank"}
                  rel={mailto ? undefined : "noreferrer"}
                  className="inline-flex h-10 w-10 md:h-11 md:w-11 items-center justify-center rounded-xl bg-secondary/60 hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
          <div className="hidden md:block mt-auto pt-6 border-t border-border/60 text-sm text-muted-foreground"></div>
        </motion.div>

        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="md:col-span-3 glass rounded-2xl p-4 md:p-7 space-y-4 md:space-y-5"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Name">
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                maxLength={100}
                className="input text-sm"
                placeholder="Jane Doe"
              />
            </Field>
            <Field label="Email">
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                maxLength={255}
                className="input text-sm"
                placeholder="jane@company.com"
              />
            </Field>
          </div>

          <Field label="Message">
            <textarea
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              maxLength={1000}
              rows={6}
              className="input resize-none text-sm"
              placeholder="Tell me about the project..."
            />
          </Field>

          <button
            type="submit"
            disabled={sending}
            className="inline-flex items-center gap-2 px-4 py-2.5 sm:py-2.5 md:px-6 md:py-3 rounded-xl bg-gradient-primary text-primary-foreground text-xs sm:text-sm md:text-base font-medium hover:shadow-glow transition-shadow disabled:opacity-60"
          >
            {sending ? "Sending..." : "Send message"}
            <Send className="h-3 w-3 sm:h-4 sm:w-4" />
          </button>
        </motion.form>
      </div>

      <style>{`
        .input {
          width: 100%;
          background: var(--input);
          border: 1px solid var(--border);
          border-radius: 0.75rem;
          padding: 0.75rem 1rem;
          font-size: 0.95rem;
          color: var(--foreground);
          transition: border-color .2s, box-shadow .2s;
          outline: none;
        }
        .input::placeholder { color: rgba(148, 163, 184, 0.9); }
        .input:focus { border-color: var(--primary); box-shadow: 0 0 0 3px rgba(124, 156, 255, 0.2); }
        .light .input {
          background: rgba(255, 255, 255, 0.92);
          border-color: rgba(15, 23, 42, 0.24);
          color: #0f172a;
        }
        .light .input::placeholder { color: rgba(15, 23, 42, 0.58); }
        .light .input:focus {
          border-color: #355cff;
          box-shadow: 0 0 0 3px rgba(53, 92, 255, 0.16);
        }
      `}</style>
    </Section>
  );
};

const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <label className="block">
    <span className="block text-sm text-foreground mb-1.5">{label}</span>
    {children}
  </label>
);