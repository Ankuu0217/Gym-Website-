import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import heroImg from "../assets/manoj.jpg"; 

const Hero = () => {
  const navigate = useNavigate();

  // Smooth Scroll Helper
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const top = element.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center pt-20 relative overflow-hidden bg-black text-white">
      {/* Background Glow Effect */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -z-10"></div>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-primary font-bold tracking-widest uppercase mb-4 block text-sm">
            #1 Online Fitness Coaching
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
            Transform Your <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-yellow-200">
              Physique Today.
            </span>
          </h1>

          <p className="text-gray-400 text-lg mb-10 max-w-lg leading-relaxed border-l-2 border-primary/50 pl-6">
            Customized diet plans and science-based workouts designed to help you lose fat and build muscle. Guaranteed results in 12 weeks.
          </p>

          {/* --- NEW PROFESSIONAL BUTTONS --- */}
          <div className="flex flex-wrap gap-6">
            
            {/* Button 1: Primary (Gold Glow + Arrow Icon) */}
            <button 
              onClick={() => scrollToSection('contact')} 
              className="group bg-primary text-black px-8 py-4 rounded-full font-bold text-lg shadow-[0_0_20px_rgba(250,204,21,0.4)] hover:shadow-[0_0_30px_rgba(250,204,21,0.6)] hover:bg-white transition-all duration-300 flex items-center gap-3"
            >
              Start Transformation
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>

            {/* Button 2: Secondary (Glassy Look + Play Icon) */}
            <button 
              onClick={() => scrollToSection('results')} 
              className="group border border-zinc-600 hover:border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/5 transition-all duration-300 flex items-center gap-3"
            >
              <div className="w-8 h-8 bg-zinc-800 rounded-full flex items-center justify-center group-hover:bg-white group-hover:text-black transition-colors">
                <svg className="w-3 h-3 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                   <path d="M8 5v14l11-7z" />
                </svg>
              </div>
              View Results
            </button>

          </div>

        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative mt-10 md:mt-0"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10"></div>
          
          <img
            src={heroImg}
            alt="Coach Manoj"
            className="rounded-3xl shadow-2xl border border-white/10 w-full object-cover h-[500px] md:h-[650px] object-top"
          />
          
          {/* Floating Badge (Extra Professional Touch) */}
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="absolute bottom-10 -left-6 md:-left-10 bg-zinc-900/90 backdrop-blur-md border border-zinc-700 p-4 rounded-2xl flex items-center gap-4 shadow-xl z-20"
          >
            <div className="bg-green-500/20 p-3 rounded-full">
              <svg className="w-6 h-6 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p className="text-white font-bold text-lg">500+</p>
              <p className="text-gray-400 text-xs uppercase tracking-wide">Lives Changed</p>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
};

export default Hero;