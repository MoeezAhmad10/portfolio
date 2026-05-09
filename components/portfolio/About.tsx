"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export const About = () => (
  <section id="about" className="py-8 md:py-10 scroll-mt-20">
    <div className="container">
      <div className="section-panel relative overflow-hidden px-5 py-8 md:px-10 md:py-14">
        <div className="absolute inset-x-0 top-0 h-px " />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-10 md:mb-14"
        >
          <p className="text-[11px] md:text-sm font-medium text-primary uppercase tracking-widest mb-3 md:mb-4">
            About
          </p>
          <h2 className="text-2xl md:text-5xl font-bold leading-tight">
            Engineer, thinker, perpetual learner.
          </h2>
        </motion.div>
        <div className="grid md:grid-cols-5 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{}}
            transition={{ duration: 0.7 }}
            className="md:col-span-2 relative"
          >
            <div className="absolute -inset-4 bg-gradient-primary rounded-3xl blur-2xl opacity-30" />
            <Image
              src="/image.jpg"
              alt="Portrait of Alex Carter"
              width={768}
              height={896}
              priority={false}
              className="relative rounded-3xl shadow-card object-cover w-full aspect-4/5"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="md:col-span-3 space-y-4 md:space-y-5 text-sm md:text-lg text-muted-foreground leading-relaxed"
          >
 <p>
  As an Artificial Intelligence student, I am passionate about applying
  machine learning, data science, and frontend development to solve complex
  real-world problems. With hands-on experience in deep learning, neural
  networks, AI technologies, and modern frontend frameworks, I enjoy building
  intelligent and user-friendly applications.
</p>

<p>
  My experience includes developing AI-powered chatbots, computer vision
  systems, NLP applications, and full-stack web and mobile applications using
  technologies such as Python, TensorFlow, LangChain, Next.js, Flutter, and
  OpenCV. I&apos;m particularly interested in combining AI with modern user
  experiences to create impactful digital solutions.
</p>

<p >
  I am currently seeking an entry-level opportunity where I can contribute to
  innovative software and AI projects while continuously learning and growing
  as a developer and AI engineer.
</p>
          </motion.div>
        </div>
      </div>
    </div>
  </section>
);
