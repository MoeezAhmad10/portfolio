"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SITE } from "../../app/data/portfolio";
import { GitHubIcon, LinkedInIcon, XIcon } from "./SocialIcons";

export const Hero = () => {
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="hero" className="relative min-h-dvh flex items-center justify-center pt-20 sm:pt-28 md:pt-32 pb-12 sm:pb-20 md:pb-10 overflow-hidden bg-hero">
      <div className="absolute inset-0 grid-bg opacity-40" aria-hidden />
      <div className="absolute -top-40 -right-40 w-125 h-125 rounded-full bg-primary/20 blur-3xl animate-pulse-glow" aria-hidden />

      <div className="container relative z-10">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-[11px] md:text-xs text-muted-foreground mb-4 sm:mb-6 md:mb-8"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
          Available for new opportunities
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-3xl sm:text-4xl md:text-6xl lg:text-8xl font-bold leading-[1.05] max-w-5xl"
        >
          Hi, I&apos;m <span className="text-gradient">{SITE.name}</span>.<br />
          <span className="text-muted-foreground">{SITE.title}.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-6 md:mt-8 max-w-2xl text-sm md:text-lg text-muted-foreground"
        >
          {SITE.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-6 sm:mt-8 md:mt-10 flex flex-wrap items-center gap-2 sm:gap-3"
        >
          <button
            onClick={() => go("projects")}
            className="group inline-flex items-center gap-2 px-4 py-2 sm:py-2.5 md:px-6 md:py-3 rounded-xl bg-gradient-primary text-primary-foreground text-xs sm:text-sm md:text-base font-medium hover:shadow-glow transition-all"
          >
            View Projects
            <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4 transition-transform group-hover:translate-x-1" />
          </button>
          <button
            onClick={() => go("contact")}
            className="inline-flex items-center gap-2 px-4 py-2 sm:py-2.5 md:px-6 md:py-3 rounded-xl border border-border text-xs sm:text-sm md:text-base hover:bg-secondary transition-colors font-medium"
          >
            Contact Me
          </button>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="flex items-center gap-1 ml-0 md:ml-2"
          >
            {[
              { href: SITE.socials.github, label: "GitHub", Icon: GitHubIcon, mailto: false },
              { href: SITE.socials.linkedin, label: "LinkedIn", Icon: LinkedInIcon, mailto: false },
              { href: `mailto:${SITE.email}`, label: "Email", Icon: XIcon, mailto: true },
            ].map(({ href, label, Icon, mailto }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target={mailto ? undefined : "_blank"}
                rel={mailto ? undefined : "noreferrer"}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border/70 text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
