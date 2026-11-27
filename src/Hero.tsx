import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin, FaFacebook, FaWhatsapp } from "react-icons/fa";
import profile3 from "./assets/images/profile3.jpeg"; 

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex-col items-center bg-white dark:bg-gray-950 transition-all duration-500 justify-items-center">
      <div className="max-w-7xl mt-auto w-full px-6 lg:px-12 justify-items-center">
       <motion.div
  initial={{ opacity: 0, x: 70 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.8 }}
  className="flex justify-center lg:justify-end"
>
  <motion.div
    whileHover={{ scale: 1.05 }}
    transition={{ duration: 0.3 }}
    className="relative mt-[200px]"
  >
    <div className="rounded-full p-2 bg-gradient-to-r from-blue-500 to-cyan-400 shadow-2xl">
      <img
        src={profile3}
        alt="ozame"
        className="w-full h-full md:w-[370px] md:h-[370px] rounded-full object-cover bg-white dark:bg-gray-900"
      />
    </div>
  </motion.div>
</motion.div>
         
          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -70 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="flex flex-col justify-center items-center mt-10 lg:mt-0 lg:w-1/2">
            <p className="text-blue-600 text-lg font-semibold mb-0 md:mt-6 leading-none" style={{ fontFamily: "Orbitron" }}>
              Hello, I'm
            </p>
            <h1
              className=" text-5xl md:text-7xl font-extrabold mt-0 leading-none text-gray-900 dark:text-white"
              style={{ fontFamily: "Orbitron" }}>
              ozame
              <br />
            </h1>
            <div className="mt-6 text-2xl md:text-3xl font-bold">
  <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 bg-clip-text text-transparent">
    <TypeAnimation
      sequence={[
        "Full Stack Developer .",
        2000,
        "UI/UX Designer .",
        2000,
      ]}
      speed={50}
      repeat={Infinity}/>
  </span>
</div>
            <p className="mt-6 max-w-xl text-center leading-8 text-gray-700 dark:text-gray-400 text-lg">
            I build responsive, high-performance websites using modern web technologies. With experience in React, JavaScript, Tailwind CSS, Node.js, PostgreSQL, and more, I enjoy creating practical digital solutions that help people and make a positive impact.

            <p className="text-center text-blue-600 font-semibold text-lg font-sans">
              Let's build something meaningful together.
              </p>
            </p>
              {/* Download CV  btn*/}
           <div className="mt-8 flex flex-wrap gap-5">
  <button className="group relative overflow-hidden rounded-full px-8 py-3 font-semibold text-white shadow-xl transition-all duration-300 hover:scale-105">
    <span className="absolute inset-0 bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-600 transition-all duration-300 group-hover:scale-110"></span>
    <span className="relative z-10">Download cv</span>
  </button>
  {/* contact me btn*/}
  <button className="px-8 py-3 rounded-full border-2 border-blue-600 text-blue-600 dark:text-white dark:border-white font-semibold transition-all duration-300 hover:bg-blue-600 hover:text-white hover:scale-105 shadow-lg">
  Contact Me
</button>
</div>
            {/* icons */}
            <div className="flex gap-6 mt-10 text-3xl text-gray-700 dark:text-gray-400">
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
    href="https://www.facebook.com/dictorcabdalle.cabdiraxmaan"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Facebook"
  >
    <FaFacebook className="cursor-pointer hover:text-blue-600 hover:scale-125 transition" />
  </a>

  <a
  href="https://wa.me/252636011752"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="WhatsApp"
>
  <FaWhatsapp className="cursor-pointer hover:text-green-500 hover:scale-125 transition" />
</a>
</div>
          </motion.div>
          {/* Right Side */}
         

        </div>
      </section>
  );
};

export default Hero;