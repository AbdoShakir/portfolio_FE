import React from 'react';
import { 
  Card, 
  CardTitle 
} from "@/components/ui/card";
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FaGithub, FaExternalLinkAlt, FaCheckCircle } from "react-icons/fa";
import FadeIn from './FadeIn';

const projects = [
  // === 1. TOP TIER (React & Full Stack) ===
  {
    title: "Dental Cosmetic Store",
    description: "Fitness store equipment ",
    tags: ["React", "Tailwind"],
    image: "/ironZone.png", // غير المسار لصورتك
    github: "https://github.com/AbdoShakir/Fitness-store",
    demo: "https://fitness-store-sage.vercel.app/"
  },
  {
    title: "MedinaTaste Restaruant",
    tags: ["React"],
    image: "/medina.png",
    github: "https://github.com/AbdoShakir/medinaTaste-Restaurant",
    demo: "https://medina-taste-restaurant.vercel.app/"
  },
 

];

const Projects = () => {
  return (
    <section className="container mx-auto px-6 py-16">
      
      <FadeIn delay={0.2} direction="down">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold mb-2">Projects</h2>

        </div>
      </FadeIn>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 max-w-7xl mx-auto">
        {projects.map((project, index) => (
          <Dialog key={index}>
            
            <DialogTrigger asChild>
              <div className="h-full cursor-pointer">
                <FadeIn delay={index * 0.1} className="h-full">
                  <Card className="bg-slate-900/50 border-slate-800 hover:border-primary/50 transition-all duration-300 flex flex-col overflow-hidden group h-full hover:shadow-xl hover:shadow-primary/10">
                    
                    <div className="h-40 overflow-hidden relative">
                      {/* لاحظ: لازم تحط الصور في فولدر public وتغير اللينكات دي */}
                      <img 
                        src={project.image} 
                        alt={project.title} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="text-white font-bold border border-white px-4 py-1 rounded-full text-sm">View Details</span>
                      </div>
                    </div>

                    <div className="flex flex-col flex-grow p-4">
                      <CardTitle className="text-base font-bold text-slate-100 mb-2 truncate">
                        {project.title}
                      </CardTitle>
                      
                      <p className="text-slate-400 text-xs md:text-sm line-clamp-2 mb-3">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 mt-auto">
                        {project.tags.map((tag, idx) => (
                          <Badge key={idx} variant="outline" className="text-[10px] px-2 py-0 h-5 border-slate-700 text-slate-300">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </Card>
                </FadeIn>
              </div>
            </DialogTrigger>

            <DialogContent className="bg-slate-950 border-slate-800 text-slate-100 max-w-3xl max-h-[85vh] overflow-y-auto pr-6">
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold text-primary mb-2">{project.title}</DialogTitle>
                <DialogDescription className="text-slate-400 text-base hidden md:block">
                  {project.description}
                </DialogDescription>
              </DialogHeader>

              <div className="grid md:grid-cols-2 gap-6 mt-4">
                <div className="rounded-xl overflow-hidden border border-slate-800 h-64 md:h-auto">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                </div>

                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tags.map((tag, idx) => (
                      <Badge key={idx} variant="secondary" className="bg-slate-800 text-slate-300 hover:bg-slate-700">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex gap-4 mt-6 pt-4 border-t border-slate-800">
                <a href={project.github} target="_blank" rel="noreferrer" className="flex-1">
                  <Button variant="outline" className="w-full gap-2 border-slate-700 hover:bg-slate-800 hover:text-white">
                    <FaGithub /> View Code
                  </Button>
                </a>
                <a href={project.demo} target="_blank" rel="noreferrer" className="flex-1">
                  <Button className="w-full gap-2">
                    <FaExternalLinkAlt /> Live Demo
                  </Button>
                </a>
              </div>

            </DialogContent>
          </Dialog>
        ))}
      </div>

    </section>
  );
};

export default Projects;