import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Palette, Monitor, Zap, ArrowUpLeft } from "lucide-react";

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
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-16">
          <div>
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
              className="text-2xl sm:text-3xl font-bold leading-tight tracking-tight"
              data-testid="text-services-title"
            >
              ما أقدمه
              <br />
              <span className="text-muted-foreground font-normal">بدقة واحترافية.</span>
            </motion.h2>
          </div>

          <motion.div
            custom={0.15}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={fadeUp}
          >
            <p className="text-sm text-muted-foreground/60 max-w-xs leading-relaxed">
              خدمات متخصصة في تطوير الواجهات الأمامية وتصميم تجارب المستخدم
            </p>
          </motion.div>
        </div>

        <div className="space-y-0">
          {services.map((service, index) => (
            <motion.div
              key={service.number}
              custom={0.2 + index * 0.1}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              variants={fadeUp}
            >
              <div
                className="group py-8 sm:py-10 border-t border-border/30 hover-elevate rounded-md cursor-default"
                data-testid={`card-service-${index}`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start gap-6">
                  <div className="flex items-center gap-4 sm:w-72 flex-shrink-0">
                    <span className="text-2xl font-bold text-border/40 font-mono leading-none">
                      {service.number}
                    </span>
                    <div className="flex items-center gap-3">
                      <service.icon className="w-5 h-5 text-primary/60" />
                      <div>
                        <div className="text-[10px] font-mono tracking-[0.15em] text-muted-foreground/40 uppercase mb-0.5">
                          {service.title}
                        </div>
                        <h3 className="text-base font-semibold">{service.titleAr}</h3>
                      </div>
                    </div>
                  </div>
                  <div className="flex-1 flex items-start gap-4">
                    <p className="text-sm text-muted-foreground leading-[1.9] flex-1">
                      {service.description}
                    </p>
                    <ArrowUpLeft className="w-4 h-4 text-border/40 group-hover:text-primary/40 transition-colors duration-300 flex-shrink-0 mt-1 hidden sm:block" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
          <motion.div
            custom={0.55}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={fadeUp}
          >
            <div className="border-t border-border/30" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
