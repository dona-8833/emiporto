import React from 'react';

const About = () => {
  const technologies = [
    "React",
    "Tailwind CSS",
    "JavaScript",
    "HTML5",
    "CSS3",
    "Git",
    "Figma",
    "Firebase",
    "Supabase",
  ];

  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <h2 className="section-title mb-12">About Me</h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-fade-in">
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-prose">
              I'm a passionate Frontend Developer dedicated to crafting beautiful, functional digital experiences. 
              I thrive on transforming complex challenges into elegant, user-friendly solutions. 
              Beyond coding, I explore emerging technologies, contribute to open-source projects, 
              and share knowledge through mentoring and blog posts, always striving for clean design and seamless user experiences.
            </p>

            <div className="flex flex-wrap gap-3 items-center pt-4">
              <span className="text-foreground font-medium">
                Currently learning:
              </span>
              {["Node.js", "Express.js", "MongoDB", "MySQL", "PostgreSQL"].map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary/20 text-primary hover:bg-primary/30 transition-colors duration-300 border-1 focus:outline-none focus:ring-2 focus:ring-ring"
                  aria-label={`Learning ${tech}`}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="animate-slide-in-right">
            <h3 className="text-2xl md:text-3xl font-bold mb-6 text-foreground gradient-text">
              Tech Stack
            </h3>
            <div className="flex flex-wrap gap-3">
              {technologies.map((tech, index) => (
                <span
                  key={tech}
                  className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border border-border  hover:border-primary/50 hover:text-primary transition-colors duration-300 animate-fade-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                  aria-label={`Proficient in ${tech}`}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;