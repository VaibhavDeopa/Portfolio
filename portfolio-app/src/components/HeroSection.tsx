"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { GithubIcon, LinkedinIcon, InstagramIcon } from "./SocialIcons";
import CircuitGrid from "./CircuitGrid";

const socials = [
  {
    icon: GithubIcon,
    href: "https://github.com/VaibhavDeopa",
    label: "GitHub",
  },
  {
    icon: LinkedinIcon,
    href: "https://www.linkedin.com/in/vaibhavdeopa/",
    label: "LinkedIn",
  },
  {
    icon: InstagramIcon,
    href: "https://www.instagram.com/vaibhav_deopa/",
    label: "Instagram",
  },
];

export default function HeroSection() {
  const firstName = "Vaibhav";
  const lastName = "Deopa";

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Animated circuit background */}
      <CircuitGrid />

      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950/30 via-transparent to-navy-950" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Greeting line */}
        <motion.div
          className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full border border-neon-cyan/20 bg-neon-cyan/5"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
          <span className="text-sm font-mono text-neon-cyan">
            Available for new projects
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tighter leading-none mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          {firstName.split("").map((char, i) => (
            <motion.span
              key={`first-${i}`}
              className="inline-block text-text-primary"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.3 + i * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {char}
            </motion.span>
          ))}
          <br />
          {lastName.split("").map((char, i) => (
            <motion.span
              key={`last-${i}`}
              className="inline-block gradient-text-cyber"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.6 + i * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {char}
            </motion.span>
          ))}
        </motion.h1>

        {/* Title */}
        <motion.p
          className="text-xl sm:text-2xl md:text-3xl text-text-secondary font-light mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
        >
          <span className="text-neon-cyan glow-text-subtle">AI Engineer</span>
          <span className="mx-3 text-text-muted">&</span>
          <span className="text-neon-magenta glow-text-magenta">
            Full Stack Developer
          </span>
        </motion.p>

        {/* Subtitle */}
        <motion.p
          className="max-w-2xl mx-auto text-base sm:text-lg text-text-muted mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.1 }}
        >
          Building intelligent systems and crafting digital experiences at the
          intersection of AI and modern web technologies.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.3 }}
        >
          <motion.a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              document
                .querySelector("#projects")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="group relative px-8 py-3.5 rounded-full font-medium text-navy-950 bg-neon-cyan overflow-hidden transition-all"
            whileHover={{ scale: 1.05, boxShadow: "0 0 30px #00f2ff44" }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="relative z-10">View Projects</span>
            <motion.div
              className="absolute inset-0 bg-white"
              initial={{ x: "-100%" }}
              whileHover={{ x: "0%" }}
              transition={{ duration: 0.3 }}
              style={{ opacity: 0.2 }}
            />
          </motion.a>

          <motion.a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              document
                .querySelector("#about")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-8 py-3.5 rounded-full font-medium border border-text-muted/30 text-text-secondary hover:text-text-primary hover:border-neon-cyan/30 hover:bg-neon-cyan/5 transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            About Me
          </motion.a>
        </motion.div>

        {/* Social Links */}
        <motion.div
          className="flex items-center justify-center gap-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.5 }}
        >
          {socials.map((social, i) => (
            <motion.a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full border border-border text-text-muted hover:text-neon-cyan hover:border-neon-cyan/40 hover:bg-neon-cyan/5 transition-all"
              whileHover={{
                scale: 1.15,
                boxShadow: "0 0 20px #00f2ff22",
              }}
              whileTap={{ scale: 0.9 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5 + i * 0.1 }}
              aria-label={social.label}
            >
              <social.icon size={20} />
            </motion.a>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <span className="text-xs font-mono text-text-muted tracking-widest uppercase">
          Scroll
        </span>
        <motion.div className="animate-scroll-indicator text-neon-cyan/60">
          <ChevronDown size={20} />
        </motion.div>
      </motion.div>
    </section>
  );
}
