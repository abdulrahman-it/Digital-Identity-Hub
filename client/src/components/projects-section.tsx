import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Badge } from "@/components/ui/badge";
import { Code2, Layers, Zap, Palette, Monitor, Globe, Braces, GitBranch, Smartphone, PenTool } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.25, 0.1, 0.25, 1] },
  }),
};

const primarySkills = [
  { name: "React", icon: Code2, level: "متقدم" },
  { name: "TypeScript", icon: Layers, level: "متقدم" },
  { name: "Tailwind CSS", icon: Palette, level: "متقدم" },
  { name: "Next.js", icon: Globe, level: "متوسط" },
  { name: "Figma", icon: Monitor, level: "متقدم" },
  { name: "Framer Motion", icon: Zap, level: "متقدم" },
];

const secondarySkills = [
  { name: "HTML5", icon: Braces },
  { name: "CSS3", icon: PenTool },
  { name: "JavaScript", icon: Code2 },
  { name: "Git", icon: GitBranch },
  { name: "Responsive Design", icon: Smartphone },
  { name: "UI/UX", icon: PenTool },
];

export default function ProjectsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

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
            المشاريع والمهارات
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
          className="text-muted-foreground text-[15px] leading-relaxed mb-16 max-w-lg"
          data-testid="text-projects-description"
        >
          قريباً.. مشاريع جديدة قيد التنفيذ.
          <br />
          في الوقت الحالي، إليك المهارات التقنية التي أتقنها وأعمل بها يومياً.
        </motion.p>

        <motion.div
          custom={0.25}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={fadeUp}
          className="mb-6"
        >
          <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground/50 font-mono mb-4">
            التقنيات الأساسية
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-12">
          {primarySkills.map((skill, index) => (
            <motion.div
              key={skill.name}
              custom={0.3 + index * 0.05}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              variants={fadeUp}
            >
              <div
                className="skill-card-gradient flex items-center gap-3 py-4 px-5 rounded-md border border-border/20 bg-card/20 hover-elevate cursor-default"
                data-testid={`card-skill-${index}`}
              >
                <skill.icon className="w-4 h-4 text-primary/50 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <span className="text-sm font-medium block">{skill.name}</span>
                  <span className="text-[10px] text-muted-foreground/40 font-mono">{skill.level}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          custom={0.6}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={fadeUp}
        >
          <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground/50 font-mono mb-4">
            مهارات إضافية
          </p>
          <div className="flex flex-wrap gap-2">
            {secondarySkills.map((skill) => (
              <Badge
                key={skill.name}
                variant="secondary"
                className="text-xs font-mono gap-1.5 py-1.5 px-3 bg-card/30 border border-border/15"
                data-testid={`badge-skill-${skill.name}`}
              >
                <skill.icon className="w-3 h-3 text-muted-foreground/40" />
                {skill.name}
              </Badge>
            ))}
          </div>
        </motion.div>

        <motion.div
          custom={0.75}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={fadeUp}
          className="mt-20"
        >
          <div className="section-line" />
        </motion.div>
      </div>
    </section>
  );
}
