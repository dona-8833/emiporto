import React, { useState } from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, Twitter, X } from 'lucide-react';

const Contact = () => {
  const [formStatus, setFormStatus] = useState(null);

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "temitopeabdulsamad2@gmail.com",
      href: "mailto:temitopeabdulsamad2@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+2348104879853",
      href: "tel:+2348104879853",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Ilorin, Nigeria",
      href: "#",
    },
  ];

  const socialLinks = [
    {
      icon: Github,
      href: "https://github.com/dona-8833",
      label: "GitHub",
    },
    {
      icon: Linkedin,
      href: "https://www.linkedin.com/in/akintola-abdulsamad-128205344/",
      label: "LinkedIn",
    },
    {
      icon: Twitter,
      href: "https://x.com/Asap_og3?t=U2SMMxfv1IJ-cYTEJH5HnQ&s=08",
      label: "X",
    },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' },
      });
      if (response.ok) {
        setFormStatus({ type: 'success', message: 'Message sent successfully! Thank you for reaching out.' });
        form.reset();
      } else {
        setFormStatus({ type: 'error', message: 'Failed to send message. Please try again later.' });
      }
    } catch (error) {
      setFormStatus({ type: 'error', message: 'An error occurred. Please try again later.' });
    }
    setTimeout(() => setFormStatus(null), 5000); // Auto-dismiss after 5 seconds
  };

  return (
    <section id="contact" className="py-28 bg-background/90 relative overflow-hidden">
      {/* Background gradient effects */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse-glow animation-delay-200"></div>
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-pulse-glow animation-delay-600"></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <h2 className="section-title mb-16 text-center text-3xl md:text-4xl font-bold gradient-text">Get In Touch</h2>

        <div className="grid lg:grid-cols-2 gap-8 md:gap-12">
          {/* Contact Form */}
          <div className="card-elevated bg-card/50 backdrop-blur-md rounded-[var(--radius)] border border-border/50 shadow-[var(--shadow-medium)] hover:shadow-[var(--shadow-large)] transition-all duration-300 animate-fade-in">
            <div className="px-6 md:px-8 py-5 border-b border-border/50">
              <h3 className="text-xl md:text-2xl font-bold gradient-text">Send Me a Message</h3>
            </div>
            <div className="px-6 md:px-8 pb-8">
              {formStatus && (
                <div
                  className={`mb-6 p-4 rounded-[var(--radius)] border flex items-center gap-3 animate-fade-in ${
                    formStatus.type === 'success'
                      ? 'bg-green-500/10 border-green-500/50 text-green-500'
                      : 'bg-destructive/10 border-destructive/50 text-destructive'
                  }`}
                  role="alert"
                  aria-live="polite"
                >
                  <span>{formStatus.message}</span>
                  <button
                    onClick={() => setFormStatus(null)}
                    className="ml-auto p-1 rounded-full hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-ring"
                    aria-label="Dismiss alert"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}
              <form
                action="https://formsubmit.co/temitopeabdulsamad2@gmail.com"
                method="POST"
                className="space-y-5"
                onSubmit={handleSubmit}
              >
                <input type="hidden" name="_next" value="https://donadev.vercel.app/" />
                <input type="hidden" name="_captcha" value="false" />

                <div className="grid md:grid-cols-2 gap-4">
                  <input
                    name="name"
                    placeholder="Your Name"
                    required
                    className="w-full px-4 py-3 bg-background/30 border border-border rounded-[var(--radius)] focus:border-primary focus:ring-2 focus:ring-ring focus:outline-none transition-all duration-300 placeholder:text-muted-foreground/50 text-foreground"
                    aria-label="Your Name"
                  />
                  <input
                    name="email"
                    type="email"
                    placeholder="Your Email"
                    required
                    className="w-full px-4 py-3 bg-background/30 border border-border rounded-[var(--radius)] focus:border-primary focus:ring-2 focus:ring-ring focus:outline-none transition-all duration-300 placeholder:text-muted-foreground/50 text-foreground"
                    aria-label="Your Email"
                  />
                </div>

                <input
                  name="subject"
                  placeholder="Subject"
                  required
                  className="w-full px-4 py-3 bg-background/30 border border-border rounded-[var(--radius)] focus:border-primary focus:ring-2 focus:ring-ring focus:outline-none transition-all duration-300 placeholder:text-muted-foreground/50 text-foreground"
                  aria-label="Subject"
                />

                <textarea
                  name="message"
                  placeholder="Your Message"
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-background/30 border border-border rounded-[var(--radius)] focus:border-primary focus:ring-2 focus:ring-ring focus:outline-none resize-none transition-all duration-300 placeholder:text-muted-foreground/50 text-foreground"
                  aria-label="Your Message"
                />

                <button
                  type="submit"
                  className="w-full px-4 py-3 rounded-[var(--radius)] hero-button hover:bg-primary/80 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-50 disabled:cursor-not-allowed"
                  aria-label="Send Message"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-8 animate-slide-in-right animation-delay-200">
            <div>
              <h3 className="text-xl md:text-2xl font-bold mb-6 gradient-text">Contact Information</h3>
              <div className="space-y-4">
                {contactInfo.map((info) => (
                  <a
                    key={info.label}
                    href={info.href}
                    className="flex items-center space-x-4 p-4 rounded-[var(--radius)] bg-card/50 backdrop-blur-md border border-border/50 hover:border-primary/50 hover:shadow-[var(--shadow-medium)] transition-all duration-300 group card-elevated focus:outline-none focus:ring-2 focus:ring-ring"
                    aria-label={`${info.label}: ${info.value}`}
                  >
                    <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-full bg-primary/10">
                      <info.icon className="w-5 h-5 text-primary group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{info.label}</p>
                      <p className="text-foreground font-medium">{info.value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="text-lg md:text-xl font-bold mb-4 gradient-text">Connect With Me</h3>
              <div className="flex space-x-4 justify-center lg:justify-start">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    className="flex items-center justify-center w-12 h-12 rounded-full bg-card/50 backdrop-blur-md border border-border/50 hover:border-primary/50 hover:bg-primary/10 transition-all duration-300 hover:scale-110 group card-elevated focus:outline-none focus:ring-2 focus:ring-ring"
                    aria-label={`Follow on ${social.label}`}
                  >
                    <social.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
                  </a>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="p-6 rounded-[var(--radius)] bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 card-elevated shadow-[var(--shadow-subtle)]">
              <h4 className="text-lg font-bold mb-2 gradient-text">Let's Build Something Amazing!</h4>
              <p className="text-sm text-muted-foreground">
                I'm excited to collaborate on innovative projects. Reach out to start creating something extraordinary!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;