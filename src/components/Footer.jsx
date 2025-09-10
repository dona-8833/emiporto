import React from 'react';
import { ArrowUp, Heart, Github, Linkedin, Twitter } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialLinks = [
    {
      icon: Github,
      href: "https://github.com/dona-8833",
      label: "GitHub"
    },
    {
      icon: Linkedin,
      href: "https://www.linkedin.com/in/akintola-abdulsamad-128205344/",
      label: "LinkedIn"
    },
    {
      icon: Twitter,
      href: "https://x.com/Asap_og3?t=U2SMMxfv1IJ-cYTEJH5HnQ&s=08",
      label: "Twitter"
    }
  ];

  return (
    <footer className="bg-background border-t border-border">
      <div className="container mx-auto px-6 py-16">
        <div className="flex flex-col items-center space-y-8 animate-fade-in">
          {/* Scroll to top button */}
          <button
            onClick={scrollToTop}
            className="card-elevated rounded-full border border-border bg-background/50 backdrop-blur-sm hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 hover:scale-110 p-3 focus:outline-none focus:ring-2 focus:ring-ring"
            aria-label="Scroll to Top"
          >
            <ArrowUp className="w-6 h-6" />
          </button>
          
          {/* Footer content */}
          <div className="text-center space-y-6">
            <div className="flex justify-center space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="flex items-center justify-center w-10 h-10 rounded-full bg-card border border-border hover:border-primary/50 hover:bg-primary/10 transition-all duration-300 hover:scale-110 group focus:outline-none focus:ring-2 focus:ring-ring"
                  aria-label={`Follow on ${social.label}`}
                >
                  <social.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
                </a>
              ))}
            </div>
            

            
            <p className="text-xs md:text-sm text-muted-foreground">
              © {new Date().getFullYear()} Akintola Abdulsamad. All rights reserved.
            </p>
            
            <div className="flex flex-wrap justify-center gap-6 md:gap-8 text-sm md:text-base">
              {[
                { label: 'About', href: '#about' },
                { label: 'Projects', href: '#projects' },
                { label: 'Skills', href: '#skills' },
                { label: 'Contact', href: '#contact' }
              ].map((link) => (
                <a 
                  key={link.label}
                  href={link.href}
                  className="text-muted-foreground hover:text-primary transition-colors duration-300 hover:underline focus:outline-none focus:ring-2 focus:ring-ring"
                  aria-label={`Navigate to ${link.label} section`}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;