import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MapPin, MessageCircle, Send } from "lucide-react";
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
    title: "البريد الإلكتروني",
    value: "abdurhmanweb@gmail.com",
    href: "mailto:abdurhmanweb@gmail.com",
  },
  {
    icon: MessageCircle,
    title: "واتساب",
    value: "+967 776721262",
    href: "https://wa.me/967776721262",
  },
  {
    icon: MapPin,
    title: "الموقع",
    value: "اليمن",
    href: null,
  },
];

const WHATSAPP_NUMBER = "967776721262";

export default function ContactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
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
    <section id="contact" className="py-24 sm:py-32 relative" ref={ref}>
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4" data-testid="text-contact-title">
            تواصل معي
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full mb-6" />
          <p className="text-muted-foreground max-w-xl mx-auto text-lg" data-testid="text-contact-description">
            لديك فكرة مشروع؟ دعنا نتحدث ونحولها إلى واقع
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2 space-y-4"
          >
            {contactInfo.map((info, index) => (
              <Card key={info.title} className="p-5 glass hover-elevate" data-testid={`card-contact-info-${index}`}>
                <div className="flex items-center gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center">
                    <info.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-muted-foreground mb-0.5">{info.title}</div>
                    {info.href ? (
                      <a
                        href={info.href}
                        target={info.href.startsWith("mailto:") ? undefined : "_blank"}
                        rel={info.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                        className="text-sm font-medium text-foreground transition-colors duration-200"
                        dir="ltr"
                        data-testid={`link-contact-${index}`}
                      >
                        {info.value}
                      </a>
                    ) : (
                      <div className="text-sm font-medium text-foreground">{info.value}</div>
                    )}
                  </div>
                </div>
              </Card>
            ))}

            <Card className="p-5 glass" data-testid="card-availability">
              <div className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
                <span className="text-sm text-muted-foreground">
                  متاح حالياً للعمل على مشاريع جديدة
                </span>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-3"
          >
            <Card className="p-6 sm:p-8 glass" data-testid="card-contact-form">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>الاسم</FormLabel>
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
                          <FormLabel>الرسالة</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="اكتب رسالتك هنا..."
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
                      className="w-full"
                      data-testid="button-submit-contact"
                    >
                      <span className="flex items-center gap-2">
                        <MessageCircle className="w-4 h-4" />
                        إرسال عبر واتساب
                      </span>
                    </Button>
                  </form>
                </Form>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
