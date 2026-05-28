import React from 'react';
import { motion } from 'framer-motion';

const TermsOfUse = () => {
  return (
    <div className="pb-32 bg-[#f7f7f5] text-neutral-900 min-h-screen">
      <section className="pt-24 pb-12 lg:pt-32 lg:pb-16 px-6 lg:px-12 max-w-4xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          
          <h1 className="text-4xl md:text-5xl font-medium tracking-tight text-black leading-tight mb-12">
            Terms of Use
          </h1>

          <div className="prose prose-neutral max-w-none text-lg text-neutral-800 space-y-8">
            <p>
              These terms govern your use of the DeepScale website and our beta platform services. DEEPSCALE PRIVATE LIMITED, incorporated in 2026 and operating from our registered office in Anantnag, Jammu & Kashmir, provides this website strictly as an informational resource about our developing operational software and our ongoing pilot program.
            </p>

            <h3 className="text-xl font-bold text-black mt-10 mb-4">Pilot Program and Beta Services</h3>
            <p>
              DeepScale is an early-stage startup actively building a Minimum Viable Product (MVP). By applying for or participating in our pilot program, you understand that our software is in a testing phase. We do not claim to provide uninterrupted, error-free operational software at this stage. Our staging environments may experience downtime, feature changes, or data resets as our engineering team refines the core data-routing algorithms. The platform is provided strictly for evaluation and feedback purposes.
            </p>

            <h3 className="text-xl font-bold text-black mt-10 mb-4">Intellectual Property Rights</h3>
            <p>
              All content displayed on this website, including our text, layout, graphic designs, and descriptions of our technical architecture, are the intellectual property of DEEPSCALE PRIVATE LIMITED. You may view and interact with our informational resources, but you may not duplicate, copy, reproduce, or distribute our proprietary content or software infrastructure details without explicit written consent from our founding team.
            </p>

            <h3 className="text-xl font-bold text-black mt-10 mb-4">Acceptable Use of Our Resources</h3>
            <p>
              We ask that you interact with our website and any provided beta access responsibly. Users must not attempt to compromise our staging environments, send automated spam through our contact forms, or try to access areas of our infrastructure that are not publicly available. We reserve the right to deny beta access or restrict website usage for any individual or organization that attempts to disrupt our ongoing development sprints.
            </p>

            <h3 className="text-xl font-bold text-black mt-10 mb-4">Limitations of Liability</h3>
            <p>
              Because we are currently engineering this platform and operating in an early testing phase, the information and services on this website are provided strictly "as is" and without warranties of any kind. DEEPSCALE PRIVATE LIMITED will not be held liable for any direct or indirect business interruptions, data loss, or operational bottlenecks that may occur from using our informational website or participating in our beta software tests.
            </p>

            <h3 className="text-xl font-bold text-black mt-10 mb-4">Governing Law and Jurisdiction</h3>
            <p>
              We operate transparently from our base in India. Any legal matters, inquiries, or disputes relating to this website, our data practices, our intellectual property, or our early-stage services shall be governed exclusively by the laws of India, and fall strictly and exclusively under the jurisdiction of the courts in Anantnag, Jammu & Kashmir.
            </p>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default TermsOfUse;