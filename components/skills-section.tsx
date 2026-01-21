"use client";

const skillCategories = [
  {
    title: "Backend",
    skills: [
      { name: "Python", level: 90 },
      { name: "Django", level: 85 },
      { name: "Flask", level: 80 },
      { name: "Node.js", level: 75 },
      { name: "Express.js", level: 75 },
    ],
  },
  {
    title: "Frontend",
    skills: [
      { name: "HTML", level: 95 },
      { name: "CSS", level: 90 },
      { name: "JavaScript", level: 85 },
      { name: "React.js", level: 80 },
      { name: "Tailwind CSS", level: 75 },
    ],
  },
  {
    title: "Database & Tools",
    skills: [
      { name: "MongoDB", level: 80 },
      { name: "MySQL", level: 75 },
      { name: "Git & GitHub", level: 85 },
      { name: "REST APIs", level: 80 },
    ],
  },
];

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 px-6 md:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <div className="w-12 h-px bg-primary" />
          <h2 className="text-sm font-mono text-primary uppercase tracking-widest">
            Skills
          </h2>
        </div>
        <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-12">
          Technologies I Work With
        </h3>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="bg-card p-6 rounded-xl border border-border"
            >
              <h4 className="text-xl font-semibold text-foreground mb-6">
                {category.title}
              </h4>
              <div className="space-y-4">
                {category.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-2">
                      <span className="text-muted-foreground text-sm">
                        {skill.name}
                      </span>
                      <span className="text-primary text-sm font-mono">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-2 bg-secondary rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap gap-3">
          {[
            "Python",
            "Django",
            "Flask",
            "HTML",
            "CSS",
            "JavaScript",
            "React.js",
            "Node.js",
            "Express.js",
            "MongoDB",
            "MERN Stack",
            "REST APIs",
            "Git",
          ].map((tech) => (
            <span
              key={tech}
              className="px-4 py-2 bg-secondary text-secondary-foreground text-sm rounded-full border border-border hover:border-primary hover:text-primary transition-colors cursor-default"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
