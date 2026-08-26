import React from 'react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend",
      description: "Crafting responsive, user-friendly interfaces with modern frameworks and styling.",
      skills: ["React", "JavaScript", "HTML5", "CSS3", "Tailwind CSS","Nextjs"],
      highlightedSkills: ["React", "JavaScript"]
    },
    {
      title: "Backend",
      description: "Building robust server-side solutions with scalable databases and APIs.",
      skills: [ "PostgreSQL", "Supabase","Go","Python","Auth","REST API"],
      highlightedSkills: ["Go", "Python"]
    },
    {
      title: "Tools & Others",
      description: "Leveraging tools for efficient development, testing, and deployment workflows.",
      skills: ["Git", "Figma", "Vite", "Vercel", "AWS", "VSCode","Cloudflare","Github"],
      highlightedSkills: ["Git", "Figma"]
    }
  ];

  return (
    <section id="skills" className="py-28 bg-background/90">
      <div className="container mx-auto px-6">
        <h2 className="section-title mb-16 text-center text-3xl md:text-4xl font-bold gradient-text">My Technical Expertise</h2>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {skillCategories.map((category, index) => (
            <div 
              key={category.title} 
              className="card-elevated bg-card/50 backdrop-blur-sm rounded-[var(--radius)] border border-border hover:border-primary/50 shadow-[var(--shadow-medium)] hover:shadow-[var(--shadow-large)] transition-all duration-300 hover:scale-[1.03] animate-scale-in"
              style={{ animationDelay: `${index * 200}ms` }}
              role="region"
              aria-label={`${category.title} Skills`}
            >
              <div className="px-6 py-5 border-b border-border/50">
                <h3 className="text-xl md:text-2xl font-bold text-center gradient-text">{category.title}</h3>
                <p className="text-sm text-muted-foreground mt-2 text-center">{category.description}</p>
              </div>
              <div className="p-6">
                <div className="flex flex-wrap gap-3 justify-center">
                  {category.skills.map((skill, skillIndex) => (
                    <span 
                      key={skill} 
                      className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium  border border-border/50 transition-all duration-300 animate-fade-in focus:outline-none focus:ring-2 focus:ring-ring ${
                        category.highlightedSkills.includes(skill) 
                          ? 'bg-primary/20 text-primary hover:bg-primary/30' 
                          : 'bg-secondary/20 text-muted-foreground hover:bg-primary/20 hover:text-primary'
                      }`}
                      style={{ animationDelay: `${(index * 200) + (skillIndex * 50)}ms` }}
                      aria-label={`Proficient in ${skill}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;