"use client";

import { Mail, MapPin, Phone, Send } from "lucide-react";
import Link from "next/link";

export function ContactSection() {
  return (
    <section id="contact" className="py-20 px-6 md:px-12 lg:px-24 bg-card/50">
      <div className="max-w-4xl mx-auto text-center">
        <div className="flex items-center justify-center gap-4 mb-12">
          <div className="w-12 h-px bg-primary" />
          <h2 className="text-sm font-mono text-primary uppercase tracking-widest">
            Contact
          </h2>
          <div className="w-12 h-px bg-primary" />
        </div>
        <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
          Get In Touch
        </h3>
        <p className="text-muted-foreground text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
          I'm currently looking for new opportunities as a fresher. Whether you
          have a question, want to discuss a project, or just want to say hi, I'll
          try my best to get back to you!
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-12">
          <div className="flex items-center gap-3 text-muted-foreground">
            <Mail className="w-5 h-5 text-primary" />
            <span>your.email@example.com</span>
          </div>
          <div className="flex items-center gap-3 text-muted-foreground">
            <Phone className="w-5 h-5 text-primary" />
            <span>+91 XXXXX XXXXX</span>
          </div>
          <div className="flex items-center gap-3 text-muted-foreground">
            <MapPin className="w-5 h-5 text-primary" />
            <span>Your City, India</span>
          </div>
        </div>

        <Link
          href="mailto:your.email@example.com"
          className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold text-lg hover:opacity-90 transition-opacity"
        >
          <Send className="w-5 h-5" />
          Say Hello
        </Link>
      </div>
    </section>
  );
}
