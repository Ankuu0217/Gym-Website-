import React, { useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Terms = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Navbar />
      <section className="bg-black text-white py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-8 text-primary">Terms & Conditions</h1>
          
          <div className="space-y-6 text-gray-300 leading-relaxed">
            <p><strong>Last Updated: January 2026</strong></p>
            
            <h3 className="text-xl font-bold text-white mt-6">1. Introduction</h3>
            <p>Welcome to House of Fitness. By accessing our website and purchasing our coaching services, you agree to be bound by these Terms and Conditions.</p>

            <h3 className="text-xl font-bold text-white mt-6">2. Health Disclaimer</h3>
            <p>You acknowledge that participation in physical exercise involves a risk of injury. By signing up, you confirm that you are physically fit and have no medical condition that prevents you from exercising. We recommend consulting a doctor before starting any new diet or training program.</p>

            <h3 className="text-xl font-bold text-white mt-6">3. No Guarantees</h3>
            <p>While we provide the best science-based plans, results vary from person to person depending on consistency, genetics, and effort. We do not guarantee specific weight loss or muscle gain figures.</p>

            <h3 className="text-xl font-bold text-white mt-6">4. Payments & Refunds</h3>
            <p>All payments for coaching plans are 100% upfront and non-refundable. Once a diet/workout plan has been sent to you, no refunds will be issued under any circumstances.</p>

            <h3 className="text-xl font-bold text-white mt-6">5. Intellectual Property</h3>
            <p>The diet plans, workout routines, and guides provided to you are for your personal use only. Sharing, selling, or distributing them is strictly prohibited.</p>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default Terms;