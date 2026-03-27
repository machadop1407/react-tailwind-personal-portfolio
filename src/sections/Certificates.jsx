import { ArrowUpRight, ExternalLink, X } from "lucide-react";
import { AnimatedBorderButton } from "@/components/AnimatedBorderButton";
import { useState } from "react";
const certificates = [
  {
    title: "Javascript",
    description:
      "Certificate covering core JavaScript concepts: ES6+, DOM manipulation, and asynchronous programming.",
    image: "/certs/Javascript.png",
    tags: ["JavaScript", "ES6", "DOM"],
    link: "#",
    github: "#",
    issuer: "freeCodeCamp",
    url: "https://www.sololearn.com/en/",
  },
  {
    title: "SQL Intermediate",
    description:
      "Certificate focused on intermediate SQL topics: joins, aggregation, indexing, and query optimization.",
    image: "/certs/SQL Intermediate.png",
    tags: ["SQL", "Databases"],
    link: "#",
    github: "#",
    issuer: "Coursera",
    url: "https://www.sololearn.com/en/",
  },
  {
    title: "Generative AI in Practice",
    description:
      "Practical certificate on generative AI workflows, model prompts, and real-world applications.",
    image: "/certs/Generative AI in Practice.png",
    tags: ["AI", "ML", "Generative"],
    link: "#",
    github: "#",
    issuer: "Udemy",
    url: "https://www.sololearn.com/en/",
  },
  {
    title: "Backend Dev and API",
    description:
      "Certificate on backend development: REST APIs, authentication, and building scalable services.",
    image: "/certs/BackendDevandAPI.jpg",
    tags: ["APIs", "NodeJS", "Backend"],
    link: "#",
    github: "#",
    issuer: "edX",
    url: "https://www.freecodecamp.org/learn/back-end-development-and-apis/",
  },
  {
    title: "Operating System Basics",
    description:
      "Certificate introducing OS fundamentals: processes, memory management, and file systems.",
    image: "/certs/OperatingSystemBasics.png",
    tags: ["OS", "Systems"],
    link: "#",
    github: "#",
    issuer: "LinkedIn Learning",
    url: "https://share.google/Wc1zPYxDPuyHxQSDC",
  },
];

export const Certificates = () => {
  const [selected, setSelected] = useState(null);
  return (
    <section id="certs" className="py-32 relative overflow-hidden">
      {/* Bg glows */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mx-auto max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Certificates
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Certificates I
            <span className="font-serif italic font-normal text-white"> earned</span>
          </h2>
          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            A showcase of certifications and completed courses across web,
            backend, and systems topics.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {certificates.map((project, idx) => (
            <div
              key={idx}
              className="group glass rounded-2xl overflow-hidden animate-fade-in md:row-span-1"
              style={{ animationDelay: `${(idx + 1) * 100}ms` }}
            >
              {/* Image */}

              
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0 
                bg-gradient-to-t from-card via-card/50
                 to-transparent opacity-60"
                />
                {/* Overlay Links */}
                <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      setSelected(project);
                    }}
                    className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </a>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <ArrowUpRight
                    className="w-5 h-5 
                  text-muted-foreground group-hover:text-primary
                   group-hover:translate-x-1 
                   group-hover:-translate-y-1 transition-all"
                  />
                </div>
                <p className="text-muted-foreground text-sm">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="px-4 py-1.5 rounded-full bg-surface text-xs font-medium border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-12 animate-fade-in animation-delay-500">
          <AnimatedBorderButton onClick={() => setSelected(certificates[0])}>
            View All Certificates
            <ArrowUpRight className="w-5 h-5" />
          </AnimatedBorderButton>
        </div>
      </div>
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
          <div
            className="absolute inset-0 bg-black/60"
            onClick={() => setSelected(null)}
          />

          <div className="relative z-10 w-full max-w-4xl bg-card rounded-2xl overflow-hidden glass p-6">
            <button
              onClick={() => setSelected(null)}
              className="absolute right-4 top-4 p-2 rounded-full hover:bg-surface"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid md:grid-cols-2 gap-6 items-start">
              <div className="flex items-center justify-center">
                <img
                  src={selected.image}
                  alt={selected.title}
                  className="max-h-[60vh] w-full object-contain rounded"
                />
              </div>

            </div>
          </div>
        </div>
      )}
    </section>
  );
};
