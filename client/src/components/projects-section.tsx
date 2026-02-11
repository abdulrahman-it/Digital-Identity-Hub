import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Badge } from "@/components/ui/badge";
import { Code2, Layers, Zap, Palette, Monitor, Globe } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.25, 0.1, 0.25, 1] },
  }),
};

const skills = [
  { name: "React", icon: Code2 },
  { name: "TypeScript", icon: Layers },
  { name: "Tailwind CSS", icon: Palette },
  { name: "Next.js", icon: Globe },
  { name: "Figma", icon: Monitor },
  { name: "Framer Motion", icon: Zap },
];

export default function ProjectsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="projects" className="py-28 sm:py-36 relative" ref={ref}>
      <div className="max-w-3xl mx-auto px-6 sm:px-8">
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
          className="text-2xl sm:text-3xl font-bold mb-6 leading-tight tracking-tight"
          data-testid="text-projects-title"
        >
          معرض الأعمال
        </motion.h2>

        <motion.p
          custom={0.2}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={fadeUp}
          className="text-muted-foreground text-base leading-relaxed mb-16 max-w-lg"
          data-testid="text-projects-description"
        >
          قريباً.. مشاريع جديدة قيد التنفيذ.
          <br />
          في الوقت الحالي، إليك المهارات التقنية التي أتقنها وأعمل بها يومياً.
        </motion.p>

        <motion.div
          custom={0.3}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={fadeUp}
        >
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                custom={0.3 + index * 0.05}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                variants={fadeUp}
              >
                <div
                  className="flex items-center gap-3 py-4 px-4 rounded-md border border-border/30 hover-elevate"
                  data-testid={`card-skill-${index}`}
                >
                  <skill.icon className="w-4 h-4 text-primary/60 flex-shrink-0" />
                  <span className="text-sm font-medium">{skill.name}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          custom={0.6}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={fadeUp}
          className="mt-12"
        >
          <div className="flex flex-wrap gap-2">
            {["HTML5", "CSS3", "JavaScript", "Git", "Responsive Design", "UI/UX"].map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs font-mono" data-testid={`badge-skill-${tag}`}>
                {tag}
              </Badge>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
