import React from "react";

const About = () => {
  return (
    <section id="about" className="py-24 bg-zinc-900 text-white relative overflow-hidden">
       {/* Background Ambience */}
       <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -z-10"></div>

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-6">
                Why Train With <span className="text-primary">Me?</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                No cookie-cutter plans. No fake promises. Just a scientifically structured approach designed to give you results that last.
            </p>
        </div>

        {/* Benefits Grid (Bento Style) */}
        <div className="grid md:grid-cols-3 gap-6">
            
            {/* Card 1: Nutrition */}
            <div className="md:col-span-1 bg-black p-8 rounded-2xl border border-zinc-800 hover:border-primary/50 transition-all duration-300 group hover:-translate-y-2">
                <div className="w-14 h-14 bg-zinc-900 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                    <svg className="w-7 h-7 text-white group-hover:text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">Customized Nutrition</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">
                    Meal plans designed around your taste, budget, and lifestyle. Whether you are vegetarian, non-veg, or have limited time to cook.
                </p>
                <ul className="space-y-2">
                    <li className="flex items-center text-sm text-gray-500"><span className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></span>Budget Friendly</li>
                    <li className="flex items-center text-sm text-gray-500"><span className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></span>No Starvation</li>
                </ul>
            </div>

            {/* Card 2: Training */}
            <div className="md:col-span-1 bg-black p-8 rounded-2xl border border-zinc-800 hover:border-primary/50 transition-all duration-300 group hover:-translate-y-2">
                <div className="w-14 h-14 bg-zinc-900 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                    <svg className="w-7 h-7 text-white group-hover:text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">Science-Based Training</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">
                    Workouts that focus on progressive overload. We track every rep and set to ensure you are getting stronger every single week.
                </p>
                <ul className="space-y-2">
                    <li className="flex items-center text-sm text-gray-500"><span className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></span>Home / Gym Plans</li>
                    <li className="flex items-center text-sm text-gray-500"><span className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></span>Form Correction</li>
                </ul>
            </div>

            {/* Card 3: Support */}
            <div className="md:col-span-1 md:row-span-2 bg-gradient-to-b from-zinc-800 to-black p-8 rounded-2xl border border-primary/20 hover:border-primary transition-all duration-300 relative group overflow-hidden hover:-translate-y-2">
                <div className="absolute top-0 right-0 bg-primary text-black text-xs font-bold px-3 py-1 rounded-bl-lg">24/7 ACTIVE</div>
                
                <div className="w-14 h-14 bg-zinc-900 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                    <svg className="w-7 h-7 text-white group-hover:text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                </div>
                
                <h3 className="text-2xl font-bold mb-4 text-white">Unmatched Support</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                    Most coaches give you a PDF and vanish. I don't. I am with you every step of the way.
                </p>

                <div className="space-y-4">
                    <div className="flex gap-4">
                        <div className="w-1 h-full bg-primary rounded-full"></div>
                        <div>
                            <h4 className="font-bold text-white">Weekly Check-Ins</h4>
                            <p className="text-xs text-gray-500">Deep analysis of your progress photos & weight.</p>
                        </div>
                    </div>
                    <div className="flex gap-4">
                        <div className="w-1 h-full bg-zinc-700 rounded-full group-hover:bg-primary transition-colors delay-100"></div>
                        <div>
                            <h4 className="font-bold text-white">Daily WhatsApp Access</h4>
                            <p className="text-xs text-gray-500">Stuck at a restaurant? Confused? Text me.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Card 4: Mindset (Wide) */}
            <div className="md:col-span-2 bg-black p-8 rounded-2xl border border-zinc-800 hover:border-primary/50 transition-all duration-300 flex flex-col md:flex-row items-center gap-6 group hover:-translate-y-2">
                <div className="flex-1">
                    <div className="w-14 h-14 bg-zinc-900 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                        <svg className="w-7 h-7 text-white group-hover:text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
                    </div>
                    <h3 className="text-xl font-bold mb-2 text-white">Mindset & Habit Coaching</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                        Transformation starts in the mind. I help you build discipline, break bad habits, and create a lifestyle you actually enjoy.
                    </p>
                </div>
                <div className="md:border-l md:border-zinc-800 md:pl-8 flex flex-col gap-3 w-full md:w-auto">
                    <div className="bg-zinc-900 px-4 py-2 rounded text-sm text-gray-300 text-center border border-zinc-800">No Extreme Dieting</div>
                    <div className="bg-zinc-900 px-4 py-2 rounded text-sm text-gray-300 text-center border border-zinc-800">Proven Science</div>
                    <div className="bg-zinc-900 px-4 py-2 rounded text-sm text-gray-300 text-center border border-zinc-800">Sustainable Results</div>
                </div>
            </div>

            {/* --- NEW CARD: PCOD & PCOS (FULL WIDTH) --- */}
            <div className="md:col-span-3 bg-black p-8 rounded-2xl border border-zinc-800 hover:border-primary/50 transition-all duration-300 group hover:-translate-y-2 relative overflow-hidden">
                 {/* Subtle Glow Effect */}
                 <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-[50px] rounded-full"></div>

                 <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
                    <div className="w-14 h-14 bg-zinc-900 rounded-lg flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors">
                        {/* Heart Pulse Icon */}
                        <svg className="w-7 h-7 text-white group-hover:text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                    </div>
                    
                    <div className="flex-1">
                        <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-primary transition-colors">We Train Women with PCOD & PCOS</h3>
                        <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-3">
                            We provide <span className="text-white font-medium">specialized fitness training programs</span> for women dealing with <span className="text-white font-medium">PCOD (Polycystic Ovarian Disease)</span> and <span className="text-white font-medium">PCOS (Polycystic Ovary Syndrome)</span>.
                        </p>
                        <p className="text-primary text-sm font-semibold tracking-wide">
                            Our approach focuses on hormonal balance, sustainable fat loss, improved metabolism, and overall well-being.
                        </p>
                    </div>
                </div>
            </div>

        </div>

        {/* --- GUARANTEE BANNER --- */}
        <div className="mt-16 bg-gradient-to-r from-zinc-900 to-black border border-primary/30 p-8 md:p-10 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-8 shadow-[0_0_30px_rgba(250,204,21,0.1)] relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-[50px] rounded-full"></div>

            <div className="flex items-start gap-6 relative z-10">
                <div className="bg-primary p-4 rounded-full text-black shadow-lg shadow-primary/50 shrink-0">
                    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                <div>
                    <h4 className="text-2xl font-bold text-white mb-2">100% Progress Guarantee</h4>
                    <p className="text-gray-400 text-sm md:text-base leading-relaxed max-w-lg">
                        If you follow the plan 100% and don't see results in 30 days, I will work with you for free until you do. No questions asked.
                    </p>
                </div>
            </div>
            
            <a 
                href="#contact" 
                className="group bg-white text-black px-8 py-4 rounded-full font-bold text-lg shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:bg-primary hover:text-black hover:shadow-[0_0_30px_rgba(250,204,21,0.6)] hover:scale-105 transition-all duration-300 whitespace-nowrap flex items-center gap-2"
            >
                Start Transformation
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
            </a>
        </div>

      </div>
    </section>
  );
};

export default About;