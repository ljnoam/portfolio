import { Badge } from "@/components/ui/badge";
import { Section } from "@/components/section";
import { Code, Database, Brain, Server,Smartphone } from "lucide-react";

const techStack = [
  { name: "Python", icon: <Code size={18} /> },
  { name: "TensorFlow", icon: <Brain size={18} /> },
  { name: "Pandas", icon: <Database size={18} /> },
  { name: "AWS (EC2, S3)", icon: <Server size={18} /> },
  { name: "SQL", icon: <Database size={18} /> },
  { name: "C++", icon: <Code size={18} /> },
  { name: "Java", icon: <Code size={18} /> },
  { name: "React", icon: <Smartphone size={18} /> },
  { name: "Next.js", icon: <Smartphone size={18} /> },
  { name: "Git", icon: <Code size={18} /> },
];

export function AboutSection() {
  return (
    <Section id="about" className="max-w-4xl mx-auto">
      <h2 className="text-4xl font-bold mb-8 text-center text-primary">À propos de moi</h2>
      <div className="space-y-6 text-lg text-foreground/90 leading-relaxed text-center md:text-left">
        <p>
          Ingénieur en herbe passionné par la Data et l'IA. Fort de 7 années passées à l'étranger et d'un Dual Diploma (USA), j'allie compétences techniques et ouverture culturelle. Je suis aussi un Maker (impression 3D & conception).
        </p>
      </div>
      <div className="mt-12">
        <h3 className="text-2xl font-semibold mb-6 text-center text-accent">Compétences Techniques</h3>
        <div className="flex flex-wrap justify-center gap-3">
          {techStack.map((tech) => (
            <Badge key={tech.name} variant="secondary" className="text-sm px-4 py-2 flex items-center gap-2 bg-card border-primary/30 hover:bg-primary/10">
              {tech.icon}
              {tech.name}
            </Badge>
          ))}
        </div>
      </div>
    </Section>
  );
}
