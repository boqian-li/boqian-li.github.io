export interface AboutMe {
  name: string;
  title: string;
  institution: string;
  description: string;
  email: string;
  imageUrl?: string;
  blogUrl?: string;
  cvUrl?: string;
  googleScholarUrl?: string;
  twitterUsername?: string;
  githubUsername?: string;
  linkedinUsername?: string;
  funDescription?: string; // Gets placed in the left sidebar
  secretDescription?: string; // Gets placed in the bottom
  altName?: string;
  tagline?: string; // one line of research interests under the name
  institutionUrl?: string;
}

export const aboutMe: AboutMe = {
  name: "Boqian Li",
  altName: "李博谦",
  tagline: "Intelligent, Dexterous & Functional Robot Systems",
  title: "", // left empty for now; the title/institution line is hidden when empty
  institution: "Huazhong University of Science and Technology (HUST)",
  // Note that links work in the description
  description:
    "<p>I am an incoming CS PhD student at <a href='https://psi-lab.ai/'>PSI Lab</a>, USC, advised by Prof. <a href='https://yuewang.xyz/'>Yue Wang</a>, and currently a research intern at <a href='https://worldengine.ai/'>WorldEngine AI</a>. My goal is to build robot systems equipped with the intelligence to perceive and reason (arguably the easy part these days), the dexterity to act, and the craft to make use of the world.</p> \
    <p>Before that, I was a research intern at <a href='https://psi-lab.ai/'>PSI Lab</a>, building vision-language-action (VLA) models for humanoid loco-manipulation. Earlier, I worked on 3D humans and garments: human motion generation with Prof. <a href='https://www.cs.utexas.edu/~huangqx/'>Qixing Huang</a> and Prof. <a href='https://geopavlakos.github.io/'>Georgios Pavlakos</a> at <a href='https://www.cs.utexas.edu/~huangqx/group.html'>UT Austin</a>, human pose and shape estimation with Prof. <a href='https://xiuyuliang.cn/'>Yuliang Xiu</a> at <a href='http://endless.do/'>Endless AI Lab</a> (Westlake University), and garment generation with Prof. <a href='https://www.math.ucla.edu/~cffjiang/index.html'>Chenfanfu Jiang</a> and Prof. <a href='https://yangzzzy.github.io/'>Yin Yang</a> at <a href='https://www.math.ucla.edu/aivc/'>UCLA</a> and the <a href='https://graphics.cs.utah.edu/'>University of Utah</a>. I received my B.Eng. from <a href='https://english.hust.edu.cn/'>Huazhong University of Science and Technology (HUST)</a>. More details are in my <a href='/files/CV_Boqian_Li.pdf'>CV</a>.</p>",
  email: "boqianlihuster@gmail.com",
  imageUrl: "/images/opt/profile.jpg",
  googleScholarUrl: "https://scholar.google.com/citations?user=7I8FkuoAAAAJ",
  githubUsername: "boqian-li",
  linkedinUsername: "boqian-li-3b8528282",
  twitterUsername: "Boqian_Li_",
  // blogUrl: "https://",
  cvUrl: "/files/CV_Boqian_Li.pdf",
  institutionUrl: "https://english.hust.edu.cn/",
  // altName: "",
  secretDescription: "Confidence is an ability to move from thought to action.",
};
