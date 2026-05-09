"use client";

import { motion } from "framer-motion";
import { Section } from "./Section";
import { SKILLS } from "../../app/data/portfolio";

export const Skills = () => (
  <Section id="skills" eyebrow="Skills" title="The tools I reach for.">
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {SKILLS.map((cat, i) => (
        <motion.div
          key={cat.group}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{}}
          transition={{ duration: 0.5, delay: i * 0.08 }}
          className="glass rounded-2xl p-6 hover:border-primary/40 transition-colors"
        >
          <h3 className="text-sm font-semibold text-primary uppercase tracking-wider">{cat.group}</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {cat.items.map((s) => (
              <li
                key={s}
                className="px-3 py-1.5 rounded-lg bg-secondary/60 text-sm text-foreground/90 border border-border/60"
              >
                {s}
              </li>
            ))}
          </ul>
        </motion.div>
      ))}
    </div>
  </Section>
);
