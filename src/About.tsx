import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaFacebook,
} from "react-icons/fa";
import { FaX } from "react-icons/fa6";
import profile1 from "./assets/images/profile1.jpeg";  

const About = () => {
  return (
    <section
  id="about"
  className="w-full px-0 py-20 dark:bg-gray-950"
>
      <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12 bg-blue-50 dark:bg-blue-950 rounded-2xl p-8 lg:p-14">
        {/* LEFT SIDE */}
        <div className="flex justify-center">
          <div className="w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden border-[5px] border-sky-500 shadow-2xl">
            <img
              src={profile1}
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex flex-col space-y-5 text-center lg:text-left">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
            About <span className="text-sky-500">Me</span>
          </h2>

          <p className="text-gray-600 dark:text-gray-400 leading-7">
    I'm a technology enthusiast passionate about web development and creating useful digital experiences.
    My journey started with computer fundamentals, graphic design, and video editing before I developed a strong interest in programming. Over the past 1.5 years, I have focused on learning and improving my development skills.
    I enjoy frontend development, combining creativity and technology to build beautiful, responsive, and functional websites. My goal is to grow in the tech industry and explore fields like Artificial Intelligence.
          </p>

          <p className="text-gray-600 dark:text-gray-400 leading-7">
            When I'm not coding or designing, I enjoy learning new
            technologies, contributing to open-source projects, and sharing
            knowledge with the developer community.
          </p>

          {/* Download CV */}
          <div className="flex justify-center lg:justify-start">
            <button className="flex items-center gap-2 bg-sky-500 hover:bg-sky-600 text-white px-6 py-3 rounded-full font-medium transition duration-300 shadow-lg">
              Download CV
            </button>
          </div>

          {/* Social Icons */}
          <div className="flex justify-center lg:justify-start gap-6 text-2xl text-gray-600 dark:text-gray-400">
          <a
           href="https://github.com/usaamecabdiraxmaan"
           target="_blank"
           rel="noopener noreferrer"
           aria-label="GitHub"
           >
          <FaGithub className="cursor-pointer hover:text-black hover:scale-125 transition" />
          </a>
            <a
             href="https://www.linkedin.com/in/usaame-cabdiraxmaan-2657ba42a"
             target="_blank"
             rel="noopener noreferrer"
             aria-label="LinkedIn"
             >
           <FaLinkedin className="cursor-pointer hover:text-blue-600 hover:scale-125 transition" />
         </a>
            <a
             href="https://www.instagram.com/ozame123"
             target="_blank"
             rel="noopener noreferrer"
             aria-label="Instagram"
             >
           <FaInstagram className="cursor-pointer hover:text-red-600 hover:scale-125 transition" />
          </a>
            <a
             href="https://www.facebook.com/dictorcabdalle.cabdiraxmaan"
             target="_blank"
             rel="noopener noreferrer"
             aria-label="Facebook"
             >
           <FaFacebook className="cursor-pointer hover:text-blue-600 hover:scale-125 transition" />
          </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;