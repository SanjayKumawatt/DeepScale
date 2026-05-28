import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MapPin, Building, CheckCircle2, Info } from 'lucide-react';

const ReachUs = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showToast, setShowToast] = useState(false);

  // Form submission handler
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulating network request
    setTimeout(() => {
      setIsSubmitting(false);
      setShowToast(true);
      
      // Auto hide toast after 2 seconds
      setTimeout(() => {
        setShowToast(false);
      }, 2000);
      
      e.target.reset();
    }, 500);
  };

  return (
    <div className="pb-32 bg-[#f7f7f5] text-neutral-900 min-h-screen relative overflow-hidden">
      
      {/* ---------------------------------------------------------------------------
          CUSTOM SIDE TOAST NOTIFICATION
      --------------------------------------------------------------------------- */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed top-24 right-6 lg:right-12 z-50 bg-black text-white px-6 py-5 shadow-lg flex items-center gap-4 border border-neutral-800"
          >
            <CheckCircle2 className="w-6 h-6 text-emerald-400" />
            <span className="text-base font-medium">Your message has been sent successfully.</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ---------------------------------------------------------------------------
          PAGE HEADER
      --------------------------------------------------------------------------- */}
      <section className="pt-24 pb-12 lg:pt-32 lg:pb-16 px-6 lg:px-12 max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-black leading-tight max-w-4xl mb-8">
            Let's discuss your operational workflow.
          </h1>
        </motion.div>
      </section>

      {/* ---------------------------------------------------------------------------
          MAIN CONTENT GRID
      --------------------------------------------------------------------------- */}
      <section className="px-6 lg:px-12 max-w-7xl mx-auto border-t border-neutral-300 pt-16">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          
          {/* LEFT SIDE - STRICT CONTENT & CONTACT INFO */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            className="space-y-16"
          >
            <div>
              <p className="text-lg md:text-xl text-neutral-800 leading-relaxed mb-8">
                Before you reach out to our team via the form, here are three important things to know about how we operate:
              </p>
              
              <div className="space-y-8">
                <div className="border-l-4 border-neutral-300 pl-6">
                  <h3 className="text-lg font-semibold text-black mb-2 flex items-center gap-2">
                    <Info className="w-5 h-5 text-neutral-500" />
                    Limited Capacity
                  </h3>
                  <p className="text-base text-neutral-700 leading-relaxed">
                    We are currently onboarding a very limited number of pilot users to ensure our processing logic and routing systems remain stable during early testing.
                  </p>
                </div>
                
                <div className="border-l-4 border-neutral-300 pl-6">
                  <h3 className="text-lg font-semibold text-black mb-2 flex items-center gap-2">
                    <Info className="w-5 h-5 text-neutral-500" />
                    Specific Focus
                  </h3>
                  <p className="text-base text-neutral-700 leading-relaxed">
                    We focus strictly on building workflow automation and monitoring solutions for B2B operations.
                  </p>
                </div>

                <div className="border-l-4 border-neutral-300 pl-6">
                  <h3 className="text-lg font-semibold text-black mb-2 flex items-center gap-2">
                    <Info className="w-5 h-5 text-neutral-500" />
                    Direct Communication
                  </h3>
                  <p className="text-base text-neutral-700 leading-relaxed">
                    We value your time. When you reach out, you will speak directly with our team about technical implementations and workflow challenges, not a sales representative.
                  </p>
                </div>
              </div>
            </div>

            {/* Exact Contact Details from Master Document */}
            <div className="bg-white border border-neutral-200 p-10 space-y-8">
              <h3 className="text-base font-bold uppercase tracking-widest text-black mb-6">
                Contact Information
              </h3>
              
              <div className="flex items-start gap-5">
                <Building className="w-6 h-6 text-neutral-900 mt-0.5" />
                <div>
                  <p className="text-base font-bold text-black uppercase">DEEPSCALE PRIVATE LIMITED</p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <Mail className="w-6 h-6 text-neutral-900 mt-0.5" />
                <div>
                  <p className="text-base font-medium text-black">Email</p>
                  <p className="text-base text-neutral-700">contact@deepscalesoftserves.in</p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <MapPin className="w-6 h-6 text-neutral-900 mt-0.5" />
                <div>
                  <p className="text-base font-medium text-black">Registered Address</p>
                  <p className="text-base text-neutral-700 leading-relaxed max-w-sm">
                    Kehar Pora Kokernag, Anantnag, Nambal, Baramulla, Nambal, Jammu & Kashmir, India, 192125.
                  </p>
                </div>
              </div>

            </div>
          </motion.div>

          {/* RIGHT SIDE - EXTENDED, READABLE FORM */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="bg-white border border-neutral-200 p-10 md:p-12 shadow-sm">
              <div className="space-y-8">
                
                {/* Full Name */}
                <div>
                  <label htmlFor="fullName" className="block text-base font-semibold text-black mb-3">Full Name</label>
                  <input 
                    type="text" 
                    id="fullName" 
                    required
                    placeholder="Enter your full name" 
                    className="w-full bg-[#f7f7f5] border border-neutral-300 px-5 py-4 text-base text-black focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors"
                  />
                </div>

                {/* Work Email */}
                <div>
                  <label htmlFor="workEmail" className="block text-base font-semibold text-black mb-3">Work Email Address</label>
                  <input 
                    type="email" 
                    id="workEmail" 
                    required
                    placeholder="Enter your professional email" 
                    className="w-full bg-[#f7f7f5] border border-neutral-300 px-5 py-4 text-base text-black focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors"
                  />
                </div>

                {/* Grid for Company & Role */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <label htmlFor="companyName" className="block text-base font-semibold text-black mb-3">Company Name</label>
                    <input 
                      type="text" 
                      id="companyName" 
                      required
                      placeholder="Enter company name" 
                      className="w-full bg-[#f7f7f5] border border-neutral-300 px-5 py-4 text-base text-black focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="jobRole" className="block text-base font-semibold text-black mb-3">Your Designation</label>
                    <input 
                      type="text" 
                      id="jobRole" 
                      required
                      placeholder="Enter your current role" 
                      className="w-full bg-[#f7f7f5] border border-neutral-300 px-5 py-4 text-base text-black focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors"
                    />
                  </div>
                </div>

                {/* Current Toolset (New Field for Context) */}
                <div>
                  <label htmlFor="currentTools" className="block text-base font-semibold text-black mb-3">Current Operations Software</label>
                  <input 
                    type="text" 
                    id="currentTools" 
                    required
                    placeholder="e.g., Spreadsheets, Legacy ERP, Custom built tools" 
                    className="w-full bg-[#f7f7f5] border border-neutral-300 px-5 py-4 text-base text-black focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors"
                  />
                </div>

                {/* Workflow Challenge - Large Text Area */}
                <div>
                  <label htmlFor="challenge" className="block text-base font-semibold text-black mb-3">Current Biggest Workflow Challenge</label>
                  <textarea 
                    id="challenge" 
                    required
                    rows="6"
                    placeholder="Describe the repetitive tasks, manual bottlenecks, or data silos that are slowing down your daily operations..." 
                    className="w-full bg-[#f7f7f5] border border-neutral-300 px-5 py-4 text-base text-black focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors resize-none"
                  ></textarea>
                </div>

                {/* Submit Button */}
                <div className="pt-6">
                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center px-8 py-5 bg-black text-white text-lg font-medium hover:bg-neutral-800 transition-colors disabled:bg-neutral-400 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? "Sending your details..." : "Send My Question"}
                  </button>
                </div>

              </div>
            </form>
          </motion.div>
          
        </div>
      </section>
    </div>
  );
};

export default ReachUs;