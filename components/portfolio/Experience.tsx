"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { Section } from "./Section";
import { EXPERIENCE } from "../../app/data/portfolio";

export const Experience = () => (
  <Section id="experience" eyebrow="Experience" title="Where I've built.">
    <div className="space-y-5">
      {EXPERIENCE.map((x, i) => (
        <motion.div
          key={x.role + x.company}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{}}
          transition={{ duration: 0.5, delay: i * 0.08 }}
          className="glass rounded-2xl p-5 md:p-8 grid md:grid-cols-[auto_1fr_auto] gap-5 md:gap-8 items-start hover:border-primary/40 transition-colors"
        >
          <div className="w-11 h-11 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow">
            <Briefcase className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <h3 className="text-lg md:text-xl font-semibold">{x.role}</h3>
            <p className="text-sm md:text-base text-primary">{x.company}</p>
            <ul className="mt-3 space-y-1.5 text-sm md:text-base text-muted-foreground">
              {x.points.map((pt) => (
                <li key={pt} className="flex gap-2">
                  <span className="text-primary mt-2 h-1 w-1 rounded-full bg-primary shrink-0" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
          <p className="text-sm text-muted-foreground md:text-right whitespace-nowrap">{x.period}</p>
        </motion.div>
      ))}
    </div>
  </Section>
);
