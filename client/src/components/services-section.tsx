import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Palette, Monitor, Zap } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.25, 0.1, 0.25, 1] },
  }),
};

const services = [
  {
    icon: Palette,
    number: "01",
    title: "Creative Design",
    titleAr: "تصميم إبداعي",
    description:
      "تصميم واجهات مستخدم أنيقة وعصرية مع التركيز على التفاصيل الدقيقة، الطباعة النظيفة، وتناسق المسافات لتقديم تجربة بصرية فاخرة.",
  },
  {
    icon: Monitor,
    number: "02",
    title: "Responsive Development",
    titleAr: "تطوير متجاوب",
    description:
      "بناء مواقع ويب متجاوبة بالكامل باستخدام أحدث التقنيات، مع ضمان تجربة مستخدم سلسة على جميع الأجهزة والشاشات.",
  },
  {
    icon: Zap,
    number: "03",
    title: "Performance Optimization",
    titleAr: "تحسين الأداء",
    description:
      "تحسين سرعة التحميل والأداء العام من خلال تقنيات متقدمة في تحسين الكود، الصور، وبنية التطبيق لتقديم تجربة سريعة وسلسة.",
  },
];

export default function ServicesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="services" className="py-28 sm:py-36 relative" ref={ref}>
      <div className="max-w-4xl mx-auto px-6 sm:px-8">
        <motion.div
          custom={0}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={fadeUp}
          className="mb-6"
        >
          <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground font-mono" data-testid="text-services-label">
            الخدمات
          </p>
        </motion.div>

        <motion.h2
          custom={0.1}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={fadeUp}
          className="text-2xl sm:text-3xl font-bold mb-16 leading-tight tracking-tight"
          data-testid="text-services-title"
        >
          ما أقدمه
          <br />
          <span className="text-muted-foreground font-normal">بدقة واحترافية.</span>
        </motion.h2>

        <div className="space-y-0">
          {services.map((service, index) => (
            <motion.div
              key={service.number}
              custom={0.15 + index * 0.1}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              variants={fadeUp}
            >
              <div
                className="group py-8 sm:py-10 border-t border-border/40 hover-elevate rounded-md"
                data-testid={`card-service-${index}`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start gap-6">
                  <div className="flex items-center gap-4 sm:w-64 flex-shrink-0">
                    <span className="text-xs font-mono text-muted-foreground/50">
                      {service.number}
                    </span>
                    <service.icon className="w-5 h-5 text-primary/70" />
                    <div>
                      <div className="text-[11px] font-mono tracking-wider text-muted-foreground/60 uppercase mb-0.5">
                        {service.title}
                      </div>
                      <h3 className="text-base font-semibold">{service.titleAr}</h3>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground leading-[1.8] flex-1">
                    {service.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
          <motion.div
            custom={0.5}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={fadeUp}
          >
            <div className="border-t border-border/40" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
