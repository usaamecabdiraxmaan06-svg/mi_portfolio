import Header from "./Header";
import Hero from "./Hero";
import About from "./About";
import Skills from "./Skills";
import Skillrating from "./Skillrating";
import Status from "./Status";
import Contactme from "./Contactme";
import Footer from "./Footer";
function App() {
  
  return (
    <div className="relative overflow-hidden">

      {/* Background animation */}
{/* Star Background */}
<div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">

  {/* Big stars */}
  {[...Array(25)].map((_, index) => (
    <div
      key={`star-big-${index}`}
      className="absolute w-3 h-3 bg-white/70 dark:bg-blue-200/70 rounded-full shadow-lg animate-float"
      style={{
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        animationDuration: `${5 + Math.random() * 8}s`,
        animationDelay: `${index}s`,
      }}
    ></div>
  ))}


  {/* Small stars */}
  {[...Array(120)].map((_, index) => (
    <div
      key={`star-small-${index}`}
      className="absolute w-1.5 h-1.5 bg-blue-400/60 dark:bg-white/70 rounded-full animate-pulse"
      style={{
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        animationDuration: `${2 + Math.random() * 4}s`,
        animationDelay: `${index * 0.1}s`,
      }}
    ></div>
  ))}


  {/* Glowing stars */}
  {[...Array(15)].map((_, index) => (
    <div
      key={`glow-${index}`}
      className="absolute w-5 h-5 bg-violet-400/30 rounded-full blur-md animate-float"
      style={{
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        animationDuration: `${6 + Math.random() * 5}s`,
      }}
    ></div>
  ))}

</div>

      <Header />
      <Hero />
      <About />
      <Skills />
      <Skillrating />
      <Status />
      <Contactme />
      <Footer />
    </div>
  );
}

export default App;