import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Palette, Server, Zap } from "lucide-react";
import { Card } from "@/components/ui/card";

const highlights = [
  {
    icon: Code2,
    title: "تطوير Frontend",
    description: "بناء واجهات مستخدم تفاعلية وسريعة الاستجابة",
  },
  {
    icon: Server,
    title: "تطوير Backend",
    description: "بناء أنظمة خلفية قوية وقابلة للتوسع",
  },
  {
    icon: Palette,
    title: "تصميم UI/UX",
    description: "تصميم تجارب مستخدم بديهية وجذابة",
  },
  {
    icon: Zap,
    title: "أداء عالي",
    description: "تحسين الأداء وسرعة التحميل",
  },
];

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 sm:py-32 relative" ref={ref}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4" data-testid="text-about-title">من أنا</h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full mb-6" />
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed" data-testid="text-about-description">
            أنا عبد الرحمن الأصبحي، مطور ويب شامل (Full-Stack Developer) شغوف
            بتحويل الأفكار إلى حلول رقمية عصرية. أمتلك خبرة في تطوير تطبيقات
            الويب من الواجهة الأمامية إلى الأنظمة الخلفية، مع التركيز على تقديم
            تجربة مستخدم سلسة وتصميم جذاب.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {highlights.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
            >
              <Card className="p-6 h-full text-center glass hover-elevate" data-testid={`card-highlight-${index}`}>
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-md bg-primary/10 text-primary mb-4">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-base mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16"
        >
          <Card className="p-6 sm:p-8 glass" data-testid="card-about-detail">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-1" data-testid="text-stat-years">+3</div>
                <div className="text-sm text-muted-foreground">سنوات خبرة</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-1" data-testid="text-stat-projects">+20</div>
                <div className="text-sm text-muted-foreground">مشروع منجز</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-1" data-testid="text-stat-clients">+15</div>
                <div className="text-sm text-muted-foreground">عميل سعيد</div>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
