import { storage } from "./storage";

const seedProjects = [
  {
    title: "E-Commerce Platform",
    titleAr: "منصة تجارة إلكترونية",
    description: "A full-featured e-commerce platform with product management, shopping cart, and payment processing",
    descriptionAr: "منصة تجارة إلكترونية متكاملة مع إدارة المنتجات وسلة التسوق ومعالجة المدفوعات، مبنية بتقنيات حديثة لتقديم تجربة تسوق سلسة",
    image: "/images/project-ecommerce.png",
    tags: ["React", "Node.js", "PostgreSQL", "Stripe"],
    link: "#",
    github: "#",
    featured: "true",
  },
  {
    title: "Learning Management System",
    titleAr: "نظام إدارة التعلم",
    description: "An educational platform for online courses with progress tracking and interactive content",
    descriptionAr: "منصة تعليمية لإدارة الدورات التدريبية عبر الإنترنت مع تتبع التقدم والمحتوى التفاعلي وشهادات الإنجاز",
    image: "/images/project-lms.png",
    tags: ["Next.js", "TypeScript", "MongoDB", "Tailwind"],
    link: "#",
    github: "#",
    featured: "true",
  },
  {
    title: "Task Management App",
    titleAr: "تطبيق إدارة المهام",
    description: "A collaborative task management application with kanban boards and team features",
    descriptionAr: "تطبيق تعاوني لإدارة المهام والمشاريع مع لوحات كانبان وميزات الفريق والتنبيهات الذكية",
    image: "/images/project-taskmanager.png",
    tags: ["React", "Express", "Socket.io", "Redis"],
    link: "#",
    github: "#",
    featured: "false",
  },
  {
    title: "Real Estate Listing",
    titleAr: "منصة عقارات",
    description: "A real estate platform with property listings, search filters, and map integration",
    descriptionAr: "منصة عقارية مع قوائم العقارات وفلاتر البحث المتقدمة وتكامل الخرائط التفاعلية",
    image: "/images/project-realestate.png",
    tags: ["Vue.js", "Python", "PostgreSQL", "Mapbox"],
    link: "#",
    github: null,
    featured: "false",
  },
];

export async function seedDatabase() {
  try {
    const count = await storage.getProjectCount();
    if (count === 0) {
      for (const project of seedProjects) {
        await storage.createProject(project);
      }
      console.log("Database seeded with sample projects");
    }
  } catch (error) {
    console.error("Error seeding database:", error);
  }
}
