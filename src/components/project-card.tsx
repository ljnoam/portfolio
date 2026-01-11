
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Github, ExternalLink, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface Project {
  title: string;
  description: string;
  stack: string[];
  githubLink?: string;
  demoLink?: string;
  imageUrl: string;
  imageHint: string;
}

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group h-full"
    >
      <Card className="h-full flex flex-col bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all duration-500 overflow-hidden shadow-sm hover:shadow-xl hover:shadow-primary/5 rounded-xl">
        {/* Image Container */}
        <div className="relative w-full aspect-video overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent z-10 opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
          <Image
            src={project.imageUrl}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          {/* Floating Action Buttons on Image */}
          <div className="absolute bottom-3 right-3 z-20 flex gap-2 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
             {project.githubLink && (
              <Button asChild size="icon" variant="secondary" className="h-8 w-8 rounded-full bg-background/80 hover:bg-background backdrop-blur-md shadow-sm">
                <Link href={project.githubLink} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <Github className="h-4 w-4" />
                </Link>
              </Button>
            )}
            {project.demoLink && (
              <Button asChild size="icon" variant="default" className="h-8 w-8 rounded-full shadow-sm">
                <Link href={project.demoLink} target="_blank" rel="noopener noreferrer" aria-label="Demo">
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Button>
            )}
          </div>
        </div>
        
        <CardHeader className="p-5 pb-2">
          <CardTitle className="text-xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors duration-300 flex items-center justify-between gap-2">
            <span className="truncate">{project.title}</span>
          </CardTitle>
        </CardHeader>

        <CardContent className="p-5 pt-2 flex-grow flex flex-col gap-4">
          <CardDescription className="text-sm text-muted-foreground/80 leading-relaxed line-clamp-3">
            {project.description}
          </CardDescription>
          
          <div className="mt-auto">
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <Badge
                  key={tech}
                  variant="secondary"
                  className="text-[10px] font-medium px-2 py-0.5 bg-secondary/50 hover:bg-secondary text-secondary-foreground/80 transition-colors border border-transparent hover:border-border"
                >
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
