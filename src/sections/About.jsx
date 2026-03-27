import { Code2, Lightbulb, Rocket, Users } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description:
      "Writing maintainable, scalable code that stands the test of time.",
  },
  {
    icon: Rocket,
    title: "Performance",
    description:
      "Optimizing for speed and delivering lightning-fast user experiences.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "Working closely with teams to bring ideas to life.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "Staying ahead with the latest technologies and best practices.",
  },
];

export const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        
        {/* Centered Content */}
        <div className="max-w-3xl mx-auto text-center space-y-8">
          
          <div className="animate-fade-in">
            <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
              About Me
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
            Building the future,
            <span className="font-serif italic font-normal text-white">
              {" "}one component at a time.
            </span>
          </h2>

          <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
            <p>
              I’m a Computer Science student passionate about frontend development, UI design, and building real-world systems. I’ve worked on IoT projects, circuit-based systems, and full-stack applications, combining technical and creative skills.
            </p>
            <p>
              I specialize in React and modern web technologies, with experience in VB.NET, C#, JavaScript, PHP, and frameworks like Laravel, Angular, and Vue. I also have a background in documentation, graphics design, and data analysis, allowing me to contribute across different areas of development.
            </p>
          </div>

          <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
            <p className="text-lg font-medium italic text-foreground">
              "My main mantra is to build interfaces that users love — while never forgetting the One who made it all possible."
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};
