import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const PlanForm = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Agar user direct link se aaye toh default plan set karein
  const initialPlan = location.state?.planName || "General Inquiry";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    goal: "", // Fitness Goal add kar diya
    plan: initialPlan
  });

  // Jab page load ho, top par scroll karein
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // WhatsApp Message Format (User details + Goal)
    const message = `*New Plan Enrollment Request*%0A%0A` +
                    `👤 *Name:* ${formData.name}%0A` +
                    `📧 *Email:* ${formData.email}%0A` +
                    `📞 *Phone:* ${formData.phone}%0A` +
                    `🎯 *Fitness Goal:* ${formData.goal}%0A` +
                    `🏋️ *Selected Plan:* ${formData.plan}`;

    // 91XXXXXXXXXX ki jagah apna number daal lena
    window.open(`https://wa.me/91XXXXXXXXXX?text=${message}`, "_blank");
  };

  return (
    <>
      <Navbar />
      <section className="min-h-screen pt-32 pb-20 bg-black text-white px-6 flex items-center justify-center">
        <div className="max-w-xl w-full">
          
          <button onClick={() => navigate(-1)} className="text-gray-400 hover:text-primary mb-6 flex items-center gap-2 transition-colors">
             ← Back
          </button>

          <div className="bg-zinc-900 p-8 rounded-2xl border border-zinc-800 shadow-glow">
            <h2 className="text-3xl font-bold mb-2 text-center">Join <span className="text-primary">{formData.plan}</span></h2>
            <p className="text-gray-400 mb-8 text-center">Enter your details to proceed.</p>

            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Name */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-gray-300">Full Name</label>
                <input 
                  required 
                  name="name" 
                  onChange={handleChange} 
                  className="p-4 bg-black border border-zinc-700 rounded-xl text-white focus:border-primary focus:outline-none transition-all" 
                  placeholder="Your Name" 
                />
              </div>

              {/* Email */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-gray-300">Email Address</label>
                <input 
                  required 
                  type="email"
                  name="email" 
                  onChange={handleChange} 
                  className="p-4 bg-black border border-zinc-700 rounded-xl text-white focus:border-primary focus:outline-none transition-all" 
                  placeholder="name@example.com" 
                />
              </div>

              {/* Phone */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-gray-300">Phone Number</label>
                <input 
                  required 
                  type="tel"
                  name="phone" 
                  onChange={handleChange} 
                  className="p-4 bg-black border border-zinc-700 rounded-xl text-white focus:border-primary focus:outline-none transition-all" 
                  placeholder="+91 98765 43210" 
                />
              </div>

              {/* Fitness Goal (New Field) */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-gray-300">Fitness Goal</label>
                <textarea 
                  required 
                  name="goal" 
                  rows="2"
                  onChange={handleChange} 
                  className="p-4 bg-black border border-zinc-700 rounded-xl text-white focus:border-primary focus:outline-none transition-all resize-none" 
                  placeholder="e.g. Lose 5kg, Build Muscle, etc." 
                />
              </div>

              {/* Selected Plan (Read Only) */}
              <div className="flex flex-col gap-2 opacity-70">
                <label className="text-sm font-semibold text-gray-300">Selected Plan</label>
                <input 
                  name="plan" 
                  value={formData.plan} 
                  readOnly 
                  className="p-4 bg-zinc-800 border border-zinc-700 rounded-xl text-primary font-bold cursor-not-allowed" 
                />
              </div>

              <button type="submit" className="w-full bg-primary text-black font-bold text-lg py-4 rounded-xl hover:bg-white hover:scale-[1.02] transition-all duration-300 shadow-lg mt-4">
                Submit & Join Now
              </button>

            </form>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default PlanForm;