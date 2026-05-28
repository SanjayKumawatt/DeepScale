import React from 'react';
import { motion } from 'framer-motion';

const PrivacyPolicy = () => {
  return (
    <div className="pb-32 bg-[#f7f7f5] text-neutral-900 min-h-screen">
      <section className="pt-24 pb-12 lg:pt-32 lg:pb-16 px-6 lg:px-12 max-w-4xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          
          <h1 className="text-4xl md:text-5xl font-medium tracking-tight text-black leading-tight mb-12">
            Privacy Policy
          </h1>

          <div className="prose prose-neutral max-w-none text-lg text-neutral-800 space-y-8">
            <p>
              DEEPSCALE PRIVATE LIMITED, incorporated in 2026 and operating from our registered office in Anantnag, Jammu & Kashmir, provides this privacy policy to explain our data practices for our website and our developing operational software and pilot program. We value transparency and want you to understand exactly how we handle your information during our active development phase.
            </p>

            <h3 className="text-xl font-bold text-black mt-10 mb-4">Information Collection and Purpose</h3>
            <p>
              We collect basic contact and professional information when you voluntarily submit forms to request beta access, inquire about our infrastructure, or ask technical questions. This information typically includes your name, professional email address, company name, and details regarding your current operational workflows. We use this data strictly and solely to communicate with you regarding our platform, to evaluate your organization's fit for our pilot program, and to provide direct engineering support.
            </p>

            <h3 className="text-xl font-bold text-black mt-10 mb-4">Data Processing and Third-Party Sharing</h3>
            <p>
              We act solely as a technology startup building workflow tools. We do not, and will not, sell your data to third-party marketing agencies, advertisers, or data brokers. The information you provide remains within our internal development and operations teams. We may occasionally use highly vetted, essential third-party service providers (such as cloud hosting infrastructure) strictly to operate our website and beta environments, and they are restricted from using your data for any other purpose.
            </p>

            <h3 className="text-xl font-bold text-black mt-10 mb-4">Security Commitments for Unreleased Software</h3>
            <p>
              As our platform is currently in active beta development, we are focused on establishing solid technical foundations. While we cannot guarantee the security environments of a legacy enterprise software company at this stage, we are completely committed to applying appropriate, industry-standard security measures upon our official commercial launch to protect all user and client data. We take reasonable precautions in our current staging environments to prevent unauthorized access to the information you share with us.
            </p>

            <h3 className="text-xl font-bold text-black mt-10 mb-4">User Rights and Data Deletion</h3>
            <p>
              You have full rights and absolute control over your personal data. You may request to see, review, correct, update, or completely delete any personal or professional information we currently hold about you at any time. We believe in keeping data only as long as it is necessary for our beta evaluation. To exercise these data deletion rights, or if you have any privacy-related questions about our ongoing development, please contact us directly at contact@deepscalesoftserves.in. We ensure a response to all data-related requests within 30 days of receipt.
            </p>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default PrivacyPolicy;