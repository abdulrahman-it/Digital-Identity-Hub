import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.25, 0.1, 0.25, 1] },
  }),
};

const values = [
  { label: "شغف بالتميز" },
  { label: "دقة في التنفيذ" },
  { label: "أفضل تجربة مستخدم" },
];

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="py-28 sm:py-36 relative" ref={ref}>
      <div className="max-w-3xl mx-auto px-6 sm:px-8">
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
          className="space-y-5 mb-16"
        >
          <p className="text-muted-foreground leading-[1.8] text-base" data-testid="text-about-description">
            أنا عبد الرحمن الأصبحي، مصمم ومطور واجهات أمامية واعد، أسعى لتحويل التحديات البرمجية
            إلى حلول بصرية مذهلة. أؤمن بأن التصميم الجيد يكمن في التفاصيل الدقيقة — المسافات
            المحسوبة بعناية، المحاذاة المثالية، والانتقالات السلسة التي تجعل كل تفاعل يبدو طبيعياً.
          </p>
          <p className="text-muted-foreground leading-[1.8] text-base">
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
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            {values.map((item, index) => (
              <div key={item.label} className="flex items-center gap-4 sm:gap-6">
                <span className="text-sm text-foreground font-medium" data-testid={`text-value-${index}`}>
                  {item.label}
                </span>
                {index < values.length - 1 && (
                  <span className="text-border/60">·</span>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          custom={0.45}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={fadeUp}
          className="mt-16"
        >
          <div className="h-px bg-border/50" />
        </motion.div>
      </div>
    </section>
  );
}
