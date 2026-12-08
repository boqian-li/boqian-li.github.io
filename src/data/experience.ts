export interface Experience {
  date: string;
  title: string;
  company: string;
  description?: string;
  advisor?: string; // plain-text fallback
  advisors?: { name: string; url?: string }[];
  manager?: string;
  companyUrl?: string;
  companyLinks?: { name: string; url?: string }[]; // joined with " & ", used instead of company when set
  logos?: string[]; // square institution icons under /public/images/logos
}

export const experienceData: Experience[] = [
  {
    date: "Mar 2026 - Present",
    title: "Research Intern",
    company: "WorldEngine AI",
    companyUrl: "https://worldengine.ai/",
    logos: ["/images/logos/worldengine.png"],
    description:
      "Focus on agentic robotics and generalizable humanoid world-action models (WAM).",
  },
  {
    date: "Oct 2025 - Jan 2026",
    title: "Research Intern",
    company: "PSI Lab, University of Southern California",
    logos: ["/images/logos/usc.png"],
    description:
      "Focus on vision-language-action (VLA) models for humanoid loco-manipulation and real-time action chunking.",
    advisors: [{ name: "Prof. Yue Wang", url: "https://yuewang.xyz/" }],
    companyUrl: "https://psi-lab.ai/",
  },
  {
    date: "Jul 2025 - Oct 2025",
    title: "Research Intern",
    company: "The University of Texas at Austin",
    companyUrl: "https://www.cs.utexas.edu/~huangqx/group.html",
    logos: ["/images/logos/utexas.png"],
    description: 
      "Focus on leveraging video model priors for 3D human motion generation.",
    advisors: [
      { name: "Prof. Qixing Huang", url: "https://www.cs.utexas.edu/~huangqx/" },
      { name: "Prof. Georgios Pavlakos", url: "https://geopavlakos.github.io/" },
    ]
  },
  {
    date: "Jul 2024 - May 2025",
    title: "Research Intern",
    company: "Endless AI Lab, Westlake University",
    logos: ["/images/logos/westlake.png"],
    description:
      "Focus on 3D human pose and shape estimation and representation.",
    advisors: [{ name: "Prof. Yuliang Xiu", url: "https://xiuyuliang.cn/" }],
    companyUrl: "http://endless.do/",
  },
  {
    date: "Nov 2023 - May 2024",
    title: "Research Intern",
    company: "UCLA & University of Utah",
    companyLinks: [
      { name: "UCLA", url: "https://www.math.ucla.edu/aivc/" },
      { name: "University of Utah", url: "https://graphics.cs.utah.edu/" },
    ],
    logos: ["/images/logos/ucla.png", "/images/logos/utah.png"],
    description:
      "Focus on 3D garment synthesis and diffusion-based generative models.",
    advisors: [
      { name: "Prof. Chenfanfu Jiang", url: "https://www.math.ucla.edu/~cffjiang/index.html" },
      { name: "Prof. Yin Yang", url: "https://yangzzzy.github.io/" },
    ],
    // companyUrl: "https://www.math.ucla.edu/aivc/",
  },
  // {
  //   date: "Summer 2022",
  //   title: "Research Intern",
  //   company: "Google Research",
  //   description:
  //     "Worked on improving robustness of large language models to distribution shifts",
  //   manager: "Elise Brown",
  //   companyUrl: "https://google.com",
  // },
];
