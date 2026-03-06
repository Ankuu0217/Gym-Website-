import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

const Footer = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleScrollLink = (id) => {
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

  return (
    <footer className="bg-black text-white pt-20 pb-10 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12 mb-16">
        
        {/* Brand */}
        <div className="col-span-1">
          <h2 className="text-3xl font-extrabold tracking-tighter text-white mb-4">
            HOUSE<span className="text-primary">FITNESS</span>
          </h2>
          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Helping you build a physique that commands respect. Science-based coaching, sustainable diets, and guaranteed results.
          </p>
          <div className="flex gap-4">
             {/* Social Icons */}
             {['instagram', 'youtube', 'facebook'].map((icon) => (
                <div key={icon} className="w-8 h-8 bg-zinc-800 rounded-full flex items-center justify-center hover:bg-primary hover:text-black transition cursor-pointer">
                    <span className="capitalize text-xs">{icon[0]}</span>
                </div>
             ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
            <h3 className="text-white font-bold mb-6 text-lg">Quick Links</h3>
            <ul className="space-y-4 text-sm text-gray-400">
                <li><button onClick={() => handleScrollLink('home')} className="hover:text-primary transition-colors text-left">Home</button></li>
                <li><button onClick={() => handleScrollLink('coach')} className="hover:text-primary transition-colors text-left">About Coach</button></li>
                <li><button onClick={() => handleScrollLink('results')} className="hover:text-primary transition-colors text-left">Success Stories</button></li>
                <li><button onClick={() => handleScrollLink('programs')} className="hover:text-primary transition-colors text-left">Pricing Plans</button></li>
            </ul>
        </div>

        {/* Support */}
        <div>
            <h3 className="text-white font-bold mb-6 text-lg">Support</h3>
            <ul className="space-y-4 text-sm text-gray-400">
                <li><button onClick={() => handleScrollLink('faq')} className="hover:text-primary transition-colors text-left">FAQ</button></li>
                <li><Link to="/terms" className="hover:text-primary transition-colors">Terms & Conditions</Link></li>
                <li><Link to="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
                <li><button onClick={() => handleScrollLink('contact')} className="hover:text-primary transition-colors text-left">Contact Us</button></li>
            </ul>
        </div>

        {/* Contact Info (UPDATED) */}
        <div>
            <h3 className="text-white font-bold mb-6 text-lg">Get In Touch</h3>
            <ul className="space-y-4 text-sm text-gray-400">
                <li className="flex items-center gap-3">
                    <span className="text-primary">📍</span> Gurugram, India
                </li>
                <li className="flex items-center gap-3">
                    <span className="text-primary">📧</span> 
                    <a href="mailto:yodhawellnessbymanoj@gmail.com" className="hover:text-white transition-colors">
                        yodhawellnessbymanoj@gmail.com
                    </a>
                </li>
                <li className="flex items-center gap-3">
                    <span className="text-primary">📞</span> 
                    <a href="tel:+919717023142" className="hover:text-white transition-colors">
                        +91 97170 23142
                    </a>
                </li>
            </ul>
        </div>
      </div>
      <div className="border-t border-zinc-800 pt-8 text-center text-sm text-zinc-600">
        <p>&copy; {new Date().getFullYear()} House of Fitness. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;