import {
  HiOutlineEnvelope,
  HiOutlinePhone,
  HiOutlineMapPin,
} from "react-icons/hi2";

import {
  FaFacebook,
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
} from "react-icons/fa";

const Contact = () => {
  return (
    <section id="contact" className="py-20 px-5 dark:bg-black ">

      <div className="max-w-7xl mx-auto ">

        <h2 className="text-4xl font-bold text-center text-black mb-8 dark:text-white">
          Contact Me
        </h2>


        {/* Main Contact Card */}

        <div
          className="
          rounded-[32px]
          bg-blue-50
          backdrop-blur-xl
          shadow-lg
          shadow-black/10
          p-10
          dark:bg-blue-950
        "
        >

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">


            <div>

<div>

  <h3 className="text-3xl font-bold text-gray-900 mb-5 dark:text-white">
    Get In Touch
  </h3>

  <p className="text-gray-600 leading-7 mb-8 dark:text-gray-400">
  I'm always open to new projects, creative ideas, and opportunities to collaborate. Feel free to reach out!
  </p>


  <div className="space-y-5">

    <div className="flex items-center gap-4">
      <div className="
        w-12 h-12
        rounded-full
        bg-blue-500/10
        flex
        items-center
        justify-center
      ">
        <HiOutlineEnvelope className="text-black text-2xl" />
      </div>

      <div>
        <h4 className="text-gray-600 font-semibold dark:text-gray-400">
          Email
        </h4>
        <p className="text-gray-600 dark:text-gray-500">
        Usaamecabdiraxmaan752@gmail.com
        </p>
      </div>
    </div>


    <div className="flex items-center gap-4">
      <div className="
        w-12 h-12
        rounded-full
        bg-blue-500/10
        flex
        items-center
        justify-center
      ">
        <HiOutlinePhone className="text-green-500 text-2xl" />
      </div>

      <div>
        <h4 className="text-gray-600 font-semibold dark:text-gray-500">
          Phone
        </h4>
        <p className="text-gray-600 dark:text-gray-500">
        +252 63 6011752
        </p>
      </div>
    </div>


    <div className="flex items-center gap-4">
      <div className="
        w-12 h-12
        rounded-full
        bg-blue-500/10
        flex
        items-center
        justify-center
      ">
        <HiOutlineMapPin className="text-blue-400 text-2xl" />
      </div>

      <div>
        <h4 className="text-gray-600 font-semibold dark:text-gray-400">
          Location
        </h4>
        <p className="text-gray-600 dark:text-gray-400">
          Somaliland
        </p>
      </div>
    </div>

  </div>


  {/* Social Media */}

  <div className="flex gap-4 mt-10">

         <a
          className="w-10 h-10
         rounded-full
         bg-slate-800
         flex
         items-center
         justify-center
         text-gray-300
         hover:text-white
         hover:bg-gray-500
         transition"
           href="https://github.com/usaamecabdiraxmaan"
           target="_blank"
           rel="noopener noreferrer"
           aria-label="GitHub"
           >
          <FaGithub className="cursor-pointer hover:text-black hover:scale-125 transition" />
          </a>


    <a className="
      w-10 h-10
      rounded-full
      bg-slate-800
      flex
      items-center
      justify-center
      text-gray-300
      hover:text-white
      hover:bg-blue-500
      transition
    " 
    href="https://www.linkedin.com/in/usaame-cabdiraxmaan-2657ba42a"
             target="_blank"
             rel="noopener noreferrer"
             aria-label="LinkedIn"
    >
      <FaLinkedin />
    </a>
    
    <a className="
      w-10 h-10
      rounded-full
      bg-slate-800
      flex
      items-center
      justify-center
      text-gray-300
      hover:text-white
      hover:bg-green-500
      transition
    "
    href="https://wa.me/252636011752"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="WhatsApp"
    >
      <FaWhatsapp className="cursor-pointer hover:scale-125 transition" />
    </a>
    <a className="
      w-10 h-10
      rounded-full
      bg-slate-800
      flex
      items-center
      justify-center
      text-gray-300
      hover:text-white
      hover:bg-blue-500
      transition
    " 
    href="https://www.facebook.com/dictorcabdalle.cabdiraxmaan"
             target="_blank"
             rel="noopener noreferrer"
             aria-label="Facebook"
    >
      <FaFacebook />
    </a>

  </div>

</div>
            </div>


            <div>
            {/* Right Side */}

<div>

  <h3 className="text-3xl font-bold text-black mb-5 dark:text-white">
    Send Me
  </h3>
  <p className="text-gray-600 dark:text-gray-400">Let's talk about your next project.</p>
  <form className="space-y-5">

    <div>
      <label className="text-gray-600 text-bold mt-3 mb-2 block dark:text-gray-400 font-semibold">
        Name
      </label>

      <input
        type="text"
        placeholder="Your name"
        className="
          w-full
          px-5
          py-3
          rounded-xl bg-gray-300
          text-black
          outline-none
          focus:border-blue-500
          transition
        "
      />
    </div>


    <div>
      <label className="text-gray-600 text-bold mb-2 block dark:text-gray-400 font-semibold">
        Email
      </label>

      <input
        type="email"
        placeholder="Your email"
        className="
          w-full
          px-5
          py-3
          rounded-xl
          bg-gray-300
          text-black
          outline-none
          focus:border-blue-500
          transition
        "
      />
    </div>


    <div>
      <label className="text-gray-600 text-bold mb-2 block dark:text-gray-400 font-semibold">
        Message
      </label>

      <textarea
        rows={5}
        placeholder="Write your message..."
        className="
          w-full
          px-5
          py-3
          rounded-xl
          bg-gray-300
          text-black
          outline-none
          focus:border-blue-500
          transition
          resize-none
        "
      ></textarea>
    </div>


    <button
      type="submit"
      className="
        w-full
        py-3
        rounded-xl
        bg-blue-500
        text-white
        font-semibold
        hover:bg-blue-600
        transition
        shadow-lg
        shadow-blue-500/20
      "
    >
      Send Message
    </button>


  </form>

</div>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Contact;