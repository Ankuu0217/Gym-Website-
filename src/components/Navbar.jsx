import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (id) => {
    if (location.pathname === "/") {
      const element = document.getElementById(id);
      if (element) {
        const headerOffset = 100;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({ top: offsetPosition, behavior: "smooth" });
      }
    } else {
      navigate("/", { state: { targetId: id } });
    }
  };

  const scrollToTop = () => {
    if (location.pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      navigate("/");
    }
  };

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ease-in-out ${scrolled ? 'bg-black/90 backdrop-blur-md py-4 shadow-xl border-b border-white/10' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        
        {/* Logo Change: HOUSEFITNESS -> YodhaWellness by Manoj */}
        <div 
          onClick={scrollToTop} 
          className="text-3xl font-extrabold tracking-tighter text-white cursor-pointer select-none hover:text-gray-300 transition flex items-end"
        >
          YodhaWellness<span className="text-primary text-sm ml-1 mb-1">by Manoj</span>
        </div>

        {/* Links */}
        <ul className="hidden md:flex gap-10 text-sm font-medium uppercase tracking-wide">
          {['Home', 'Programs', 'Results', 'Contact'].map((item) => (
            <li key={item} className="relative group">
              <button 
                onClick={() => handleNavClick(item.toLowerCase())}
                className="text-gray-300 hover:text-primary transition-colors duration-300"
              >
                {item}
              </button>
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
            </li>
          ))}
        </ul>

        {/* --- HIGH VISIBILITY JOIN BUTTON --- */}
        <button 
          onClick={() => handleNavClick('contact')} 
          className="bg-primary text-black px-8 py-3 rounded-full text-sm font-bold shadow-[0_0_15px_rgba(250,204,21,0.5)] hover:bg-white hover:scale-105 transition-all duration-300"
        >
          JOIN NOW
        </button>

      </div>
    </nav>
  );
};

export default Navbar;