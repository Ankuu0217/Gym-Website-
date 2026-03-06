import React from 'react';

const Marquee = () => {
  const text = "TRAIN HARD • EAT CLEAN • SLEEP WELL • NO EXCUSES • BE CONSISTENT • TRUST THE PROCESS • ";

  return (
    <div className="bg-primary border-y-4 border-black overflow-hidden relative z-20">
      <div className="py-3 animate-marquee whitespace-nowrap">
        {/* Text ko repeat kiya taaki loop smooth chale */}
        <span className="text-black font-extrabold text-xl md:text-2xl uppercase tracking-widest px-4">
          {text} {text} {text} {text} {text}
        </span>
      </div>
    </div>
  );
};

export default Marquee;