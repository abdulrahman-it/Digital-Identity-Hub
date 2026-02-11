import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { Project } from "@shared/schema";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.25, 0.1, 0.25, 1] },
  }),
};

export default function ProjectsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const { data: projects, isLoading } = useQuery<Project[]>({
    queryKey: ["/api/projects"],
  });

  return (
    <section id="projects" className="py-28 sm:py-36 relative" ref={ref}>
      <div className="max-w-4xl mx-auto px-6 sm:px-8">
        <motion.div
          custom={0}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={fadeUp}
          className="mb-6"
        >
          <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground font-mono" data-testid="text-projects-label">
            المشاريع
          </p>
        </motion.div>

        <motion.h2
          custom={0.1}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={fadeUp}
          className="text-2xl sm:text-3xl font-bold mb-16 leading-tight tracking-tight"
          data-testid="text-projects-title"
        >
          أعمال مختارة
          <br />
          <span className="text-muted-foreground font-normal">تعكس الاهتمام بالتفاصيل.</span>
        </motion.h2>

        {isLoading ? (
          <div className="space-y-12">
            {[0, 1].map((i) => (
              <div key={i} className="animate-pulse">
                <div className="h-56 sm:h-72 bg-card rounded-md mb-6" />
                <div className="h-5 bg-card rounded w-1/3 mb-3" />
                <div className="h-4 bg-card rounded w-2/3" />
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-20">
            {projects?.map((project, index) => (
              <motion.div
                key={project.id}
                custom={0.15 + index * 0.1}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                variants={fadeUp}
                data-testid={`card-project-${project.id}`}
              >
                <div className="group">
                  <div className="relative overflow-hidden rounded-md mb-6 bg-card">
                    <img
                      src={project.image}
                      alt={project.titleAr}
                      className="w-full h-56 sm:h-72 object-cover opacity-90 transition-opacity duration-500 group-hover:opacity-100"
                      loading="lazy"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-semibold mb-2" data-testid={`text-project-title-${project.id}`}>
                        {project.titleAr}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-4 max-w-lg" data-testid={`text-project-desc-${project.id}`}>
                        {project.descriptionAr}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs font-mono">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 flex-shrink-0">
                      {project.link && (
                        <Button size="sm" variant="outline" asChild>
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-testid={`link-project-live-${project.id}`}
                          >
                            <ExternalLink className="w-3.5 h-3.5 ml-1.5" />
                            معاينة
                          </a>
                        </Button>
                      )}
                      {project.github && (
                        <Button size="sm" variant="ghost" asChild>
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-testid={`link-project-github-${project.id}`}
                          >
                            <Github className="w-3.5 h-3.5 ml-1.5" />
                            الكود
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
