"use client";

import { motion } from "framer-motion";
import { SITE } from "../../app/data/portfolio";
import { GitHubIcon, LinkedInIcon, XIcon } from "./SocialIcons";

export const Footer = () => (
  <footer className="border-t border-border/60 py-10 mt-10">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ margin: "-50px" }}
      transition={{ duration: 0.6 }}
      className="container flex flex-col sm:flex-row items-center justify-between gap-4"
    >
      <p className="text-sm text-muted-foreground">
        © {new Date().getFullYear()} {SITE.name}. Crafted with care.
      </p>
      <div className="flex items-center gap-2">
        {[
          { href: SITE.socials.github, label: "GitHub", Icon: GitHubIcon },
          { href: SITE.socials.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
          { href: SITE.socials.twitter, label: "X", Icon: XIcon },
        ].map(({ href, label, Icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={label}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border/60 text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
          >
            <Icon className="h-4 w-4" />
          </a>
        ))}
      </div>
    </motion.div>
  </footer>
);
