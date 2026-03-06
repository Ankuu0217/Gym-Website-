import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import Programs from "./Programs";
import About from "./About";
import ContactForm from "../components/ContactForm";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import coachImg from "../assets/manoj.jpg"; 
import Marquee from "../components/Marquee"; 

const Home = () => {
    const location = useLocation();
    
    // --- FAQ STATE ---
    const [openFaqIndex, setOpenFaqIndex] = useState(null);

    const toggleFaq = (index) => {
        setOpenFaqIndex(openFaqIndex === index ? null : index);
    };

    const faqs = [
        { q: "Can beginners join this program?", a: "Yes, absolutely. The program is designed for all fitness levels." },
        { q: "I don’t go to a gym. Can I still join?", a: "100%. We provide specialized Home Workout plans." },
        { q: "When will I see results?", a: "Most clients start feeling energetic within week 1. Visible changes in 4–6 weeks." },
        { q: "Are supplements necessary?", a: "No. Supplements are optional. Real food is priority." },
        { q: "Is the diet expensive?", a: "Not at all. I design budget-friendly meals based on what you cook at home." },
        { q: "What if I miss a workout?", a: "It happens. We adjust the schedule accordingly." },
    ];

    // --- SMOOTH SCROLL ---
    useEffect(() => {
        if (location.state && location.state.targetId) {
            const targetId = location.state.targetId;
            const target = document.getElementById(targetId);
            if (target) {
                setTimeout(() => {
                    const headerOffset = 100;
                    const elementPosition = target.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                    window.scrollTo({ top: offsetPosition, behavior: "smooth" });
                }, 100);
            }
        }
    }, [location]);

    return (
        <>
            <Navbar />
            
            <main>
                <Hero />
                
                {/* Marquee (Chalti hui patti) */}
                <Marquee />

                {/* Short Intro */}
                <section className="py-20 bg-black text-white text-center px-6 border-b border-zinc-900">
                    <div className="max-w-3xl mx-auto">
                        <span className="text-primary font-bold tracking-widest uppercase text-sm mb-2 block">Transform Your Life</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Hey, I’m Manoj — <span className="text-primary">Head Coach.</span></h2>
                        <p className="text-lg text-gray-400 leading-relaxed">
                            I help men and women achieve their dream physique through personalized diet plans, 
                            easy-to-follow workouts, and consistent weekly guidance. 
                        </p>
                    </div>
                </section>

                <About /> 

                {/* --- HOW IT WORKS (Professional Roadmap Style) --- */}
                <section className="py-28 bg-zinc-900 text-white relative overflow-hidden">
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] opacity-20"></div>

                    <div className="max-w-7xl mx-auto px-6 relative z-10">
                        <div className="text-center mb-20">
                            <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
                                Your Roadmap to <span className="text-primary">Success</span>
                            </h2>
                            <p className="text-gray-400">4 Simple steps to build the body you deserve.</p>
                        </div>

                        <div className="grid md:grid-cols-4 gap-6 relative">
                            <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-zinc-700 to-transparent z-0"></div>

                            {[
                                { title: "Apply", desc: "Fill out the form with your goals & lifestyle details.", icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" },
                                { title: "Analysis", desc: "I review your profile and design a 100% custom plan.", icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" },
                                { title: "Action", desc: "Start your workouts & diet with my 24/7 guidance.", icon: "M13 10V3L4 14h7v7l9-11h-7z" },
                                { title: "Achieve", desc: "Watch your body transform week by week.", icon: "M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" }
                            ].map((step, i) => (
                                <div key={i} className="group relative bg-black p-8 rounded-2xl border border-zinc-800 hover:-translate-y-3 transition-all duration-500 hover:border-primary hover:shadow-[0_0_30px_rgba(250,204,21,0.15)] z-10">
                                    <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 bg-zinc-900 border border-zinc-700 rounded-full flex items-center justify-center text-sm font-bold text-gray-400 group-hover:bg-primary group-hover:text-black group-hover:border-primary transition-colors z-20">
                                        0{i+1}
                                    </div>
                                    <div className="w-16 h-16 mx-auto bg-zinc-900/50 rounded-2xl flex items-center justify-center mb-6 text-gray-400 group-hover:text-primary transition-colors">
                                        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d={step.icon} />
                                        </svg>
                                    </div>
                                    <h3 className="text-xl font-bold mb-3 text-white group-hover:text-primary transition-colors">{step.title}</h3>
                                    <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <Programs />

                {/* Results (Simple Style) */}
                <section id="results" className="py-24 bg-black text-white relative">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="text-center mb-16">
                            <h2 className="text-4xl md:text-5xl font-extrabold mb-6">
                                Real People. <span className="text-primary">Real Results.</span>
                            </h2>
                            <p className="text-gray-400 text-lg">No Photoshop. No Filters. Just Hard Work.</p>
                        </div>
                        <div className="grid md:grid-cols-3 gap-8">
                            {[
                                { name: "Aman Singh", result: "Lost 12kg", time: "12 Weeks", tag: "Fat Loss" },
                                { name: "Riya Sharma", result: "Fat Loss + Toning", time: "16 Weeks", tag: "Lifestyle" },
                                { name: "Rohit Verma", result: "Gained 6kg Muscle", time: "10 Weeks", tag: "Muscle Gain" }
                            ].map((person, index) => (
                                <div key={index} className="group relative rounded-2xl overflow-hidden border border-zinc-800 hover:border-primary transition-all duration-500 bg-zinc-900">
                                    <div className="h-[400px] bg-zinc-800 relative">
                                        <div className="absolute top-4 left-4 bg-primary text-black text-xs font-bold px-3 py-1 rounded shadow-lg z-10">
                                            {person.tag}
                                        </div>
                                        {/* Image Placeholder */}
                                        <div className="w-full h-full flex items-center justify-center text-zinc-600 font-bold bg-zinc-800 group-hover:scale-105 transition-transform duration-700">
                                            Photo Placeholder
                                        </div>
                                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-90"></div>
                                        <div className="absolute bottom-0 left-0 p-8 w-full">
                                            <div className="flex justify-between items-end mb-2">
                                                <h3 className="text-2xl font-bold text-white">{person.name}</h3>
                                                <span className="text-primary font-bold text-xl">{person.result}</span>
                                            </div>
                                            <p className="text-xs text-gray-500 italic">"Verified Client"</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* --- ABOUT COACH (WAPAS PROFESSIONAL DASHBOARD STYLE) --- */}
                <section id="coach" className="py-24 bg-zinc-900 text-white px-6">
                    <div className="max-w-6xl mx-auto">
                        <div className="bg-black rounded-3xl p-8 md:p-12 border border-zinc-800 flex flex-col md:flex-row items-center gap-12 shadow-2xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-primary/10 rounded-full blur-[100px]"></div>

                            {/* Left: Image Card */}
                            <div className="w-full md:w-1/3 relative">
                                <div className="aspect-[3/4] bg-zinc-800 rounded-2xl overflow-hidden border border-zinc-700 relative group shadow-2xl">
                                    <img 
                                        src={coachImg} 
                                        alt="Manoj Kumar Coach" 
                                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                                    />
                                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full flex items-center gap-2 w-[90%] justify-center">
                                        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                                        <span className="text-xs font-bold text-white uppercase tracking-wider">Accepting New Clients</span>
                                    </div>
                                </div>
                            </div>

                            {/* Right: Content */}
                            <div className="w-full md:w-2/3 relative z-10">
                                <h4 className="text-primary font-bold tracking-widest uppercase mb-2">Meet Your Coach</h4>
                                <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Manoj <span className="text-zinc-600">Kumar</span></h2>
                                
                                <p className="text-gray-400 text-lg leading-relaxed mb-8">
                                    "I am not here to sell you a dream. I am here to help you build a reality. 
                                    With years of experience in <span className="text-white font-semibold">transformation coaching</span>, 
                                    I have helped hundreds of people fix their metabolism, gain muscle, and lose fat 
                                    without giving up their favorite foods."
                                </p>

                                {/* Stats Grid */}
                                <div className="grid grid-cols-3 gap-6 mb-10 border-t border-b border-zinc-800 py-6">
                                    <div className="text-center md:text-left">
                                        <span className="block text-3xl font-bold text-white">5+</span>
                                        <span className="text-xs text-gray-500 uppercase tracking-wider">Years Exp.</span>
                                    </div>
                                    <div className="text-center md:text-left border-l border-zinc-800 pl-6">
                                        <span className="block text-3xl font-bold text-white">500+</span>
                                        <span className="text-xs text-gray-500 uppercase tracking-wider">Clients</span>
                                    </div>
                                    <div className="text-center md:text-left border-l border-zinc-800 pl-6">
                                        <span className="block text-3xl font-bold text-white">100%</span>
                                        <span className="text-xs text-gray-500 uppercase tracking-wider">Satisfaction</span>
                                    </div>
                                </div>

                                <div className="flex flex-col sm:flex-row gap-4">
                                    <a href="#contact" className="bg-primary text-black px-8 py-4 rounded-full font-bold hover:bg-white hover:scale-105 transition-all text-center shadow-[0_0_20px_rgba(250,204,21,0.3)]">
                                        Start Your Journey
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* FAQ */}
                <section id="faq" className="py-24 bg-black text-white px-6 relative">
                    <div className="max-w-3xl mx-auto">
                        <h2 className="text-4xl font-bold text-center mb-12">Frequently Asked <span className="text-primary">Questions</span></h2>
                        <div className="space-y-4">
                            {faqs.map((faq, index) => (
                                <div key={index} className={`bg-zinc-900 border ${openFaqIndex === index ? 'border-primary' : 'border-zinc-800'} rounded-xl overflow-hidden transition-all duration-300`}>
                                    <button onClick={() => toggleFaq(index)} className="w-full flex justify-between items-center p-6 text-left focus:outline-none">
                                        <span className={`text-lg font-bold ${openFaqIndex === index ? 'text-primary' : 'text-white'}`}>{faq.q}</span>
                                        <span className={`transform transition-transform duration-300 ${openFaqIndex === index ? 'rotate-180' : 'rotate-0'}`}>
                                            {openFaqIndex === index ? (
                                                <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14" /></svg>
                                            ) : (
                                                <svg className="w-6 h-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
                                            )}
                                        </span>
                                    </button>
                                    <div className={`overflow-hidden transition-all duration-300 ease-in-out ${openFaqIndex === index ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'}`}>
                                        <div className="p-6 pt-0 text-gray-400 text-sm leading-relaxed border-t border-zinc-800/50 mt-2">{faq.a}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Contact */}
                <section id="contact" className="min-h-screen pt-32 pb-20 bg-black text-white text-center relative overflow-hidden">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -z-10"></div>
                    <div className="max-w-4xl mx-auto px-6">
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">Start Your <span className="text-primary">Transformation</span></h2>
                        <p className="text-gray-400 mb-12 text-lg max-w-2xl mx-auto">
                            Ready to build your dream physique? Fill out the form below.
                        </p>
                        <ContactForm />
                    </div>
                </section>

                <Footer />
            </main>
        </>
    );
};

export default Home;