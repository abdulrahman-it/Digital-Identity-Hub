import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Code2,
  Database,
  Layers,
  Globe,
  Smartphone,
  GitBranch,
} from "lucide-react";

const skillCategories = [
  {
    icon: Code2,
    title: "تطوير الواجهات الأمامية",
    color: "text-chart-1",
    bgColor: "bg-chart-1/10",
    skills: ["React", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    icon: Database,
    title: "بناء الأنظمة الخلفية",
    color: "text-chart-2",
    bgColor: "bg-chart-2/10",
    skills: ["Node.js", "Express", "Python", "PostgreSQL", "MongoDB", "REST APIs"],
  },
  {
    icon: Layers,
    title: "تصميم UI/UX",
    color: "text-chart-3",
    bgColor: "bg-chart-3/10",
    skills: ["Figma", "Adobe XD", "Responsive Design", "User Research", "Prototyping"],
  },
  {
    icon: Globe,
    title: "تقنيات الويب",
    color: "text-chart-4",
    bgColor: "bg-chart-4/10",
    skills: ["Git", "Docker", "CI/CD", "AWS", "Linux", "Nginx"],
  },
  {
    icon: Smartphone,
    title: "تطبيقات الجوال",
    color: "text-chart-5",
    bgColor: "bg-chart-5/10",
    skills: ["React Native", "Flutter", "Responsive Web Apps"],
  },
  {
    icon: GitBranch,
    title: "أدوات التطوير",
    color: "text-chart-1",
    bgColor: "bg-chart-1/10",
    skills: ["VS Code", "GitHub", "Postman", "Jira", "Webpack", "Vite"],
  },
];

export default function SkillsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-24 sm:py-32 relative" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4" data-testid="text-skills-title">المهارات التقنية</h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full mb-6" />
          <p className="text-muted-foreground max-w-xl mx-auto text-lg" data-testid="text-skills-description">
            مجموعة واسعة من المهارات والأدوات التقنية التي أتقنها
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 * index }}
            >
              <Card className="p-6 h-full hover-elevate" data-testid={`card-skill-${index}`}>
                <div className="flex items-center gap-3 mb-4">
                  <div className={`inline-flex items-center justify-center w-10 h-10 rounded-md ${category.bgColor}`}>
                    <category.icon className={`w-5 h-5 ${category.color}`} />
                  </div>
                  <h3 className="font-semibold text-base">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <Badge key={skill} variant="secondary" data-testid={`badge-skill-${skill}`}>
                      {skill}
                    </Badge>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
