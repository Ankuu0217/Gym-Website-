import React, { useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Privacy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Navbar />
      <section className="bg-black text-white py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-8 text-primary">Privacy Policy</h1>
          
          <div className="space-y-6 text-gray-300 leading-relaxed">
            <p><strong>Last Updated: January 2026</strong></p>
            
            <h3 className="text-xl font-bold text-white mt-6">1. Information We Collect</h3>
            <p>We collect personal information such as your name, email, phone number, age, weight, and health details when you sign up for our coaching program. This information is used solely to create your personalized plan.</p>

            <h3 className="text-xl font-bold text-white mt-6">2. How We Use Your Data</h3>
            <p>Your data is used to:</p>
            <ul className="list-disc pl-6 space-y-2">
                <li>Design your custom diet and workout plan.</li>
                <li>Track your progress during weekly check-ins.</li>
                <li>Send important updates regarding your coaching.</li>
            </ul>

            <h3 className="text-xl font-bold text-white mt-6">3. Data Protection</h3>
            <p>We take your privacy seriously. Your photos and personal stats are never shared publicly without your explicit permission (e.g., for transformations). We do not sell your data to third parties.</p>

            <h3 className="text-xl font-bold text-white mt-6">4. Contact Us</h3>
            <p>If you have any questions regarding your privacy, please contact us at support@houseoffitness.com.</p>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default Privacy;