import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Company = () => {
  // Animation config for smooth, subtle reveal
  const fadeUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-50px" },
    transition: { duration: 0.6, ease: "easeOut" }
  };

  return (
    <div className="pb-32 bg-[#f7f7f5] text-neutral-900 overflow-hidden">
      
      {/* ---------------------------------------------------------------------------
          PAGE HEADER
      --------------------------------------------------------------------------- */}
      <section className="pt-24 pb-16 lg:pt-32 lg:pb-20 px-6 lg:px-12 max-w-6xl mx-auto">
        <motion.div {...fadeUp}>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-black leading-tight max-w-4xl">
            Business operations scale fast. The software running them should keep up.
          </h1>
        </motion.div>
      </section>

      {/* ---------------------------------------------------------------------------
          SECTION 1: THE ORIGIN (Text Left, Image Right)
      --------------------------------------------------------------------------- */}
      <section className="px-6 lg:px-12 max-w-6xl mx-auto mb-24 border-t border-neutral-300 pt-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div {...fadeUp} className="order-2 lg:order-1">
            <h2 className="text-sm font-bold uppercase tracking-widest text-neutral-500 mb-6">
              The Origin
            </h2>
            <div className="prose prose-neutral max-w-none text-lg text-neutral-800 space-y-6">
              <p>
                When we looked closely at how modern businesses handled internal workflows, we noticed a massive gap. Companies were using cutting-edge tools for marketing and sales, but relying on outdated, slow, and overly complex manual processes to manage their internal operations. 
              </p>
              <p>
                The friction between a decision and its execution was largely administrative. We formed DeepScale to fix this exact gap. We are a fresh, early-stage technology startup completely obsessed with building infrastructure that gets out of the way and lets companies operate efficiently.
              </p>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="order-1 lg:order-2"
          >
            {/* Pexels Image - Abstract Office/Planning - Matte/Grayscale Effect */}
            <div className="aspect-[4/3] bg-neutral-200 overflow-hidden border border-neutral-300">
              <img 
                src="https://images.pexels.com/photos/3182781/pexels-photo-3182781.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                alt="Early stage startup planning" 
                className="w-full h-full object-cover  hover:grayscale-0 transition-all duration-700 ease-in-out"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ---------------------------------------------------------------------------
          SECTION 2: OPERATIONS & ENGINEERING (Image Left, Text Right)
      --------------------------------------------------------------------------- */}
      <section className="px-6 lg:px-12 max-w-6xl mx-auto mb-24 border-t border-neutral-300 pt-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="hidden lg:block"
          >
            {/* Pexels Image - Code/Development - Matte/Grayscale Effect */}
            <div className="aspect-square bg-neutral-200 overflow-hidden border border-neutral-300">
              <img 
                src="https://images.pexels.com/photos/19895919/pexels-photo-19895919.jpeg" 
                alt="Engineering environment" 
                className="w-full h-full object-cover  hover:grayscale-0 transition-all duration-700 ease-in-out"
              />
            </div>
          </motion.div>

          <motion.div {...fadeUp} className="space-y-16">
            
            {/* Company Details */}
            <div>
              <h2 className="text-sm font-bold uppercase tracking-widest text-neutral-500 mb-6">
                Company & Operational Details
              </h2>
              <div className="prose prose-neutral max-w-none text-lg text-neutral-800 space-y-6">
                <p>
                  DEEPSCALE PRIVATE LIMITED was officially incorporated in 2026. We are a young technology startup with a sharp focus. Our registered legal office is located in Anantnag, Jammu & Kashmir. 
                </p>
                <p>
                  We are actively developing our core backend infrastructure and designing our interfaces. Rather than hiding behind corporate jargon, we are building in public, currently onboarding our first cohort of pilot users to test our systems in real-world environments.
                </p>
              </div>
            </div>

            {/* Engineering Approach */}
            <div>
              <h2 className="text-sm font-bold uppercase tracking-widest text-neutral-500 mb-6">
                Our Approach to Engineering
              </h2>
              <div className="prose prose-neutral max-w-none text-lg text-neutral-800 space-y-6">
                <p>
                  Software is only as good as the infrastructure it runs on. Our team combines operational empathy with technical execution. We are currently working in tight sprints-actively architecting the database schema, defining our automation rules, and deploying our beta platform to early staging environments.
                </p>
              </div>
            </div>

          </motion.div>
        </div>
      </section>

      {/* ---------------------------------------------------------------------------
          BOTTOM CTA
      --------------------------------------------------------------------------- */}
      <section className="px-6 lg:px-12 max-w-6xl mx-auto border-t border-neutral-300 pt-16">
        <motion.div {...fadeUp} className="bg-white border border-neutral-200 p-10 md:p-14 flex flex-col items-start">
          <h2 className="text-2xl md:text-3xl font-medium tracking-tight text-black mb-4">
            Have questions about our operations?
          </h2>
          <p className="text-lg text-neutral-700 mb-8 max-w-2xl">
            We value direct communication. Reach out to our team to discuss our infrastructure, current sprints, or technical implementations.
          </p>
          <Link
            to="/reach-us"
            className="inline-flex items-center justify-center px-8 py-4 bg-black text-white text-base font-medium hover:bg-neutral-800 transition-colors"
          >
            Start The Conversation
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </motion.div>
      </section>

    </div>
  );
};

export default Company;