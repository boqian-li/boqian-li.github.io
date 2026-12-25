type PublicationVenue =
  | { status: "accepted"; conference: string }
  | { status: "arxiv" | "review" | "report"; conference?: never };

export type Publication = PublicationVenue & {
  year: string;
  title: string;
  authors: string;
  // Omit unavailable links, or use "" to show a pending resource.
  paperUrl?: string;
  paperLabel?: string;
  paperComingSoon?: boolean; // shows a non-clickable "arXiv (coming soon)" placeholder
  proceedingsUrl?: string;
  codeUrl?: string;
  bibtex?: string;
  projectUrl?: string;
  leaderboardUrl?: string;
  blog?: { title: string; url: string };
  tldr?: string;
  imageUrl?: string;
  imageHeight?: number; // Display height at 560px wide, defaults to 16:9.
  hoverImageUrl?: string;
  hoverVideoUrl?: string; // short muted mp4, loaded only on hover (much lighter than a GIF)
  videoUrl?: string;
  award?: string;
};


// Author role marks — kept identical to the CV and project pages.
//   * equal contribution   ◎ ordered by coin flip   ⚑ project lead   † corresponding author
const FLAG_SVG =
  '<svg viewBox="0 0 14 18" width="0.75em" height="0.95em" style="display:inline;vertical-align:baseline" role="img" aria-label="project lead"><path d="M3 16V2l9 3.2-9 3.2" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const COIN_SVG =
  '<svg viewBox="0 0 16 16" width="0.72em" height="0.72em" style="display:inline;vertical-align:baseline" role="img" aria-label="ordered by coin flip"><circle cx="8" cy="8" r="6.6" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="8" cy="8" r="3.5" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>';
const MARK = { equal: "*", coin: COIN_SVG, lead: FLAG_SVG, corr: "†" } as const;
const m = (...keys: (keyof typeof MARK)[]) =>
  `<sup style="font-size:0.8em">${keys.map((k) => `<span style="margin-left:0.12em">${MARK[k]}</span>`).join("")}</sup>`;

export const authorMarkLegend = [
  `${MARK.equal} Equal contribution`,
  `${MARK.coin} Ordered by coin flip`,
  `${MARK.lead} Project lead`,
  `${MARK.corr} Corresponding author`,
].join("&emsp;");

export const publicationData: Publication[] = [
  // Newest first.
  {
    year: "2026",
    status: "report",
    title: "WEDex: Can Frontier Models Control Two Dexterous Hands in the Real World?",
    authors: `<b>Boqian Li</b>${m("lead")}, Changhao&nbsp;Song, Jieyu&nbsp;Zhao, Haonan&nbsp;Chang, Jiawei&nbsp;Yang, Di&nbsp;Huang, Yue&nbsp;Wang, and WorldEngine&nbsp;Team.`,
    tldr: "A benchmark for agents controlling dexterous hands on real robots. The evaluation spans 7 frontier models and 33 everyday tasks, with 4,305 human-judged trials and a total time budget of 2,870 hours.",
    leaderboardUrl: "https://worldengine.ai/wedex/",
    blog: {
      title: "Dexterity at Dawn: The Middle Game of Intelligence",
      url: "https://worldengine.ai/wedex/analysis/",
    },
    paperLabel: "Technical Report",
    paperUrl: "https://arxiv.org/abs/2612.40532",
    codeUrl: "https://github.com/worldEngineDev/WEDex-Harness",
    imageUrl: "/images/opt/teaser-wedex-festive-robot.webp",
    imageHeight: 569,
    hoverVideoUrl: "/images/opt/teaser-wedex-knot.mp4",
  },
  {
    year: "2026",
    status: "review",
    title: "WE-Dream: Generalizable Humanoid World-Action Models with Latent-Action Pretraining and Routed Attention",
    authors: `<b>Boqian Li</b>${m("coin", "lead", "equal")}, Liang Heng${m("coin", "equal")}, Weiduo Yuan${m("equal")}, Hongyi Jing, Songlin Wei, Jionghao Wang, Xiawei Liu, Muchen Xu, Haoyi Lin, Henghui Bao, Haonan Chang, Di Huang, Yue Wang`,
    tldr: "Pretrained with latent actions on 10,000 hours of egocentric human video, this 16B humanoid world-action model generalizes to unseen skill combinations. Routed attention improves task success via mixed training and enables efficient action-only inference for 30 Hz whole-body control.",
    paperUrl: "https://arxiv.org/abs/2612.10741",
    codeUrl: "https://github.com/YueWangWE/WE-Dream",
    projectUrl: "https://yuewangwe.github.io/WE-Dream/",
    imageUrl: "/images/opt/teaser-wedream.webp",
    hoverVideoUrl: "/images/opt/teaser-wedream.mp4",
  },
  {
    year: "2026",
    status: "accepted",
    conference: "RSS",
    title: "Ψ0: An Open Foundation Model Towards Universal Humanoid Loco-Manipulation",
    authors: `Songlin Wei${m("equal")}, Hongyi Jing${m("equal")}, <b>Boqian Li</b>${m("equal")}, Zhenyu Zhao${m("equal")}, Jiageng Mao, Zhenhao Ni, Sicheng He, Jie Liu, Xiawei Liu, Kaidi Kang, Sheng Zang, Weiduo&nbsp;Yuan, Marco Pavone, Di Huang, Yue Wang${m("corr")}`,
    paperUrl: "https://arxiv.org/abs/2603.12263",
    proceedingsUrl: "https://www.roboticsproceedings.org/rss22/p021.html",
    tldr: "An open vision-language-action (VLA) model for humanoid loco-manipulation.",
    codeUrl: "https://github.com/physical-superintelligence-lab/Psi0",
    projectUrl: "https://psi-lab.ai/Psi0/",
    award: "🏆 Oral, Best Paper Award (3D‑LLM/VLA Workshop, CVPR 2026)",
    imageUrl: "/images/opt/teaser-psi0.webp",
    hoverVideoUrl: "/images/opt/teaser-psi0.mp4",
  },
  {
    year: "2026",
    status: "accepted",
    conference: "ECCV",
    title: "ETCH-X: Robustify Expressive Body Fitting to Clothed Humans with Composable Datasets",
    authors: `Xiaoben Li, Jingyi Wu, Zeyu Cai, Siyuan Yu, <b>Boqian Li</b>, Yuliang Xiu${m("corr")}`,
    paperUrl: "https://arxiv.org/abs/2604.08548",
    proceedingsUrl: "https://doi.org/10.1007/978-3-032-37029-7_26",
    tldr: "Disentangled undressing and dense fitting for scalable training, enabling expressive SMPL-X fitting to partial scans.",
    codeUrl: "https://github.com/XiaobenLi00/ETCH-X",
    projectUrl: "https://xiaobenli00.github.io/ETCH-X/",
    imageUrl: "/images/opt/teaser-etch-x.webp",
    hoverVideoUrl: "/images/opt/teaser-etch-x.mp4",
  },
  {
    year: "2026",
    status: "accepted",
    conference: "ICLR",
    title: "UP2You: Fast Reconstruction of Yourself from Unconstrained Photo Collections",
    authors: `Zeyu Cai, Ziyang Li, Xiaoben Li, <b>Boqian Li</b>, Zeyu Wang, Zhenyu Zhang${m("corr")}, Yuliang Xiu${m("corr")}`,
    paperUrl: "https://arxiv.org/abs/2509.24817",
    proceedingsUrl: "https://proceedings.iclr.cc/paper_files/paper/2026/hash/63fa7efdd3bcf944a4bd6e0ff6a50041-Abstract-Conference.html",
    codeUrl: "https://github.com/zcai0612/UP2You",
    projectUrl: "https://zcai0612.github.io/UP2You/",
    //bibtex: "https://arxiv.org/abs/2409.15476.bib",
    tldr: "3D avatar reconstruction from unconstrained photo collections.",
    imageUrl:
      "/images/opt/teaser-up2you.webp",
    hoverVideoUrl: "/images/opt/teaser-up2you.mp4",
    // award: "🏆 Best Paper Award",
    // if you have an image in public/images, you can use it like this:
    // imageUrl: "/images/publication-image.jpg"
  },
  {
    year: "2025",
    status: "accepted",
    conference: "ICCV",
    title: "ETCH: Generalizing Body Fitting to Clothed Humans via Equivariant Tightness",
    authors: `<b>Boqian Li</b>, Haiwen Feng${m("lead")}, Zeyu Cai, Michael&nbsp;J.&nbsp;Black, Yuliang Xiu${m("corr")}`,
    paperUrl: "https://arxiv.org/abs/2503.10624",
    proceedingsUrl: "https://openaccess.thecvf.com/content/ICCV2025/html/Li_ETCH_Generalizing_Body_Fitting_to_Clothed_Humans_via_Equivariant_Tightness_ICCV_2025_paper.html",
    tldr: "Clothed human body fitting via equivariant tightness vectors and sparse markers.",
    codeUrl: "https://github.com/boqian-li/ETCH",
    award: "⭐ Highlight Paper (Top 2.3%)",
    projectUrl: "https://boqian-li.github.io/ETCH/",
    imageUrl: "/images/opt/teaser-etch.webp",
    hoverVideoUrl: "/images/opt/teaser-etch.mp4",
  },
  {
    year: "2025",
    status: "accepted",
    conference: "3DV",
    title: "GarmentDreamer: 3DGS Guided Garment Synthesis with Diverse Geometry and Texture Details",
    authors: `<b>Boqian Li</b>${m("equal")}, Xuan Li${m("equal")}, Ying Jiang${m("equal")}, Tianyi Xie, Feng Gao, Huamin&nbsp;Wang, Yin Yang, Chenfanfu Jiang`,
    paperUrl: "https://arxiv.org/abs/2405.12420",
    proceedingsUrl: "https://doi.org/10.1109/3DV66043.2025.00134",
    codeUrl: "https://github.com/boqian-li/GarmentDreamer",
    projectUrl: "https://xuan-li.github.io/GarmentDreamerDemo/",
    //bibtex: "https://arxiv.org/abs/2409.15476.bib",
    tldr: "Template-based 3D garment synthesis guided by consistent 3DGS reference.",
    imageUrl:
      "/images/opt/teaser-garmentdreamer.webp",
    hoverVideoUrl: "/images/opt/teaser-garmentdreamer.mp4",
    // award: "🏆 Best Paper Award",
    // if you have an image in public/images, you can use it like this:
    // imageUrl: "/images/publication-image.jpg"
  },
];
