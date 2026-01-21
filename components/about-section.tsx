"use client";

import { GraduationCap, Code, Target, Sparkles } from "lucide-react";

export function AboutSection() {
  return (
    <section id="about" className="py-20 px-6 md:px-12 lg:px-24 bg-card/50">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <div className="w-12 h-px bg-primary" />
          <h2 className="text-sm font-mono text-primary uppercase tracking-widest">
            About
          </h2>
        </div>
        <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
          A Little About Me
        </h3>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            <p className="text-muted-foreground leading-relaxed">
              I'm a dedicated{" "}
              <span className="text-foreground font-medium">
                3rd Year Computer Science student
              </span>{" "}
              with a strong passion for software development. My journey in
              coding started with curiosity and has evolved into a committed
              pursuit of becoming a professional developer.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              I specialize in building web applications using{" "}
              <span className="text-foreground font-medium">Python</span> with
              frameworks like <span className="text-primary font-medium">Django</span> and{" "}
              <span className="text-primary font-medium">Flask</span>. On the frontend, I create
              responsive and interactive interfaces using{" "}
              <span className="text-primary font-medium">React.js</span> and modern CSS.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              I'm also proficient in the{" "}
              <span className="text-foreground font-medium">MERN Stack</span>{" "}
              (MongoDB, Express.js, React.js, Node.js), which allows me to build
              full-stack applications from scratch.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-card p-6 rounded-xl border border-border group hover:border-primary transition-colors">
              <GraduationCap className="w-8 h-8 text-primary mb-4" />
              <h4 className="text-foreground font-semibold mb-2">Education</h4>
              <p className="text-muted-foreground text-sm">
                3rd Year B.Tech/B.E. Computer Science Student
              </p>
            </div>
            <div className="bg-card p-6 rounded-xl border border-border group hover:border-primary transition-colors">
              <Code className="w-8 h-8 text-primary mb-4" />
              <h4 className="text-foreground font-semibold mb-2">Focus</h4>
              <p className="text-muted-foreground text-sm">
                Full Stack Web Development
              </p>
            </div>
            <div className="bg-card p-6 rounded-xl border border-border group hover:border-primary transition-colors">
              <Target className="w-8 h-8 text-primary mb-4" />
              <h4 className="text-foreground font-semibold mb-2">Goal</h4>
              <p className="text-muted-foreground text-sm">
                Seeking Fresher Software Developer Role
              </p>
            </div>
            <div className="bg-card p-6 rounded-xl border border-border group hover:border-primary transition-colors">
              <Sparkles className="w-8 h-8 text-primary mb-4" />
              <h4 className="text-foreground font-semibold mb-2">Passion</h4>
              <p className="text-muted-foreground text-sm">
                Building Clean & Efficient Code
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
