import ContactForm from "../components/ContactForm";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Contact = () => {
  return (
    <>
      <Navbar />
      <section id="contact" className="min-h-screen pt-32 pb-20 bg-black text-white text-center relative overflow-hidden">
        
        {/* Background Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -z-10"></div>

        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Start Your <span className="text-primary">Transformation</span></h2>
          <p className="text-gray-400 mb-12 text-lg max-w-2xl mx-auto">
            Ready to build your dream physique? Fill out the form below and I'll get back to you with a personalized plan.
          </p>
          
          <ContactForm />
        </div>
      </section>
      <Footer />
    </>
  );
};

export default Contact;