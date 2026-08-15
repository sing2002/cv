export const profile = {
  name: "Souksavanh Xayyavong",
  role: "Full Stack Developer",
  location: "Vientiane, Lao PDR",
  email: "souksavanh@example.com",
  phone: "+856 20 5479 7353",
};

export const strengths = [
  "React.js & Next.js",
  "Node.js & Express.js",
  "MySQL & TypeORM",
];

export const education = [
  "B.S. in Computer Science",
  "Certificate in Web Development",
];

export const experience = [
  "Freelance Full Stack Developer",
  "Personal & Open Source Projects",
];

export const hobbies = [
  "Coding side projects",
  "Reading tech blogs",
  "Gaming",
  "Photography",
];

export const about = {
  paragraphs: [
    "I work as a freelance Full Stack Developer, building projects end to end — from database design with MySQL and TypeORM to APIs in Node.js and Express, through to responsive interfaces in React.js and Next.js.",
    "Add a second paragraph here — a bit more about your story, what drew you to development, or what you're working on right now.",
  ],
  cvHref: "/resume.pdf",
};

export type Stat = {
  value: string;
  label: string;
  color: string;
};

export const stats: Stat[] = [
  { value: "—", label: "Years Experience", color: "#2563eb" },
  { value: "—", label: "Projects Completed", color: "#f59e0b" },
  { value: "—", label: "Happy Clients", color: "#22c55e" },
  { value: "—", label: "Tech Stacks", color: "#2563eb" },
];
