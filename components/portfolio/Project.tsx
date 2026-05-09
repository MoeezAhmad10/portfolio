"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { Section } from "./Section";
import { PROJECTS } from "../../app/data/portfolio";

export const Projects = () => (
  <Section
    id="projects"
    eyebrow="Projects"
    title="Things I've built."
    description="A selection of recent work — from production systems to weekend experiments."
  >
    <div className="grid md:grid-cols-2 gap-6">
      {PROJECTS.map((p, i) => (
        <motion.article
          key={p.title}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{}}
          transition={{ duration: 0.5, delay: i * 0.08 }}
          whileHover={{ y: -6 }}
          className="group relative glass rounded-2xl p-7 overflow-hidden hover:border-primary/50 hover:shadow-glow transition-all"
        >
          <div className="absolute -top-20 -right-20 w-48 h-48 bg-primary/20 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="relative">
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-xl md:text-2xl font-semibold">{p.title}</h3>
              <div className="flex gap-1">
                <a
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Code"
                  className="inline-flex items-center gap-2 rounded-lg border border-border/60 px-3 py-2 text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                >
                  Code
                </a>
                <a
                  href={p.demo}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Live demo"
                  className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>
            <p className="mt-3 text-sm md:text-base text-muted-foreground">{p.description}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <li key={s} className="text-xs px-2.5 py-1 rounded-md bg-primary/10 text-primary border border-primary/20">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </motion.article>
      ))}
    </div>
  </Section>
);
