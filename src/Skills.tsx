import { SiHtml5, SiTailwindcss, SiJavascript, SiNodedotjs, SiTypescript, SiPrisma, SiPostgresql, SiReact, SiNextdotjs, } from "react-icons/si";
import photoshop from "./assets/images/photoshop.jpeg";
import illustrator from "./assets/images/illustrator.jpeg";
import aftereffect from "./assets/images/aftereffect.png";



const Skillsdata = [
  // 1
  {
    name: "HTML5",
    icon: <SiHtml5 className="w-10 h-10"/>,
    iconColor: "text-orange-500",
    textColor: "text-orange-500",
    bg: "bg-orange-500/8",
    shadow: "shadow-orange-500/30",
  },

  // 2
  {
    name: "Tailwind CSS",
    icon: <SiTailwindcss className="w-10 h-10"/>,
    iconColor: "text-cyan-400",
    textColor: "text-cyan-400",
    bg: "bg-cyan-400/8",
    shadow: "shadow-cyan-400/30",
  },

  // 3
  {
    name: "JavaScript",
    icon: <SiJavascript className="w-10 h-10"/>,
    iconColor: "text-yellow-400",
    textColor: "text-yellow-400",
    bg: "bg-yellow-400/8",
    shadow: "shadow-yellow-400/30",
  },

  // 4
  {
    name: "Node.js",
    icon: <SiNodedotjs className="w-10 h-10"/>,
    iconColor: "text-green-500",
    textColor: "text-green-500",
    bg: "bg-green-500/8",
    shadow: "shadow-green-500/30",
  },

  // 5
  {
    name: "TypeScript",
    icon: <SiTypescript className="w-10 h-10"/>,
    iconColor: "text-blue-500",
    textColor: "text-blue-500",
    bg: "bg-blue-500/8",
    shadow: "shadow-blue-500/30",
  },

  // 6
  {
    name: "Prisma",
    icon: <SiPrisma className="w-10 h-10 dark:text-gray-400"/>,
    iconColor: "text-slate-500",
    textColor: "text-slate-500 dark:text-gray-400",
    bg: "bg-slate-500/8",
    shadow: "shadow-slate-500/30",
  },

  // 7
  {
    name: "PostgreSQL",
    icon: <SiPostgresql className="w-10 h-10"/>,
    iconColor: "text-sky-500",
    textColor: "text-sky-500",
    bg: "bg-sky-500/8",
    shadow: "shadow-sky-500/30",
  },

  // 8
  {
    name: "React",
    icon: <SiReact className="w-10 h-10"/>,
    iconColor: "text-cyan-400",
    textColor: "text-cyan-400",
    bg: "bg-cyan-400/8",
    shadow: "shadow-cyan-400/30",
  },

  // 9
  {
    name: "Next.js",
    icon: <SiNextdotjs className="w-10 h-10  dark:text-white"/>,
    iconColor: "text-black",
    textColor: "text-black  dark:text-white",
    bg: "bg-gray-500/8",
    shadow: "shadow-gray-500/30",
  },

  // 10
  {
    name: "Photoshop",
    icon: <img src={photoshop} alt="Photoshop" className="w-10 h-10" />,
    textColor: "text-blue-500",
    bg: "bg-blue-500/8",
    shadow: "shadow-blue-500/30",
  },
  // 11
  {
    name: "Illustrator",
    icon: <img src={illustrator} alt="Illustrator" className="w-10 h-10" />,
    textColor: "text-orange-500",
    bg: "bg-orange-500/8",
    shadow: "shadow-orange-500/30",
  },

  // 12
  {
    name: "After effect",
    icon: <img src={aftereffect} alt="After effect" className="w-10 h-10" />,
    textColor: "text-blue-500",
    bg: "bg-pink-500/8",
    shadow: "shadow-pink-500/30",
  },
];

const Skills = () => {
  return (
<section id="skills" className="py-20 px-5  dark:bg-gray-950">

  <div className="max-w-7xl mx-auto">

    <h2 className="
      text-4xl
      font-bold
      text-center
      mb-10
      dark:text-white
    ">
      My Skills
    </h2>
    {/* Main Skills Shape */}
    <div className="relative rounded-3xl p-8 bg-blue-50 backdrop-blur-xl border
      border-white/20
     dark:bg-blue-950
      shadow-2xl
      overflow-hidden
    ">
      {/* Decorative Circle 1 */}
      <div className="
        absolute
        -top-20
        -right-20

        w-60
        h-60

        rounded-full

        bg-blue-500/20

        blur-3xl
      ">
      </div>
      {/* Decorative Circle 2 */}
      <div className="
        absolute
        -bottom-20
        -left-20

        w-60
        h-60

        rounded-full

        bg-purple-500/20

        blur-3xl
      ">
      </div>
    <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-6">
  {Skillsdata.map((skill, index) => (
    <div
      key={index}
      className={`${skill.bg} ${skill.shadow} rounded-2xl p-6 flex flex-col items-center shadow-lg transition-all hover:-translate-y-2`}
    >
      <div className={`${skill.iconColor ?? ""} mb-4 text-5xl`}>
        {skill.icon}
      </div>

      <h3 className={`${skill.textColor} font-semibold text-center`}>
        {skill.name}
      </h3>
    </div>
  ))}
</div>

    </div>

  </div>

</section>

  );
};

export default Skills;