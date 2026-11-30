export const profile = {
  name: "Vu Duong Phuoc",
  email: "phuocvu@gmail.com",
  phone: "0987654321",
  avatar: "/avatar.png",
  universityKey: "home_university_name",
  majorKey: "home_major_name",
};

export const skillGroups = [
  {
    labelKey: "home_frontend",
    skills: ["HTML", "CSS", "SCSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "Redux"],
  },
  {
    labelKey: "home_backend",
    skills: ["Node.js", "Express.js"],
  },
  {
    labelKey: "home_database",
    skills: ["MongoDB"],
  },
  {
    labelKey: "home_tools",
    skills: ["Git", "Figma"],
  },
] as const;
