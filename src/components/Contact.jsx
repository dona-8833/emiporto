import React from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, Twitter } from 'lucide-react';

const Contact = () => {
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
      href: "https://linkedin.com",
      label: "LinkedIn",
    },
    {
      icon: Twitter,
      href: "https://x.com/Asap_og3?t=U2SMMxfv1IJ-cYTEJH5HnQ&s=08",
      label: "Twitter",
    },
  ];

  return (
    <section id="contact" className="py-24 bg-muted/20">
      <div className="container mx-auto px-6">
        <h2 className="section-title mb-12">Get In Touch</h2>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="card-elevated bg-card rounded-[var(--radius)] shadow-[var(--shadow-medium)] overflow-hidden animate-fade-in">
            <div className="px-6 py-5">
              <h3 className="text-xl md:text-2xl font-bold gradient-text">
                Send Me a Message
              </h3>
            </div>
            <div className="px-6 pb-6">
              <form
                action="https://formsubmit.co/temitopeabdulsamad2@gmail.com"
                method="POST"
                className="space-y-6"
              >
                {/* Hidden Fields */}
                <input
                  type="hidden"
                  name="_next"
                  value="https://yourwebsite.com/thank-you"
                />
                <input type="hidden" name="_captcha" value="false" />

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <input
                      name="name"
                      placeholder="Your Name"
                      required
                      className="w-full px-4 py-2 bg-background/50 border border-border rounded-[var(--radius)] focus:border-primary focus:ring-2 focus:ring-ring focus:outline-none transition-colors duration-300"
                      aria-label="Your Name"
                    />
                  </div>
                  <div>
                    <input
                      name="email"
                      type="email"
                      placeholder="Your Email"
                      required
                      className="w-full px-4 py-2 bg-background/50 border border-border rounded-[var(--radius)] focus:border-primary focus:ring-2 focus:ring-ring focus:outline-none transition-colors duration-300"
                      aria-label="Your Email"
                    />
                  </div>
                </div>

                <input
                  name="subject"
                  placeholder="Subject"
                  required
                  className="w-full px-4 py-2 bg-background/50 border border-border rounded-[var(--radius)] focus:border-primary focus:ring-2 focus:ring-ring focus:outline-none transition-colors duration-300"
                  aria-label="Subject"
                />

                <textarea
                  name="message"
                  placeholder="Your Message"
                  required
                  rows={6}
                  className="w-full px-4 py-2 bg-background/50 border border-border rounded-[var(--radius)] focus:border-primary focus:ring-2 focus:ring-ring focus:outline-none resize-none transition-colors duration-300"
                  aria-label="Your Message"
                />

                <button
                  type="submit"
                  className="w-full px-4 py-2 rounded-[var(--radius)] hero-button focus:outline-none focus:ring-2 focus:ring-ring transition-all duration-300"
                  aria-label="Send Message"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-8 animate-slide-in-right">
            <div>
              <h3 className="text-xl md:text-2xl font-bold mb-6 text-foreground gradient-text">
                Contact Information
              </h3>
              <div className="space-y-4">
                {contactInfo.map((info) => (
                  <a
                    key={info.label}
                    href={info.href}
                    className="flex items-center space-x-4 p-4 rounded-[var(--radius)] bg-card border border-border hover:border-primary/50 hover:shadow-[var(--shadow-medium)] transition-all duration-300 group card-elevated"
                    aria-label={`${info.label}: ${info.value}`}
                  >
                    <div className="flex-shrink-0">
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
              <h3 className="text-lg md:text-xl font-bold mb-4 text-foreground gradient-text">
                Follow Me
              </h3>
              <div className="flex space-x-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    className="flex items-center justify-center w-12 h-12 rounded-[var(--radius)] bg-card border border-border hover:border-primary/50 hover:bg-primary/10 transition-all duration-300 hover:scale-110 group card-elevated focus:outline-none focus:ring-2 focus:ring-ring"
                    aria-label={`Follow on ${social.label}`}
                  >
                    <social.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
                  </a>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="p-6 rounded-[var(--radius)] bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 card-elevated shadow-[var(--shadow-subtle)]">
              <h4 className="text-lg font-bold mb-2 text-foreground gradient-text">
                Let's Work Together!
              </h4>
              <p className="text-sm text-muted-foreground">
                I'm always excited about new opportunities and innovative projects. 
                Reach out to collaborate on something extraordinary!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
