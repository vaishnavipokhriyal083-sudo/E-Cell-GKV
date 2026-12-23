import React from 'react';
import { Target, Compass, Zap, Share2, CheckCircle2 } from 'lucide-react';

export default function About() {
  const pillars = [
    {
      icon: Target,
      title: 'Ideate & Validate',
      desc: 'Nurture raw curiosity into viable problem-solving business models with hypothesis testing frameworks and early customer validation.'
    },
    {
      icon: Compass,
      title: 'Incubate & Prototype',
      desc: 'Offer cutting-edge lab facilities, software licenses, AWS/GCP credits, and prototyping grants up to ₹5 Lakhs to build MVP.'
    },
    {
      icon: Zap,
      title: 'Accelerate & Scale',
      desc: 'Provide pitch refinement, financial forecasting, patent filing advisory, and go-to-market strategies tailored for Indian ecosystems.'
    },
    {
      icon: Share2,
      title: 'Angel & VC Network',
      desc: 'Direct bridge to distinguished GKV alumni founders, NorthGate Capital, Startup India angel syndicates, and institutional VCs.'
    }
  ];

  return (
    <section id="about us" className="relative z-10 mx-auto grid max-w-[1450px] grid-cols-1 items-center gap-12 px-6 pb-10 pt-8 lg:grid-cols-[0.95fr_1.05fr] lg:px-10">
      {/*}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
           Left Column: Story & Vision 
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold tracking-wide uppercase">
              Heritage Meets High-Tech
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Transforming Students into Job Creators & Industry Pioneers
            </h2>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Founded under the aegis of <strong className="text-white">Gurukula Kangri (Deemed to be University)</strong>, the Entrepreneurship Cell operates as the university's innovation launchpad. We empower students across engineering, science, management, and pharmacy to turn disruptive ideas into scalable startups.
            </p>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              Situated on the sacred banks of the Ganges in Haridwar, GKV holds a centuries-old heritage of integrity, discipline, and purpose. E-Cell infuses this grounded moral ethos with high-velocity deep-tech execution, equipping founders to solve real problems for the next billion users.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-center gap-2.5 text-sm text-slate-300">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>Zero-equity incubation for students</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-slate-300">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>IPR & Patent filing assistance</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-slate-300">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>Dedicated Coworking Space on campus</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-slate-300">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>Access to MoE / MSME grant pools</span>
              </div>
            </div>
          </div>

           Right Column: 4 Pillars Cards 
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="bg-slate-900/60 border border-slate-800/80 hover:border-emerald-500/40 p-6 rounded-2xl transition-all duration-300 hover:bg-slate-900 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-4 group-hover:scale-110 group-hover:bg-emerald-500/20 transition-all">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </div>
      */}


{/* Background Decorations */}
<div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-purple-800/40 blur-3xl" />
<div className="absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-purple-700/30 blur-3xl" />

<div>

          {/* Section Label */}
          <div className="mb-6 flex items-center gap-6">
            <span className="h-[3px] w-14 bg-purple-500" />

            <span className="text-sm tracking-[7px] text-purple-200">
              ABOUT US
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="mb-7 text-4xl font-extrabold leading-[1.15] tracking-tight sm:text-5xl xl:text-[56px]">
            Empowering{" "}
            <span className="text-purple-400">Ideas.</span>

            <br />

            Building{" "}
            <span className="text-purple-400">Tomorrow.</span>
          </h1>

          {/* Description */}
          <p className="mb-5 text-base leading-8 text-gray-300 md:text-lg">
            E-Cell GKV is the entrepreneurial cell of Gurukul
            Kangri Vishwavidyalaya, dedicated to nurturing
            innovation, fostering startup culture and bridging
            the gap between ideas and impact. We provide a
            platform for young minds to explore, learn and
            grow — through workshops, competitions, and
            initiatives that inspire a spirit of entrepreneurship.
          </p>
</div>
      

      
      </section>
   

  );
}
