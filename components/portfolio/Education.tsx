"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { Section } from "./Section";
import { EDUCATION } from "../../app/data/portfolio";

export const Education = () => (
  <Section id="education" eyebrow="Education" title="Where I learned to think in systems.">
    <div className="relative">
      <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />
      <div className="space-y-10">
        {EDUCATION.map((e, i) => (
          <motion.div
            key={e.school}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{}}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className={`relative md:grid md:grid-cols-2 md:gap-12 ${i % 2 ? "md:[&>div:first-child]:order-2" : ""}`}
          >
            <div className={`pl-12 md:pl-0 ${i % 2 ? "md:text-left md:pl-12" : "md:text-right md:pr-12"}`}>
              <div className="absolute left-0 md:left-1/2 top-1.5 -translate-x-1/2 w-9 h-9 rounded-full bg-gradient-primary flex items-center justify-center shadow-glow">
                <GraduationCap className="h-4 w-4 text-primary-foreground" />
              </div>
              <p className="text-xs md:text-sm text-primary font-medium">{e.period}</p>
              <h3 className="text-lg md:text-xl font-semibold mt-1">{e.degree}</h3>
              <p className="text-sm md:text-base text-muted-foreground">{e.school}</p>
            </div>
            <div className={`pl-12 md:pl-0 mt-3 md:mt-0 ${i % 2 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
              <p className="text-sm md:text-base text-muted-foreground">{e.detail}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </Section>
);
