import { useState , useEffect} from "react";
import logo from "./assets/images/logo.png";
import { FaArrowUp } from "react-icons/fa";

const Header = () => {
  const [active, setActive] = useState("Home");
  const [darkMode, setDarkMode] = useState(false);
  const [showTop, setShowTop] = useState(false);

const menu = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Skills", id: "skills" },
  { name: "Contact", id: "contact" },
];

  const toggleTheme = () => {
    setDarkMode(!darkMode);

    if (!darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };
   useEffect(() => {
  const handleScroll = () => {
    if (window.scrollY > 400) {
      setShowTop(true);
    } else {
      setShowTop(false);
    }
  };

  window.addEventListener("scroll", handleScroll);

  return () => {
    window.removeEventListener("scroll", handleScroll);
  };
}, []);
  useEffect(() => {
  const handleScroll = () => {
    const sections = menu.map((item) => item.id);

    const current = sections.find((id) => {
      const section = document.getElementById(id);

      if (section) {
        const rect = section.getBoundingClientRect();
        return rect.top <= 150 && rect.bottom >= 150;
      }

      return false;
    });

    if (current) {
      const activeItem = menu.find((item) => item.id === current);

      if (activeItem) {
        setActive(activeItem.name);
      }
    }
  };

  window.addEventListener("scroll", handleScroll);

  return () => {
    window.removeEventListener("scroll", handleScroll);
  };
}, []);

  return (
    <header className="fixed top-0 left-0 w-full z-50 py-5">
      <div className="max-w-4xl mx-auto px-5">
        <div className="h-16 rounded-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200 dark:border-slate-700 shadow-xl shadow-blue-500/10 flex items-center justify-between px-8">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer">
            <img
              src={logo}
              alt="Logo"
              className="w-15 h-12 rounded-[5px]"/>
          </div>
          {/* Navigation */}
          <nav>
            <ul className="hidden md:flex items-center gap-10 font-medium">
             {menu.map((item) => (
  <li
    key={item.id}
    onClick={() => {
      setActive(item.name);
      document
        .getElementById(item.id)
        ?.scrollIntoView({ behavior: "smooth" });
    }}
    className={`relative cursor-pointer transition-all duration-300 ${
      active === item.name
        ? "text-blue-600"
        : "text-slate-700 dark:text-slate-300 hover:text-blue-600"
    }`}
  >
    {item.name}

    <span
      className={`absolute left-0 -bottom-2 h-[2.5px] rounded-full bg-blue-600 transition-all duration-300 ${
        active === item.name ? "w-full" : "w-0"
      }`}
    ></span>
  </li>
))}
            </ul>
          </nav>
          {/* Right Side */}
          <div className="flex items-center gap-2">
         <button
  onClick={toggleTheme}
  className="w-11 h-11 rounded-full border border-slate-300 dark:border-slate-700 hover:bg-blue-600 hover:text-white transition-all duration-300"
>
  {darkMode ? "☀️" : "🌙"}
</button>
            <button className="px-6 py-2 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white font-semibold shadow-lg shadow-blue-500/30 transition-all duration-300 hover:scale-105">
              send me
            </button>
          </div>
        </div>
        </div>
        {showTop && (
  <button
    onClick={() =>
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      })
    }
    className="fixed bottom-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-lg hover:scale-110 transition-all duration-300 flex items-center justify-center"
  >
    <span className="text-xl"><FaArrowUp /></span>
  </button>
)}
    </header>
  );
};

export default Header;