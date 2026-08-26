import React from "react";
import { Github, Linkedin, Mail, ArrowDown } from "lucide-react";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-[var(--gradient-hero)] relative overflow-hidden">
      {/* Background gradient effects */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse-glow"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse-glow animation-delay-400"></div>
      </div>

      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="block">Hi, I'm</span>
            <span className="gradient-text">Ibrahim Umar</span>
          </h1>

          <p className="text-xl md:text-3xl text-muted-foreground mb-8 animate-fade-in animation-delay-200">
            Software Developer
          </p>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 animate-fade-in animation-delay-400">
            I build modern, responsive, and functional web applications using
            modern technologies. I enjoy solving technical problems, writing
            clean and maintainable code, and turning ideas into reliable digital
            experiences.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 animate-fade-in animation-delay-600">
            <a
              href="#projects"
              className="hero-button focus:outline-none focus:ring-2 focus:ring-ring"
              aria-label="View My Work"
            >
              View My Work
            </a>
            <a
              href="/abdulsamadPortfolio.pdf"
              download
              className="px-6 py-3 rounded-md border border-border bg-background/10 backdrop-blur-sm text-foreground hover:bg-background/20 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-ring"
              aria-label="Download CV"
            >
              Download CV
            </a>
          </div>

          <div className="flex justify-center gap-6 mb-16 animate-fade-in animation-delay-600">
            <a
              href="https://github.com/D-Eminence"
              className="text-muted-foreground hover:text-primary hover:scale-110 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-ring"
              aria-label="GitHub Profile"
            >
              <Github size={24} />
            </a>
            <a
              href="https://linkedin.com/in/ibrahim-umar-eminence"
              className="text-muted-foreground hover:text-primary hover:scale-110 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-ring"
              aria-label="LinkedIn Profile"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="mailto:eminence742@gmail.com"
              className="text-muted-foreground hover:text-primary hover:scale-110 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-ring"
              aria-label="Email Me"
            >
              <Mail size={24} />
            </a>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <a
            href="#about"
            className="text-muted-foreground hover:text-primary transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-ring"
            aria-label="Scroll to About Section"
          >
            <ArrowDown size={32} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
