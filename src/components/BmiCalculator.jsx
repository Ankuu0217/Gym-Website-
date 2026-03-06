import React, { useState } from 'react';

const BmiCalculator = () => {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmi, setBmi] = useState(null);
  const [message, setMessage] = useState('');

  const calculateBmi = (e) => {
    e.preventDefault();
    if (weight && height) {
      // Height in meters
      const h = height / 100;
      const bmiValue = (weight / (h * h)).toFixed(1);
      setBmi(bmiValue);

      if (bmiValue < 18.5) setMessage("Underweight - You need a Bulking Plan!");
      else if (bmiValue >= 18.5 && bmiValue < 24.9) setMessage("Healthy - Maintain it with our Standard Plan.");
      else if (bmiValue >= 25 && bmiValue < 29.9) setMessage("Overweight - You need a Fat Loss Plan.");
      else setMessage("Obese - Let's start your Transformation ASAP.");
    }
  };

  return (
    <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-2xl max-w-xl mx-auto my-12 text-center shadow-lg">
      <h3 className="text-2xl font-bold text-white mb-6">Check Your <span className="text-primary">BMI</span></h3>
      <form onSubmit={calculateBmi} className="flex flex-col gap-4">
        <div className="flex gap-4">
            <input 
              type="number" 
              placeholder="Weight (kg)" 
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className="w-full p-3 bg-black border border-zinc-700 rounded text-white focus:border-primary outline-none"
            />
            <input 
              type="number" 
              placeholder="Height (cm)" 
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              className="w-full p-3 bg-black border border-zinc-700 rounded text-white focus:border-primary outline-none"
            />
        </div>
        <button type="submit" className="bg-primary text-black font-bold py-3 rounded hover:bg-white transition">Calculate Now</button>
      </form>

      {bmi && (
        <div className="mt-6 p-4 bg-black rounded border border-primary/30">
          <p className="text-gray-400 text-sm">Your BMI Score</p>
          <div className="text-4xl font-extrabold text-white my-2">{bmi}</div>
          <p className="text-primary font-medium">{message}</p>
        </div>
      )}
    </div>
  );
};

export default BmiCalculator;