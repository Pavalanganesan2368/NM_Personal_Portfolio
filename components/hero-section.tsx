"use client";

import { Github, Linkedin, Mail, FileText } from "lucide-react";
import Link from "next/link";

export function HeroSection() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-24 py-20">
      <div className="max-w-4xl">
        <p className="text-primary font-mono text-sm md:text-base mb-4 tracking-wide">
          Hello, I'm
        </p>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-4 text-balance">
          Pavalan G
        </h1>
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-primary mb-6">
          Junior Software Developer
        </h2>
        <p className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-2xl mb-8">
          I'm a <span className="text-foreground font-medium">3rd Year Computer Science student</span> passionate about building 
          accessible, pixel-perfect digital experiences for the web. I specialize in{" "}
          <span className="text-foreground font-medium">Python</span>,{" "}
          <span className="text-foreground font-medium">React</span>, and{" "}
          <span className="text-foreground font-medium">MERN Stack</span> development.
        </p>
        <p className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-2xl mb-10">
          Currently seeking fresher opportunities to kickstart my career and contribute to meaningful projects.
        </p>

        <div className="flex items-center gap-6">
          <Link
            href="mailto:your.email@example.com"
            className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity"
          >
            <Mail className="w-4 h-4" />
            Get In Touch
          </Link>
          <div className="flex items-center gap-4">
            <Link
              href="https://github.com"
              target="_blank"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-6 h-6" />
            </Link>
            <Link
              href="https://linkedin.com"
              target="_blank"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-6 h-6" />
            </Link>
            <Link
              href="/resume.pdf"
              target="_blank"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="Resume"
            >
              <FileText className="w-6 h-6" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
