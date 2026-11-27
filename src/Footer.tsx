import FooterMap from "./Footermap";
import { FaGithub, FaLinkedin,FaTwitter,FaInstagram,  FaFacebook,  FaDownload,} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-blue-100 text-white pt-16 dark:bg-blue-950">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10">

        {/* Left Side */}
        <div>
          <h2 className="text-3xl font-bold mb-4 text-black dark:text-white">
            ozame
          </h2>

          <p className="text-gray-600 max-w-md leading-7 dark:text-gray-400">
            Full stack Developer creating modern,
            responsive and beautiful websites.
          </p>
          <div className="mt-6 space-y-2 text-gray-600 dark:text-gray-400">
            <p>📍 New Hargeisa</p>
            <p>Hargeisa, Somaliland</p>
            <p>✉ Email: Usaamecabdiraxmaan752@gmail.com</p>
          </div>

          <div className="flex items-center gap-6 mt-8 text-2xl text-gray-600 dark:text-gray-400">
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


        {/* Right Side Map */}
        <div>
          <h3 className="text-2xl font-bold mb-5 text-black dark:text-white">
            My Location
          </h3>

          <FooterMap />
        </div>

      </div>


      {/* Copyright */}
      <div className=" mt-12 py-6 text-center text-black bg-blue-300 dark:bg-blue-900 dark:text-white">

        © 2026 ozame upthyrahman.

      </div>

    </footer>
  );
};

export default Footer;