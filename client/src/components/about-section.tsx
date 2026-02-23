import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Sparkles, Target, Heart } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.25, 0.1, 0.25, 1] },
  }),
};

const values = [
  { label: "شغف بالتميز", icon: Sparkles },
  { label: "دقة في التنفيذ", icon: Target },
  { label: "أفضل تجربة مستخدم", icon: Heart },
];

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="py-28 sm:py-36 relative" ref={ref}>
      <div className="max-w-3xl mx-auto px-6 sm:px-8">
        <div className="flex gap-8 sm:gap-12">
          <motion.div
            custom={0}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={fadeUp}
            className="hidden sm:flex flex-col items-center pt-2"
          >
            <div className="w-px h-full bg-gradient-to-b from-primary/40 via-border/30 to-transparent min-h-[200px]" />
          </motion.div>

          <div className="flex-1">
            <motion.div
              custom={0}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              variants={fadeUp}
              className="mb-6"
            >
              <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground font-mono" data-testid="text-about-label">
                من أنا
              </p>
            </motion.div>

            <motion.h2
              custom={0.1}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              variants={fadeUp}
              className="text-2xl sm:text-3xl font-bold mb-8 leading-tight tracking-tight"
              data-testid="text-about-title"
            >
              مطور واجهات أمامية
              <br />
              <span className="text-muted-foreground font-normal">يهتم بأدق التفاصيل.</span>
            </motion.h2>

            <motion.div
              custom={0.2}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              variants={fadeUp}
              className="space-y-5 mb-14"
            >
              <p className="text-muted-foreground leading-[1.9] text-[15px]" data-testid="text-about-description">
                أنا عبد الرحمن الأصبحي، مصمم ومطور واجهات أمامية واعد، أسعى لتحويل التحديات البرمجية
                إلى حلول بصرية مذهلة. أؤمن بأن التصميم الجيد يكمن في التفاصيل الدقيقة — المسافات
                المحسوبة بعناية، المحاذاة المثالية، والانتقالات السلسة التي تجعل كل تفاعل يبدو طبيعياً.
              </p>
              <p className="text-muted-foreground leading-[1.9] text-[15px]">
                أركز على كتابة كود نظيف ومنظم، وأطمح لتقديم تجارب مستخدم مدروسة
                تجمع بين الأداء العالي والجمال البصري في كل مشروع أعمل عليه.
              </p>
            </motion.div>

            <motion.div
              custom={0.35}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              variants={fadeUp}
            >
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {values.map((item, index) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-3 py-3 px-4 rounded-md border border-border/20 bg-card/30"
                    data-testid={`text-value-${index}`}
                  >
                    <item.icon className="w-4 h-4 text-primary/50 flex-shrink-0" />
                    <span className="text-sm text-foreground/90 font-medium">{item.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div
          custom={0.5}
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
