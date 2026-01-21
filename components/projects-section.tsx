"use client";

import { ExternalLink, Github, Folder } from "lucide-react";
import Link from "next/link";

const projects = [
  {
    title: "E-Commerce Web App",
    description:
      "A full-stack e-commerce platform built with Django backend and React frontend. Features include user authentication, product catalog, shopping cart, and payment integration.",
    tech: ["Python", "Django", "React", "PostgreSQL"],
    github: "https://github.com",
    live: "https://example.com",
  },
  {
    title: "Task Management System",
    description:
      "A MERN stack application for managing tasks and projects. Includes real-time updates, team collaboration features, and deadline notifications.",
    tech: ["MongoDB", "Express.js", "React", "Node.js"],
    github: "https://github.com",
    live: "https://example.com",
  },
  {
    title: "Blog Platform",
    description:
      "A Flask-based blogging platform with markdown support, user authentication, comment system, and admin dashboard for content management.",
    tech: ["Python", "Flask", "SQLite", "HTML/CSS"],
    github: "https://github.com",
    live: null,
  },
  {
    title: "Weather Dashboard",
    description:
      "A responsive weather application that displays real-time weather data, forecasts, and interactive maps using external APIs.",
    tech: ["JavaScript", "React", "REST API", "CSS"],
    github: "https://github.com",
    live: "https://example.com",
  },
];

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 px-6 md:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <div className="w-12 h-px bg-primary" />
          <h2 className="text-sm font-mono text-primary uppercase tracking-widest">
            Projects
          </h2>
        </div>
        <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-12">
          Some Things I've Built
        </h3>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-card p-6 rounded-xl border border-border hover:border-primary transition-all group"
            >
              <div className="flex items-start justify-between mb-4">
                <Folder className="w-10 h-10 text-primary" />
                <div className="flex items-center gap-3">
                  <Link
                    href={project.github}
                    target="_blank"
                    className="text-muted-foreground hover:text-primary transition-colors"
                    aria-label={`${project.title} GitHub repository`}
                  >
                    <Github className="w-5 h-5" />
                  </Link>
                  {project.live && (
                    <Link
                      href={project.live}
                      target="_blank"
                      className="text-muted-foreground hover:text-primary transition-colors"
                      aria-label={`${project.title} live demo`}
                    >
                      <ExternalLink className="w-5 h-5" />
                    </Link>
                  )}
                </div>
              </div>
              <h4 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                {project.title}
              </h4>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-mono text-primary bg-secondary px-3 py-1 rounded"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
