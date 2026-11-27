import {
  HiOutlineBriefcase,
  HiOutlineCodeBracket,
  HiOutlineSparkles,
} from "react-icons/hi2";

const stats = [
  {
    icon: <HiOutlineBriefcase />,
    value: "02+",
    title: "Projects",
  },
  {
    icon: <HiOutlineSparkles />,
    value: "01+",
    title: "Year Experience",
  },
  {
    icon: <HiOutlineCodeBracket />,
    value: "12+",
    title: "Technologies",
  },
];

const Status = () => {
  return (
    <section className="py-20 px-5  dark:bg-gray-950">

      <div className="max-w-7xl mx-auto ">
        <h2 className="text-4xl font-bold text-center text-black mb-8 dark:text-white">
          Status
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 ">

          {stats.map((stat, index) => (

            <div
              key={index}
              className="
                group
                relative
                overflow-hidden
                dark:bg-blue-950
                

                rounded-[32px]

                bg-blue-50
                backdrop-blur-xl

                border
                border-slate-700/50

                p-8

                transition-all
                duration-500

                hover:-translate-y-2
                hover:border-sky-400/40
                shadow-lg shadow-blue/20 hover:shadow-xl hover:shadow-blue-500/10
              "
            >

              {/* Top Glow Line */}

              <div className="
                absolute
                top-0
                left-0

                w-full
                h-1

                bg-gradient-to-r
                from-transparent
                via-sky-400
                to-transparent
              " />

              {/* Icon */}

              <div className="
                flex
                justify-center

                text-blue-500
                text-5xl

                mb-6

                transition-all
                duration-500

                group-hover:scale-110
              ">
                {stat.icon}
              </div>

              {/* Number */}

              <h2 className="
                text-5xl
                font-bold
                text-gray-600
                dark:text-white

                text-center

                mb-3
              ">
                {stat.value}
              </h2>

              {/* Title */}

              <p className="
                text-center
                text-gray-400
                text-lg
                dark:text-gray-400
              ">
                {stat.title}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default Status;