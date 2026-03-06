import React, { useState } from 'react';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    age: '',
    gender: 'Male',
    goal: 'Fat Loss',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Aapka WhatsApp Number
    const coachNumber = "919717023142"; 
    
    // Message Format
    const text = `Hello Coach Manoj, I want to join your program.%0A%0A*Name:* ${formData.name}%0A*Age:* ${formData.age}%0A*Gender:* ${formData.gender}%0A*Phone:* ${formData.phone}%0A*Goal:* ${formData.goal}%0A*Message:* ${formData.message}`;
    
    // Open WhatsApp
    window.open(`https://wa.me/${coachNumber}?text=${text}`, '_blank');
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 p-8 md:p-10 rounded-3xl shadow-2xl relative">
      
      {/* Decorative Glow */}
      <div className="absolute -top-10 -right-10 w-20 h-20 bg-primary/20 rounded-full blur-2xl"></div>
      <div className="absolute -bottom-10 -left-10 w-20 h-20 bg-primary/20 rounded-full blur-2xl"></div>

      <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
        
        {/* Name & Phone Row */}
        <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2 text-left">
                <label className="text-sm font-medium text-gray-400 ml-1">Full Name</label>
                <input 
                  type="text" 
                  name="name" 
                  required
                  placeholder="Ex: Rahul Sharma" 
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-black border border-zinc-700 rounded-xl px-5 py-4 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder-zinc-600"
                />
            </div>
            <div className="space-y-2 text-left">
                <label className="text-sm font-medium text-gray-400 ml-1">Phone Number</label>
                <input 
                  type="tel" 
                  name="phone" 
                  required
                  placeholder="Ex: 9876543210" 
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full bg-black border border-zinc-700 rounded-xl px-5 py-4 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder-zinc-600"
                />
            </div>
        </div>

        {/* Age & Gender Row */}
        <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2 text-left">
                <label className="text-sm font-medium text-gray-400 ml-1">Age</label>
                <input 
                  type="number" 
                  name="age" 
                  required
                  placeholder="Ex: 24" 
                  value={formData.age}
                  onChange={handleChange}
                  className="w-full bg-black border border-zinc-700 rounded-xl px-5 py-4 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder-zinc-600"
                />
            </div>
            <div className="space-y-2 text-left">
                <label className="text-sm font-medium text-gray-400 ml-1">Gender</label>
                <select 
                  name="gender" 
                  value={formData.gender}
                  onChange={handleChange}
                  className="w-full bg-black border border-zinc-700 rounded-xl px-5 py-4 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all cursor-pointer"
                >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                </select>
            </div>
        </div>

        {/* Goal Selection */}
        <div className="space-y-2 text-left">
            <label className="text-sm font-medium text-gray-400 ml-1">Primary Goal</label>
            <select 
              name="goal" 
              value={formData.goal}
              onChange={handleChange}
              className="w-full bg-black border border-zinc-700 rounded-xl px-5 py-4 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all cursor-pointer"
            >
                <option value="Fat Loss">Fat Loss (Weight Loss)</option>
                <option value="Muscle Building">Muscle Building (Bulking)</option>
                <option value="Body Recomposition">Body Recomposition (Fat Loss + Muscle)</option>
                <option value="General Fitness">General Fitness & Health</option>
            </select>
        </div>

        {/* Optional Message */}
        <div className="space-y-2 text-left">
            <label className="text-sm font-medium text-gray-400 ml-1">Any Medical Issues? (Optional)</label>
            <textarea 
              name="message" 
              rows="3"
              placeholder="Ex: Lower back pain, Thyroid, etc." 
              value={formData.message}
              onChange={handleChange}
              className="w-full bg-black border border-zinc-700 rounded-xl px-5 py-4 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder-zinc-600 resize-none"
            ></textarea>
        </div>

        {/* --- PREMIUM SUBMIT BUTTON --- */}
        <button 
            type="submit" 
            className="w-full group bg-primary text-black font-extrabold text-lg py-5 rounded-xl shadow-[0_0_20px_rgba(250,204,21,0.4)] hover:bg-white hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(250,204,21,0.6)] transition-all duration-300 flex items-center justify-center gap-3"
        >
            <span>Send Request on WhatsApp</span>
            <svg className="w-6 h-6 group-hover:rotate-[-15deg] transition-transform duration-300" fill="currentColor" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.21l0 0z"/>
            </svg>
        </button>

      </form>
    </div>
  );
};

export default ContactForm;