import { ProjectItem } from "@/types/project";

export const projects: ProjectItem[] = [
  {
    id: "bio-link",
    title: "Bio Link App",
    descriptionKey: "project_bio_description",
    tools: ["Next.js", "TypeScript", "SCSS"],
    link: "https://myselfbio.vercel.app/",
    source: "https://github.com/vuduongphuoc209/Bio_Link",
  },
  {
    id: "ecommerce",
    title: "Ecommerce Shop",
    descriptionKey: "project_shop_description",
    tools: ["React", "Node.js", "Express", "MongoDB", "SCSS", "JWT"],
    link: "https://shop-client-ruddy.vercel.app",
  },
  {
    id: "social",
    title: "Social Media",
    descriptionKey: "project_social_description",
    tools: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "Clerk", "Inngest"],
    link: "https://social-client-peach.vercel.app",
  },
];
