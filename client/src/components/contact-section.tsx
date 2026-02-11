import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

const whatsappFormSchema = z.object({
  name: z.string().min(2, "يرجى إدخال اسمك"),
  message: z.string().min(5, "يرجى كتابة رسالتك"),
});

type WhatsappFormData = z.infer<typeof whatsappFormSchema>;

const contactInfo = [
  {
    icon: Mail,
    label: "البريد الإلكتروني",
    value: "abdurhmanweb@gmail.com",
    href: "mailto:abdurhmanweb@gmail.com",
  },
  {
    icon: MessageCircle,
    label: "واتساب",
    value: "+967 776721262",
    href: "https://wa.me/967776721262",
  },
  {
    icon: MapPin,
    label: "الموقع",
    value: "اليمن",
    href: null,
  },
];

const WHATSAPP_NUMBER = "967776721262";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.25, 0.1, 0.25, 1] },
  }),
};

export default function ContactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const { toast } = useToast();

  const form = useForm<WhatsappFormData>({
    resolver: zodResolver(whatsappFormSchema),
    defaultValues: {
      name: "",
      message: "",
    },
  });

  const onSubmit = (data: WhatsappFormData) => {
    const text = `مرحباً، أنا ${data.name}.\n\n${data.message}`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    form.reset();
    toast({
      title: "تم فتح واتساب",
      description: "سيتم فتح محادثة واتساب مباشرة مع رسالتك.",
    });
  };

  return (
    <section id="contact" className="py-28 sm:py-36 relative" ref={ref}>
      <div className="max-w-3xl mx-auto px-6 sm:px-8">
        <motion.div
          custom={0}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={fadeUp}
          className="mb-6"
        >
          <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground font-mono" data-testid="text-contact-label">
            تواصل
          </p>
        </motion.div>

        <motion.h2
          custom={0.1}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={fadeUp}
          className="text-2xl sm:text-3xl font-bold mb-6 leading-tight tracking-tight"
          data-testid="text-contact-title"
        >
          لنعمل معاً
          <br />
          <span className="text-muted-foreground font-normal">على مشروعك القادم.</span>
        </motion.h2>

        <motion.p
          custom={0.2}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={fadeUp}
          className="text-muted-foreground text-base leading-relaxed mb-12 max-w-lg"
          data-testid="text-contact-description"
        >
          لديك فكرة مشروع أو تحتاج لتطوير واجهة مستخدم احترافية؟
          أرسل رسالتك وسأتواصل معك في أقرب وقت.
        </motion.p>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
          <motion.div
            custom={0.25}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={fadeUp}
            className="lg:col-span-3 order-2 lg:order-1"
          >
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" data-testid="card-contact-form">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs tracking-wider uppercase text-muted-foreground">الاسم</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="اسمك الكامل"
                          {...field}
                          data-testid="input-name"
                        />
                      </FormControl>
                      <FormMessage data-testid="error-name" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs tracking-wider uppercase text-muted-foreground">الرسالة</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="أخبرني عن مشروعك..."
                          className="min-h-[140px] resize-none"
                          {...field}
                          data-testid="input-message"
                        />
                      </FormControl>
                      <FormMessage data-testid="error-message" />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  className="w-full sm:w-auto"
                  data-testid="button-submit-contact"
                >
                  <MessageCircle className="w-4 h-4 ml-2" />
                  إرسال عبر واتساب
                </Button>
              </form>
            </Form>
          </motion.div>

          <motion.div
            custom={0.3}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={fadeUp}
            className="lg:col-span-2 order-1 lg:order-2"
          >
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <div key={info.label} className="flex items-start gap-3" data-testid={`card-contact-info-${index}`}>
                  <info.icon className="w-4 h-4 text-muted-foreground/50 mt-0.5 flex-shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[11px] tracking-wider uppercase text-muted-foreground/60 mb-1">
                      {info.label}
                    </div>
                    {info.href ? (
                      <a
                        href={info.href}
                        target={info.href.startsWith("mailto:") ? undefined : "_blank"}
                        rel={info.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                        className="text-sm text-foreground transition-colors duration-200"
                        dir="ltr"
                        data-testid={`link-contact-${index}`}
                      >
                        {info.value}
                      </a>
                    ) : (
                      <div className="text-sm text-foreground">{info.value}</div>
                    )}
                  </div>
                </div>
              ))}

              <div className="pt-4">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                  <span className="text-xs text-muted-foreground/60" data-testid="card-availability">
                    متاح حالياً للعمل على مشاريع جديدة
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
