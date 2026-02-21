export const portfolioConfig = {
  personalInfo: {
    name: "Havva Aydemir",
    title: "Grafik Tasarımcı",
    bio: "Hayranlık uyandıran işler üretmek için değil, hissettiren tasarımlar yapmak için buradayım.Her pikselde estetik, her projede anlam ve her detayda özgünlük ararım.",
    profileImage:
      "https://images.unsplash.com/photo-1639735496081-070ab0501545?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", // Örnek görsel
    email: "havvapembe04@gmail.com",
    location: "İstanbul, Türkiye",
  },
  socialLinks: [
    { name: "GitHub", url: "https://github.com", icon: "Github" },
    { name: "LinkedIn", url: "https://linkedin.com", icon: "Linkedin" },
    { name: "Twitter", url: "https://twitter.com", icon: "X" },
  ],
  skills: [
    { name: "Photoshop", icon: "Zap" },
    { name: "Illustrator", icon: "Layers" },
    { name: "InDesign", icon: "Palette" },
    { name: "CorelDRAW", icon: "Code" },
    { name: "Premiere Pro", icon: "Move" },
    { name: "After Effects", icon: "Server" },
  ],
  projects: [
    {
      title: "EcoTrack",
      description:
        "Karbon ayak izinizi takip etmenizi ve azaltmanızı sağlayan oyunlaştırılmış bir mobil uygulama.",
      image:
        "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=500&auto=format&fit=crop&q=60",
      githubUrl: "https://github.com",
      demoUrl: "https://example.com",
      tags: ["React Native", "Firebase", "Node.js"],
    },
    {
      title: "Zenith Dashboard",
      description:
        "Gerçek zamanlı işbirliği araçlarına sahip minimalist bir proje yönetim paneli.",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&auto=format&fit=crop&q=60",
      githubUrl: "https://github.com",
      demoUrl: "https://example.com",
      tags: ["Next.js", "PostgreSQL", "Tailwind CSS"],
    },
    {
      title: "Nebula UI Kit",
      description:
        "Modern web uygulamaları için cam morfizmi (glassmorphism) temelli bir arayüz kiti.",
      image:
        "https://images.unsplash.com/photo-1550439062-609e1531270e?w=500&auto=format&fit=crop&q=60",
      githubUrl: "https://github.com",
      demoUrl: "https://example.com",
      tags: ["React", "TypeScript", "CSS Modules"],
    },
  ],
  theme: {
    primaryColor: "#009aff", // Mavi
    fontFamily: "Inter, sans-serif",
  },
};

export type PortfolioConfig = typeof portfolioConfig;
