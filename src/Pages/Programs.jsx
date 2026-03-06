import React from 'react';
import { useNavigate } from 'react-router-dom';

const Programs = () => {
    const navigate = useNavigate();

    const plans = [
      {
        title: "4-Week Starter",
        subtitle: "Kickstart Your Journey",
        desc: "Ideal for beginners who want to build a solid foundation and learn the basics of nutrition and training.",
        popular: false,
        features: [
            "Customized Diet Plan",
            "Home or Gym Workout",
            "Bi-Weekly Check-ins",
            "Supplement Guidance",
            "WhatsApp Support"
        ]
      },
      {
        title: "12-Week Transformation",
        subtitle: "The Complete Package",
        desc: "Our most successful program designed for serious fat loss, muscle gain, and a complete lifestyle shift.",
        popular: true,
        features: [
            "Advanced Diet Strategy",
            "Hypertrophy/Fat Loss Training",
            "Weekly Detailed Check-ins",
            "Form Correction Analysis",
            "Priority 24/7 Support",
            "Maintenance Guide (Post-Plan)"
        ]
      },
      {
        title: "24-Week Premium",
        subtitle: "Lifestyle Mastery",
        desc: "For those who want long-term accountability and a physique that stays with them forever.",
        popular: false,
        features: [
            "Everything in 12-Week Plan",
            "Recipe Book Included",
            "Travel & Event Management",
            "Video Call Consultations",
            "Mindset & Habit Coaching"
        ]
      },
    ];
  
    return (
      <section id="programs" className="py-24 px-6 relative bg-black overflow-hidden">
         {/* Background Ambience */}
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] -z-10"></div>

        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-6">
              Choose Your <span className="text-primary">Path</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Select a plan that fits your goals. No matter which one you pick, 
              <span className="text-white font-semibold"> 100% results are guaranteed.</span>
            </p>
          </div>
          
          {/* Cards Grid */}
          <div className="grid md:grid-cols-3 gap-8 items-start">
            {plans.map((plan, index) => (
              <div 
                key={index} 
                className={`relative group rounded-2xl p-8 transition-all duration-500 border 
                    ${plan.popular 
                        ? 'bg-zinc-900 border-primary shadow-glow scale-105 z-10' 
                        : 'bg-black border-zinc-800 hover:border-zinc-600 hover:-translate-y-2'
                    }`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-black text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest shadow-lg">
                    Most Popular
                  </div>
                )}

                {/* Card Header */}
                <div className="mb-6">
                    <h3 className={`text-2xl font-bold mb-2 ${plan.popular ? 'text-primary' : 'text-white'}`}>
                        {plan.title}
                    </h3>
                    <p className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-4">
                        {plan.subtitle}
                    </p>
                    <p className="text-gray-400 text-sm leading-relaxed border-b border-zinc-800 pb-6">
                        {plan.desc}
                    </p>
                </div>

                {/* Features List */}
                <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-gray-300">
                            {/* Gold Checkmark Icon */}
                            <svg className="w-5 h-5 text-primary flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                            </svg>
                            {feature}
                        </li>
                    ))}
                </ul>
                
                {/* Action Button */}
                <button 
                  onClick={() => navigate('/join-plan', { state: { planName: plan.title } })}
                  className={`w-full py-4 rounded-xl font-bold text-sm tracking-wide transition-all duration-300 
                    ${plan.popular 
                        ? 'bg-primary text-black hover:bg-white hover:scale-[1.02] shadow-lg' 
                        : 'bg-zinc-800 text-white hover:bg-white hover:text-black border border-zinc-700'
                    }`}
                >
                  JOIN PROGRAM
                </button>
              
              </div>
            ))}
          </div>
        </div>
      </section>
    );
};
  
export default Programs;