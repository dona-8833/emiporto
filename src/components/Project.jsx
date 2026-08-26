import React from "react";
import { ExternalLink, Github } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "Health Identity Directory",
      description:
        "A digital health platform focused on creating a unified health identity and connecting healthcare information across institutions.",
      technologies: [
        "TypeScript",
        "React",
        "Next.js",
        "Supabase",
        "PostgreSQL",
      ],
      liveUrl: "https://healthidentitydirectory.com",
      githubUrl: "",
      featured: true,
      status: "Currently Working On",
    },
    {
      id: 2,
      title: "LeadScope AI",
      description:
        "A public business intelligence platform for researching companies and people using evidence-backed data from lawful public and licensed sources.",
      technologies: ["TypeScript", "React", "Vite"],
      liveUrl: "https://leadscope-ai-rust.vercel.app/auth/login?next=%2F",
      githubUrl: "",
      featured: false,
    },
    {
      id: 3,
      title: "Amanah",
      description:
        "A privacy-focused platform for securely recording debts, assets, payments, and important personal records, with trusted contacts and a structured Life Check system.",
      technologies: ["TypeScript", "React", "Vite"],
      liveUrl: "https://amanah-hazel.vercel.app",
      githubUrl: "",
      featured: true,
    },
    {
      id: 4,
      title: "TrackOja",
      description:
        "A retail management platform designed to help businesses manage their day-to-day retail operations and workflows from a centralized system.",
      technologies: ["TypeScript", "React", "Vite"],
      liveUrl: "https://trackoja.cv/welcome",
      githubUrl: "",
      featured: true,
    },
    {
      id: 5,
      title: "Founderos",
      description:
        "A web platform designed to support founders with a structured digital experience for managing and engaging with startup-related activities.",
      technologies: ["TypeScript", "React", "Vite"],
      liveUrl: "https://founderos-two-liart.vercel.app/",
      githubUrl: "",
      featured: false,
    },
    {
      id: 6,
      title: "Attendance System",
      description:
        "A university attendance management platform that allows students to authenticate with their university credentials and manage attendance digitally.",
      technologies: ["TypeScript", "React", "Vite"],
      liveUrl: "https://attendance-system-mumeenat.vercel.app",
      githubUrl: "",
      featured: false,
    },
    {
      id: 7,
      title: "PlotToBuild",
      description:
        "A property and development platform designed to help users manage and navigate real estate-related workflows through a digital experience.",
      technologies: ["TypeScript", "React", "Vite"],
      liveUrl: "https://www.plottobuild.cv",
      githubUrl: "",
      featured: true,
    },
  ];

  const featuredProjects = projects.filter((project) => project.featured);
  const otherProjects = projects.filter((project) => !project.featured);

  return (
    <section id="projects" className="py-28 bg-muted/10">
      <div className="container mx-auto px-6">
        <h2 className="section-title mb-16 text-center text-3xl md:text-4xl font-bold gradient-text">
          Featured Projects
        </h2>

        {/* Featured Projects */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {featuredProjects.map((project, index) => (
            <div
              key={project.id}
              className="card-elevated bg-card/50 backdrop-blur-sm rounded-[var(--radius)] border border-border hover:border-primary/50 shadow-[var(--shadow-medium)] hover:shadow-[var(--shadow-large)] transition-all duration-300 hover:scale-[1.03] animate-scale-in"
              style={{ animationDelay: `${index * 200}ms` }}
              role="article"
              aria-label={`${project.title} Project`}
            >
              <div className="px-6 py-5">
                <h3 className="text-xl md:text-2xl font-bold gradient-text">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mt-3 text-sm md:text-base">
                  {project.description}
                </p>
              </div>

              <div className="px-6 pb-6">
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium  bg-secondary/20 text-muted-foreground hover:bg-primary/20 hover:text-primary transition-colors duration-300"
                      aria-label={`Technology: ${tech}`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  <a
                    href={project.liveUrl}
                    className="flex-1 inline-flex items-center justify-center px-4 py-2 rounded-[var(--radius)] text-sm font-medium  hover:bg-primary/90 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-ring"
                    aria-label={`View Live Demo of ${project.title}`}
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Live Demo
                  </a>
                  {/* <a
                    href={project.githubUrl}
                    className="flex-1 inline-flex items-center justify-center px-4 py-2 rounded-[var(--radius)] text-sm font-medium border border-border text-foreground hover:bg-secondary/10 hover:border-primary/50 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-ring"
                    aria-label={`View Source Code of ${project.title}`}
                  >
                    <Github className="w-4 h-4 mr-2" />
                    Source Code
                  </a> */}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Other Projects */}
        <h3 className="text-2xl md:text-3xl font-bold text-center mb-12 gradient-text">
          More Projects
        </h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {otherProjects.map((project, index) => (
            <div
              key={project.id}
              className="card-elevated bg-card/50 backdrop-blur-sm rounded-[var(--radius)] border border-border hover:border-primary/50 shadow-[var(--shadow-medium)] hover:shadow-[var(--shadow-large)] transition-all duration-300 hover:scale-[1.02] animate-fade-in"
              style={{ animationDelay: `${(index + 2) * 200}ms` }}
              role="article"
              aria-label={`${project.title} Project`}
            >
              <div className="px-6 py-4">
                <h4 className="text-lg md:text-xl font-semibold gradient-text">
                  {project.title}
                </h4>
                <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                  {project.description}
                </p>
              </div>

              <div className="px-6 pb-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border bg-secondary/20 text-muted-foreground hover:bg-primary/20 hover:text-primary transition-colors duration-300"
                      aria-label={`Technology: ${tech}`}
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span
                      className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium  bg-secondary/20 text-muted-foreground"
                      aria-label="Additional Technologies"
                    >
                      +{project.technologies.length - 3}
                    </span>
                  )}
                </div>

                <div className="flex gap-2">
                  <a
                    href={project.liveUrl}
                    className="flex-1 inline-flex items-center justify-center px-3 py-1.5 rounded-[var(--radius)] text-xs font-medium border border-border text-foreground hover:bg-secondary/10 hover:border-primary/50 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-ring"
                    aria-label={`View Live Demo of ${project.title}`}
                  >
                    <ExternalLink className="w-3.5 h-3.5 mr-1" />
                    Demo
                  </a>
                  {/* <a
                    href={project.githubUrl}
                    className="flex-1 inline-flex items-center justify-center px-3 py-1.5 rounded-[var(--radius)] text-xs font-medium border border-border text-foreground hover:bg-secondary/10 hover:border-primary/50 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-ring"
                    aria-label={`View Source Code of ${project.title}`}
                  >
                    <Github className="w-3.5 h-3.5 mr-1" />
                    Code
                  </a> */}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
