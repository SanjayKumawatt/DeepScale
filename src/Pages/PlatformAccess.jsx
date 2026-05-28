import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ShieldAlert, GitPullRequest, Code2, Users, ArrowUpRight } from 'lucide-react';
import img from "../assets/dash.png"

const PlatformAccess = () => {
    // Smooth fade-in animation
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
                    <p className="text-sm font-bold tracking-widest text-neutral-500 uppercase mb-6">
                        Pilot Program
                    </p>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-black leading-tight max-w-4xl mb-8">
                        Building with complete transparency. Join the private beta.
                    </h1>
                    <p className="text-lg md:text-xl text-neutral-700 leading-relaxed max-w-3xl">
                        DeepScale is currently in active development. We do not claim to have an enterprise-ready global infrastructure right now. Instead, we have a highly functional MVP (Minimum Viable Product), a clear roadmap, and a desire to build exactly what operations teams need.
                    </p>
                </motion.div>
            </section>

            {/* ---------------------------------------------------------------------------
    SECTION 1: THE PHILOSOPHY (Expanded) + IMAGE
--------------------------------------------------------------------------- */}
<section className="px-6 lg:px-12 max-w-6xl mx-auto mb-24 border-t border-neutral-300 pt-16">

    <div className="flex flex-col gap-14">

        {/* IMAGE SECTION */}
        <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="w-full"
        >
            <div className="w-full overflow-hidden rounded-3xl border border-neutral-300 bg-white shadow-2xl">

                <img
                    src={img}
                    alt="Dashboard Preview"
                    className="w-full h-auto object-contain"
                />

            </div>
        </motion.div>

        {/* TEXT SECTION */}
        <motion.div {...fadeUp} className="space-y-6 max-w-4xl">
            <h2 className="text-2xl md:text-3xl font-medium tracking-tight text-black mb-4">
                Why are we launching a closed pilot?
            </h2>

            <div className="prose prose-neutral max-w-none text-lg text-neutral-800 space-y-6">
                <p>
                    Software built in a vacuum rarely survives the real world. We are currently inviting select growing businesses to join our exclusive pilot program to test our workflow automation infrastructure under actual operational pressure.
                </p>

                <p>
                    We want to ensure that our data-routing algorithms and background job processors can handle edge cases before a wider public launch. By working closely with early adopters, we can align our development sprints directly with real-world administrative bottlenecks.
                </p>
            </div>
        </motion.div>

    </div>
</section>

            {/* ---------------------------------------------------------------------------
          SECTION 2: THE PROCESS (Detailed Breakdown)
      --------------------------------------------------------------------------- */}
            <section className="px-6 lg:px-12 max-w-6xl mx-auto mb-24 border-t border-neutral-300 pt-16">
                <motion.div {...fadeUp} className="mb-12">
                    <h2 className="text-3xl font-medium tracking-tight text-black">
                        How The Pilot Works (The Process)
                    </h2>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-10">
                    {/* Phase 1 */}
                    <motion.div {...fadeUp} className="bg-white border border-neutral-200 p-8 flex flex-col h-full">
                        <span className="text-sm font-bold tracking-widest text-neutral-400 uppercase mb-4">Phase 1</span>
                        <h3 className="text-xl font-semibold text-black mb-4">Onboarding & Mapping</h3>
                        <p className="text-base text-neutral-700 leading-relaxed flex-grow">
                            We do not just hand you a login. We manually onboard your team, setting up your initial monitoring dashboard and mapping your current manual workflows to our beta system. We ensure the logic rules fit your exact use case.
                        </p>
                    </motion.div>

                    {/* Phase 2 */}
                    <motion.div {...fadeUp} transition={{ delay: 0.1 }} className="bg-white border border-neutral-200 p-8 flex flex-col h-full">
                        <span className="text-sm font-bold tracking-widest text-neutral-400 uppercase mb-4">Phase 2</span>
                        <h3 className="text-xl font-semibold text-black mb-4">Active Testing</h3>
                        <p className="text-base text-neutral-700 leading-relaxed flex-grow">
                            You use the platform to automate a portion of your daily internal routing. While you operate, our engineering team monitors system performance, tracks API request loads, and captures bug reports in real-time.
                        </p>
                    </motion.div>

                    {/* Phase 3 */}
                    <motion.div {...fadeUp} transition={{ delay: 0.2 }} className="bg-white border border-neutral-200 p-8 flex flex-col h-full">
                        <span className="text-sm font-bold tracking-widest text-neutral-400 uppercase mb-4">Phase 3</span>
                        <h3 className="text-xl font-semibold text-black mb-4">Feedback Loop</h3>
                        <p className="text-base text-neutral-700 leading-relaxed flex-grow">
                            We hold weekly review calls to understand what is working, what is broken, and what automation features need to be prioritized in our next development sprint. Your feedback becomes our immediate roadmap.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* ---------------------------------------------------------------------------
          SECTION 3: PILOT BENEFITS & SECOND IMAGE
      --------------------------------------------------------------------------- */}
            <section className="px-6 lg:px-12 max-w-6xl mx-auto mb-24 border-t border-neutral-300 pt-16">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.98 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="hidden lg:block sticky top-32"
                    >
                        {/* Pexels Image - Building/Coding */}
                        <div className="aspect-[4/5] bg-neutral-200 overflow-hidden border border-neutral-300">
                            <img
                                src="https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                                alt="Active software development"
                                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 ease-in-out"
                            />
                        </div>
                    </motion.div>

                    <motion.div {...fadeUp} className="space-y-12">
                        <div>
                            <h2 className="text-3xl font-medium tracking-tight text-black mb-8">
                                What Pilot Users Get
                            </h2>
                            <div className="space-y-8">
                                <div className="flex gap-4">
                                    <div className="mt-1"><CheckCircle2 className="w-6 h-6 text-black" /></div>
                                    <div>
                                        <h3 className="text-xl font-semibold text-black mb-2">Infrastructure Access</h3>
                                        <p className="text-base text-neutral-700 leading-relaxed">Early, unrestricted access to our automation dashboard to organize and monitor your internal pipelines before anyone else.</p>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="mt-1"><GitPullRequest className="w-6 h-6 text-black" /></div>
                                    <div>
                                        <h3 className="text-xl font-semibold text-black mb-2">Direct Roadmap Input</h3>
                                        <p className="text-base text-neutral-700 leading-relaxed">A direct line to shape our development roadmap based on your company's specific operational bottlenecks. We build what you actually need.</p>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="mt-1"><Code2 className="w-6 h-6 text-black" /></div>
                                    <div>
                                        <h3 className="text-xl font-semibold text-black mb-2">Core Engineering Support</h3>
                                        <p className="text-base text-neutral-700 leading-relaxed">Priority, direct support from our core engineering team during the entire testing phase. You speak to the people writing the code, not a tiered support desk.</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Addition: Setting Honest Expectations to reinforce startup vibe */}
                        <div className="bg-neutral-100 border border-neutral-200 p-8">
                            <h3 className="text-lg font-bold uppercase tracking-widest text-black mb-4 flex items-center gap-2">
                                <ShieldAlert className="w-5 h-5" />
                                Setting Expectations
                            </h3>
                            <p className="text-base text-neutral-700 leading-relaxed mb-4">
                                Because we are an early-stage startup testing an MVP, you should expect to encounter bugs and edge cases. The UI might change rapidly as we iterate.
                            </p>
                            <p className="text-base text-neutral-700 leading-relaxed">
                                If your company requires a flawless, finished enterprise tool right this second, this pilot is not for you. If you want to help shape a tool that perfectly fits your workflow, we want to talk to you.
                            </p>
                        </div>

                    </motion.div>
                </div>
            </section>

            {/* ---------------------------------------------------------------------------
          BOTTOM CTA
      --------------------------------------------------------------------------- */}
            <section className="px-6 lg:px-12 max-w-6xl mx-auto border-t border-neutral-300 pt-16">
                <motion.div {...fadeUp} className="bg-white border border-neutral-200 p-10 md:p-14 flex flex-col items-center text-center">
                    <Users className="w-10 h-10 text-neutral-400 mb-6" />
                    <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-black mb-6">
                        Ready to test our infrastructure?
                    </h2>
                    <p className="text-lg text-neutral-700 mb-10 max-w-2xl">
                        We are onboarding a very limited number of pilot users to ensure our processing logic remains stable. Submit your details to request access.
                    </p>
                    <Link
                        to="/reach-us"
                        className="inline-flex items-center justify-center px-8 py-4 bg-black text-white text-lg font-medium hover:bg-neutral-800 transition-colors"
                    >
                        Apply for Pilot Access
                        <ArrowUpRight className="ml-2 w-5 h-5" />
                    </Link>
                </motion.div>
            </section>

        </div>
    );
};

export default PlatformAccess;