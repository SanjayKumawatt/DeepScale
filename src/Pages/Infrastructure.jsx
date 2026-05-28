import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Zap, Database } from 'lucide-react';
import { Link } from 'react-router-dom';

const Infrastructure = () => {
  // Smooth fade-in animation for sections
  const fadeUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-50px" },
    transition: { duration: 0.6, ease: "easeOut" }
  };

  return (
    <div className="pb-32 bg-[#f7f7f5] text-neutral-900">
      
      {/* ---------------------------------------------------------------------------
          PAGE INTRO
      --------------------------------------------------------------------------- */}
      <section className="pt-24 pb-16 lg:pt-32 lg:pb-24 px-6 lg:px-12 max-w-4xl mx-auto">
        <motion.div {...fadeUp}>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-black leading-tight mb-8">
            Focused engineering for internal operations. Not generic AI wrappers.
          </h1>
          <p className="text-lg md:text-xl text-neutral-700 leading-relaxed">
            We are not trying to build generic tools for every industry. DeepScale is being engineered exclusively for the daily realities of B2B operations and workflow management. By narrowing our focus, we can build deeper, more reliable infrastructure. Here is a detailed look at how our platform is being designed to handle your internal logic and scale with your company.
          </p>
        </motion.div>
      </section>

      {/* ---------------------------------------------------------------------------
          CAPABILITY 1
      --------------------------------------------------------------------------- */}
      <section className="px-6 lg:px-12 max-w-4xl mx-auto mb-20 border-t border-neutral-300 pt-16">
        <motion.div {...fadeUp}>
          <div className="flex items-center gap-4 mb-8">
            <Layers className="w-8 h-8 text-black" />
            <h2 className="text-3xl font-medium tracking-tight text-black">
              Capability 1: Centralised Workflow Ingestion
            </h2>
          </div>
          
          <div className="space-y-10">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-neutral-500 mb-3">The Status Quo</h3>
              <p className="text-lg text-neutral-800 leading-relaxed">
                Data and task requests arrive randomly from different departments, software tools, and communication channels. This fragmentation makes it incredibly difficult to track operational bottlenecks, leading to delayed decisions.
              </p>
            </div>
            
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-neutral-500 mb-3">The Technical Challenge</h3>
              <p className="text-lg text-neutral-800 leading-relaxed">
                Centralising fragmented data streams and internal requests without causing duplicate entries or interrupting existing databases.
              </p>
            </div>

            <div className="bg-white border border-neutral-200 p-8">
              <h3 className="text-sm font-bold uppercase tracking-widest text-black mb-3">Our Implementation</h3>
              <p className="text-lg text-neutral-800 leading-relaxed">
                Our MVP platform is actively testing workflow pipelines that aggregate internal operations into one unified environment. We are building systems designed to automatically parse incoming tasks, tagging and routing them based on priority and department before a manager even opens their dashboard.
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ---------------------------------------------------------------------------
          CAPABILITY 2
      --------------------------------------------------------------------------- */}
      <section className="px-6 lg:px-12 max-w-4xl mx-auto mb-20 border-t border-neutral-300 pt-16">
        <motion.div {...fadeUp}>
          <div className="flex items-center gap-4 mb-8">
            <Zap className="w-8 h-8 text-black" />
            <h2 className="text-3xl font-medium tracking-tight text-black">
              Capability 2: Logic-Based Automation & Queueing
            </h2>
          </div>
          
          <div className="space-y-10">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-neutral-500 mb-3">The Status Quo</h3>
              <p className="text-lg text-neutral-800 leading-relaxed">
                Moving a routine task from Step A to Step B often requires constant manual approvals, endless internal emails, and human oversight. When teams get busy, internal processes stall.
              </p>
            </div>
            
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-neutral-500 mb-3">The Technical Challenge</h3>
              <p className="text-lg text-neutral-800 leading-relaxed">
                Building a reliable background job processing system that triggers operational actions at the exact right time without manual intervention.
              </p>
            </div>

            <div className="bg-white border border-neutral-200 p-8">
              <h3 className="text-sm font-bold uppercase tracking-widest text-black mb-3">Our Implementation</h3>
              <p className="text-lg text-neutral-800 leading-relaxed">
                We are developing a robust automation engine. Pilot users are currently testing beta features that trigger automated status updates and task routing. We are designing the architecture to handle asynchronous internal tasks reliably, reducing human bottlenecks.
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ---------------------------------------------------------------------------
          CAPABILITY 3
      --------------------------------------------------------------------------- */}
      <section className="px-6 lg:px-12 max-w-4xl mx-auto mb-24 border-t border-neutral-300 pt-16">
        <motion.div {...fadeUp}>
          <div className="flex items-center gap-4 mb-8">
            <Database className="w-8 h-8 text-black" />
            <h2 className="text-3xl font-medium tracking-tight text-black">
              Capability 3: Data Parsing & Insight Generation
            </h2>
          </div>
          
          <div className="space-y-10">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-neutral-500 mb-3">The Status Quo</h3>
              <p className="text-lg text-neutral-800 leading-relaxed">
                Business leaders often operate in the dark, lacking clear visibility into operational bottlenecks because extracting actionable insights requires writing complex SQL queries.
              </p>
            </div>
            
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-neutral-500 mb-3">The Technical Challenge</h3>
              <p className="text-lg text-neutral-800 leading-relaxed">
                Structuring the processing logic to allow for fast extraction of text-based insights from raw numerical data without slowing down the primary monitoring application.
              </p>
            </div>

            <div className="bg-white border border-neutral-200 p-8">
              <h3 className="text-sm font-bold uppercase tracking-widest text-black mb-3">Our Implementation</h3>
              <p className="text-lg text-neutral-800 leading-relaxed">
                The DeepScale infrastructure includes an early-stage analytics module designed to parse workflow data. While currently in its basic form, we are designing this module to eventually give operations teams clear, readable insights into their daily performance and system statuses.
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ---------------------------------------------------------------------------
          BOTTOM CTA
      --------------------------------------------------------------------------- */}
      <section className="px-6 lg:px-12 max-w-4xl mx-auto border-t border-neutral-300 pt-16">
        <motion.div {...fadeUp} className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-medium text-black mb-2">Want to see our architecture in action?</h3>
            <p className="text-neutral-700">Join our private pilot program to test these workflows.</p>
          </div>
          <Link
            to="/platform-access"
            className="inline-flex items-center justify-center px-6 py-3.5 bg-black text-white text-base font-medium hover:bg-neutral-800 transition-colors whitespace-nowrap"
          >
            Apply for Pilot Access
          </Link>
        </motion.div>
      </section>

    </div>
  );
};

export default Infrastructure;