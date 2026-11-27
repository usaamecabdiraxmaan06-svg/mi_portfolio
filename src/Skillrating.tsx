import { SiHtml5, SiTailwindcss, SiJavascript, SiNodedotjs, SiTypescript, SiPrisma, SiPostgresql, SiReact, SiNextdotjs, } from "react-icons/si";
import photoshop from "./assets/images/photoshop.jpeg";
import illustrator from "./assets/images/illustrator.jpeg";
import aftereffect from "./assets/images/aftereffect.png";

const skillRatings = [
  { icon: <SiHtml5 className="text-orange-500 text-4xl" />, percentage: 98 },
  { icon: <SiTailwindcss className="text-cyan-400 text-4xl" />, percentage: 95 },
  { icon: <SiJavascript className="text-yellow-400 text-4xl" />, percentage: 80 },
  { icon: <SiNodedotjs className="text-green-500 text-4xl" />, percentage: 95 },
  { icon: <SiTypescript className="text-blue-500 text-4xl" />, percentage: 90 },
  { icon: <SiPrisma className="text-gray-600 text-4xl" />, percentage: 96 },
  { icon: <SiPostgresql className="text-sky-500 text-4xl" />, percentage: 99 },
  { icon: <SiReact className="text-cyan-400 text-4xl" />, percentage: 98 },
  { icon: <SiNextdotjs className="text-black text-4xl" />, percentage: 90 },
  { icon: <img src={photoshop} className="w-9 h-9" alt="Photoshop" />, percentage: 100 },
  { icon: <img src={illustrator} className="w-8.5 h-8.5" alt="Illustrator" />, percentage: 100 },
  { icon: <img src={aftereffect} className="w-10 h-10" alt="InDesign" />, percentage: 98 },
];

const SkillRating = () => {
  return (
    <section className="py-20 px-5  dark:bg-gray-950">

      <div className="max-w-[100rem] mx-auto">

        <h2 className="text-4xl font-bold text-center text- mb-12 dark:text-white">
          Skill Rating
        </h2>

        <div className="rounded-3xl bg-blue-50 border border-white/10 backdrop-blur-xl p-8 shadow-2xl  dark:bg-blue-950">

          <div className="space-y-8">

           {skillRatings.map((skill, index) => (

  <div key={index} className="mb-8">

    <div className="flex justify-between items-center mb-2">

      <div className="flex items-center gap-4 flex-1">

        <div className="text-3xl">
          {skill.icon}
        </div>

        <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">

          <div
            className="h-full bg-blue-500 rounded-full transition-all duration-700"
            style={{ width: `${skill.percentage}%` }}
          />

        </div>

      </div>

      <span className="text-gray-900 font-semibold ml-4 dark:text-gray-400">
        {skill.percentage}%
      </span>

    </div>

  </div>

))}
   </div>
  </div>
   </div>
    </section>
 )};

export default SkillRating;