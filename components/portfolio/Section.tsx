"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

export const Section = ({
  id,
  eyebrow,
  title,
  description,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  children: ReactNode;
}) => (
  <section id={id} className="py-8 md:py-10 scroll-mt-20">
    <div className="container">
      <div className="section-panel relative overflow-hidden px-5 py-8 md:px-10 md:py-14">
        <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/50 to-transparent" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-10 md:mb-14"
        >
          <p className="text-[11px] md:text-sm font-medium text-primary uppercase tracking-widest mb-3 md:mb-4">{eyebrow}</p>
          <h2 className="text-2xl md:text-5xl font-bold leading-tight">{title}</h2>
          {description && <p className="mt-3 md:mt-5 text-sm md:text-lg text-muted-foreground">{description}</p>}
        </motion.div>
        {children}
      </div>
    </div>
  </section>
);
