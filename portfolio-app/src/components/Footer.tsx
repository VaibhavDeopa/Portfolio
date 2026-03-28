"use client";

import { motion } from "framer-motion";
import { ArrowUp, Heart } from "lucide-react";
import { GithubIcon, LinkedinIcon, InstagramIcon } from "./SocialIcons";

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

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="contact" className="relative pt-16 pb-8 px-6">
      {/* Top divider */}
      <div className="section-divider mb-16" />

      <div className="max-w-6xl mx-auto">
        {/* CTA Section */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-sm font-mono text-neon-cyan mb-4 block">
            04. &lt;contact&gt;
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">
            Let&apos;s Build{" "}
            <span className="gradient-text-cyber">Something</span>
          </h2>
          <p className="max-w-lg mx-auto text-text-secondary mb-8">
            I&apos;m always interested in hearing about new projects and
            opportunities. Whether you have a question or just want to say hi,
            feel free to reach out.
          </p>

          <motion.a
            href="mailto:hello@vaibhavdeopa.dev"
            className="inline-flex items-center gap-2 px-8 py-4 text-base font-medium rounded-full border border-neon-cyan/40 text-neon-cyan hover:bg-neon-cyan/10 transition-all"
            whileHover={{
              scale: 1.05,
              boxShadow: "0 0 30px #00f2ff22",
            }}
            whileTap={{ scale: 0.95 }}
          >
            Say Hello 👋
          </motion.a>
        </motion.div>

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-8 border-t border-border">
          {/* Social links */}
          <div className="flex items-center gap-4">
            {socials.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg text-text-muted hover:text-neon-cyan hover:bg-neon-cyan/5 transition-all"
                whileHover={{ scale: 1.15, y: -2 }}
                whileTap={{ scale: 0.9 }}
                aria-label={social.label}
              >
                <social.icon size={18} />
              </motion.a>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-sm text-text-muted font-mono flex items-center gap-1.5">
            Built with <Heart size={12} className="text-neon-magenta" /> by
            Vaibhav Deopa &copy; {new Date().getFullYear()}
          </p>

          {/* Back to top */}
          <motion.button
            onClick={scrollToTop}
            className="p-2.5 rounded-lg border border-border text-text-muted hover:text-neon-cyan hover:border-neon-cyan/30 transition-all"
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Back to top"
          >
            <ArrowUp size={18} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
