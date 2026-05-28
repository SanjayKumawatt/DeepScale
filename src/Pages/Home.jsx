import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Terminal, GitMerge, Activity, Server, CheckCircle2 } from 'lucide-react';

const Home = () => {
  // Animation config for smooth, subtle reveal
  const fadeUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-50px" },
    transition: { duration: 0.6, ease: "easeOut" }
  };

  return (
    <div className="pb-32 bg-[#f7f7f5] text-neutral-900">
      
      {/* ---------------------------------------------------------------------------
          SECTION 1: HERO 
      --------------------------------------------------------------------------- */}
      <section className="pt-24 pb-20 lg:pt-32 lg:pb-28 px-6 lg:px-12 max-w-6xl mx-auto">
        <motion.div {...fadeUp}>
          <p className="text-sm font-bold tracking-widest text-neutral-500 uppercase mb-6">
            Built specifically for modern internal workflows
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-black leading-tight mb-8">
            Managing daily operations shouldn't require fragmenting your data across a dozen different tools.
          </h1>
          <p className="text-lg md:text-xl text-neutral-700 leading-relaxed mb-10 max-w-4xl">
            We are actively building DeepScale - an early-stage infrastructure platform engineered to consolidate internal systems, automate repetitive decisions, and monitor workflows. We are currently testing pilot workloads to refine our core data-routing algorithms.
          </p>
          <div>
            <Link
              to="/platform-access"
              className="inline-flex items-center justify-center px-6 py-4 bg-black text-white text-base font-medium hover:bg-neutral-800 transition-colors"
            >
              Register Early Interest
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </motion.div>
      </section>

      {/* ---------------------------------------------------------------------------
          SECTION 2: CORE VALUE PROPOSITION 
      --------------------------------------------------------------------------- */}
      <section className="px-6 lg:px-12 max-w-6xl mx-auto mb-24 border-t border-neutral-300 pt-20">
        <motion.div {...fadeUp}>
          <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-black mb-8 max-w-3xl leading-snug">
            The problem with manual operations. And the infrastructure we are engineering to fix it.
          </h2>
          <div className="prose prose-neutral max-w-none text-lg text-neutral-700 space-y-6">
            <p>
              Growing businesses operate on speed, yet operations teams are often bogged down by administrative friction. Teams spend hours manually cross-checking databases, waiting for routine approvals, and trying to extract basic insights from siloed internal tools. Legacy enterprise software is often bloated with features nobody uses, requiring heavy engineering just to set up.
            </p>
            <p>
              We are engineering a lightweight, cloud-based platform that aims to eliminate this repetitive admin work. Our MVP platform focuses on one core operational goal: connecting your existing internal workflows to a single monitoring and automation environment. We are currently writing the logic that will allow operations managers to define automated rules for their daily pipelines without writing complex code.
            </p>
          </div>
        </motion.div>
      </section>

      {/* ---------------------------------------------------------------------------
          SECTION 3: CURRENT DEVELOPMENT FOCUS 
      --------------------------------------------------------------------------- */}
      <section className="px-6 lg:px-12 max-w-6xl mx-auto mb-24 border-t border-neutral-300 pt-20">
        <motion.div {...fadeUp}>
          <h2 className="text-2xl md:text-3xl font-medium tracking-tight text-black mb-12">
            What we are actively building in our current sprints:
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
            
            <div className="border-l-2 border-neutral-300 pl-6">
              <div className="flex items-center gap-3 mb-4">
                <GitMerge className="w-6 h-6 text-neutral-600" />
                <h3 className="text-xl font-semibold text-black tracking-tight">Workflow Automation Engine</h3>
              </div>
              <p className="text-base text-neutral-700 leading-relaxed">
                We are actively developing logic-based assignment systems. Once deployed, this infrastructure will ensure that routine internal tasks are automatically routed to the right department based on predefined operational rules.
              </p>
            </div>
            
            <div className="border-l-2 border-neutral-300 pl-6">
              <div className="flex items-center gap-3 mb-4">
                <Server className="w-6 h-6 text-neutral-600" />
                <h3 className="text-xl font-semibold text-black tracking-tight">Database Monitoring</h3>
              </div>
              <p className="text-base text-neutral-700 leading-relaxed">
                Knowing that data silos slow down decision-making, we are currently architecting secure read-only connections to common databases. Our goal is to help you monitor system statuses from one unified interface.
              </p>
            </div>

            <div className="border-l-2 border-neutral-300 pl-6">
              <div className="flex items-center gap-3 mb-4">
                <Activity className="w-6 h-6 text-neutral-600" />
                <h3 className="text-xl font-semibold text-black tracking-tight">Operational Insights</h3>
              </div>
              <p className="text-base text-neutral-700 leading-relaxed">
                We are building logic to parse raw operational data. Our engineering team is testing models that will eventually generate plain-text business insights from your daily workflow data, reducing manual reporting time.
              </p>
            </div>

            <div className="border-l-2 border-neutral-300 pl-6">
              <div className="flex items-center gap-3 mb-4">
                <Terminal className="w-6 h-6 text-neutral-600" />
                <h3 className="text-xl font-semibold text-black tracking-tight">Asynchronous Processing</h3>
              </div>
              <p className="text-base text-neutral-700 leading-relaxed">
                Our engineering team is testing background job processors to handle delayed tasks reliably, ensuring automated workflows trigger exactly when required without manual intervention.
              </p>
            </div>

          </div>
        </motion.div>
      </section>

      {/* ---------------------------------------------------------------------------
          SECTION 4: CORE CAPABILITIES (Added from Infrastructure Page)
      --------------------------------------------------------------------------- */}
      <section className="px-6 lg:px-12 max-w-6xl mx-auto mb-24 border-t border-neutral-300 pt-20">
        <motion.div {...fadeUp}>
          <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-black mb-12">
            Engineering for internal operations, not generic AI wrappers.
          </h2>
          
          <div className="space-y-16">
            <div>
              <h3 className="text-xl font-semibold text-black mb-3">Capability 1: Centralised Workflow Ingestion</h3>
              <p className="text-base text-neutral-700 mb-2"><strong className="text-neutral-900">The Status Quo:</strong> Data and task requests arrive randomly from different departments, software tools, and communication channels. This fragmentation makes it incredibly difficult to track operational bottlenecks, leading to delayed decisions.</p>
              <p className="text-base text-neutral-700 mb-2"><strong className="text-neutral-900">The Technical Challenge:</strong> Centralising fragmented data streams and internal requests without causing duplicate entries or interrupting existing databases.</p>
              <p className="text-base text-neutral-700"><strong className="text-neutral-900">Our Implementation:</strong> Our MVP platform is actively testing workflow pipelines that aggregate internal operations into one unified environment. We are building systems designed to automatically parse incoming tasks, tagging and routing them based on priority and department before a manager even opens their dashboard.</p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-black mb-3">Capability 2: Logic-Based Automation & Queueing</h3>
              <p className="text-base text-neutral-700 mb-2"><strong className="text-neutral-900">The Status Quo:</strong> Moving a routine task from Step A to Step B often requires constant manual approvals, endless internal emails, and human oversight. When teams get busy, internal processes stall.</p>
              <p className="text-base text-neutral-700 mb-2"><strong className="text-neutral-900">The Technical Challenge:</strong> Building a reliable background job processing system that triggers operational actions at the exact right time without manual intervention.</p>
              <p className="text-base text-neutral-700"><strong className="text-neutral-900">Our Implementation:</strong> We are developing a robust automation engine. Pilot users are currently testing beta features that trigger automated status updates and task routing. We are designing the architecture to handle asynchronous internal tasks reliably, reducing human bottlenecks.</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ---------------------------------------------------------------------------
          SECTION 5: COMPANY STORY & OPERATIONS (Added from Company Page)
      --------------------------------------------------------------------------- */}
      <section className="px-6 lg:px-12 max-w-6xl mx-auto mb-24 border-t border-neutral-300 pt-20">
        <motion.div {...fadeUp} className="grid md:grid-cols-2 gap-16">
          <div>
            <h2 className="text-2xl font-medium tracking-tight text-black mb-6">
              Business operations scale fast. The software running them should keep up.
            </h2>
            <p className="text-base text-neutral-700 leading-relaxed">
              When we looked closely at how modern businesses handled internal workflows, we noticed a massive gap. Companies were using cutting-edge tools for marketing and sales, but relying on outdated, slow, and overly complex manual processes to manage their internal operations. The friction between a decision and its execution was largely administrative. We formed DeepScale to fix this exact gap.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-medium tracking-tight text-black mb-6">
              Company & Operational Details
            </h2>
            <p className="text-base text-neutral-700 leading-relaxed mb-4">
              DEEPSCALE PRIVATE LIMITED was officially incorporated in 2026. We are a young technology startup with a sharp focus. Our registered legal office is located in Anantnag, Jammu & Kashmir.
            </p>
            <p className="text-base text-neutral-700 leading-relaxed">
              We are actively developing our core backend infrastructure and designing our interfaces. Rather than hiding behind corporate jargon, we are building in public, currently onboarding our first cohort of pilot users to test our systems in real-world environments.
            </p>
          </div>
        </motion.div>
      </section>

      {/* ---------------------------------------------------------------------------
          SECTION 6: PILOT PROGRAM (Added from Pilot Page)
      --------------------------------------------------------------------------- */}
      <section className="px-6 lg:px-12 max-w-6xl mx-auto border-t border-neutral-300 pt-20">
        <motion.div {...fadeUp} className="bg-white border border-neutral-200 p-10 md:p-14">
          <h2 className="text-2xl md:text-3xl font-medium tracking-tight text-black mb-6">
            Building with complete transparency. Join the private beta.
          </h2>
          <p className="text-lg text-neutral-700 leading-relaxed mb-10 max-w-3xl">
            DeepScale is currently in active development. We do not claim to have an enterprise-ready global infrastructure right now. Instead, we have a highly functional MVP, a clear roadmap, and a desire to build exactly what operations teams need. We are currently inviting select growing businesses to join our exclusive pilot program.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <CheckCircle2 className="w-5 h-5 text-black" />
                <h4 className="font-semibold text-black">Phase 1: Onboarding</h4>
              </div>
              <p className="text-sm text-neutral-600">We manually onboard your team, setting up your initial monitoring dashboard and mapping your current manual workflows.</p>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-3">
                <CheckCircle2 className="w-5 h-5 text-black" />
                <h4 className="font-semibold text-black">Phase 2: Active Testing</h4>
              </div>
              <p className="text-sm text-neutral-600">You use the platform to automate a portion of your daily internal routing. We monitor system performance and capture bug reports.</p>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-3">
                <CheckCircle2 className="w-5 h-5 text-black" />
                <h4 className="font-semibold text-black">Phase 3: Feedback Loop</h4>
              </div>
              <p className="text-sm text-neutral-600">We hold weekly review calls to understand what is working, and what automation features need to be prioritized in our next sprint.</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-5">
            <Link
              to="/platform-access"
              className="inline-flex items-center justify-center px-8 py-4 bg-black text-white text-base font-medium hover:bg-neutral-800 transition-colors"
            >
              Apply for Pilot Access
            </Link>
            <Link
              to="/reach-us"
              className="inline-flex items-center justify-center px-8 py-4 bg-transparent border border-black text-black text-base font-medium hover:bg-neutral-100 transition-colors"
            >
              Let's discuss your workflow
            </Link>
          </div>
        </motion.div>
      </section>

    </div>
  );
};

export default Home;