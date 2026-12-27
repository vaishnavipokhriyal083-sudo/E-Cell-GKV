
import React from 'react';
import {
  GraduationCap,
  ExternalLink,
  Camera,
  CalendarDays
} from 'lucide-react';

import image from './images/group.jpg';
import image2 from './images/group2.jpg';

export default function Gallery() {

  // Open 2025-2026 team in a new tab
 const openg2025 = () => {
  window.open('/gallery-2025-2026', '_blank', 'noopener,noreferrer');
};

  // Open 2026-2027 team in a new tab
 const openg2026 = () => {
   window.open('/gallery-2026-2027', '_blank', 'noopener,noreferrer');
  };
 

  return (
    <section
      id="Gallery"
      className="min-h-screen py-20 sm:py-24 bg-[#10051F] relative overflow-hidden border-t border-purple-900"
    >

      {/* BACKGROUND PURPLE GLOW */}
      <div className="absolute -top-32 -left-32 w-[500px] h-[500px]
        bg-purple-700/30 rounded-full blur-[130px] pointer-events-none" />

      <div className="absolute top-40 -right-40 w-[500px] h-[500px]
        bg-violet-700/20 rounded-full blur-[130px] pointer-events-none" />

      <div className="absolute bottom-0 left-0 w-full h-80
        bg-gradient-to-t from-purple-950/40 to-transparent pointer-events-none" />

      {/* DECORATIVE PURPLE SHAPES */}
      <div className="absolute top-0 right-0 w-80 h-80
        border-[50px] border-purple-800/10 rounded-full
        -translate-y-1/2 translate-x-1/2 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* HERO SECTION */}
        <div className="relative flex flex-col items-center text-center mb-14">

          {/* LEFT DECORATIVE TEXT */}
          <div className="absolute left-0 top-16 hidden xl:block
            -rotate-12 text-left">
            <p className="font-serif italic text-3xl text-purple-300">
              Capture. Celebrate.
            </p>

            <p className="font-serif italic text-3xl text-purple-300">
              Grow Together.
            </p>

            <div className="w-40 h-[2px] bg-purple-400 rotate-[-10deg] mt-4" />
          </div>

          {/* CAMERA DECORATION */}
          <div className="absolute right-2 top-10 hidden xl:block
            text-purple-400 rotate-[-12deg]">
            <Camera size={110} strokeWidth={1.3} />
            <span className="absolute -top-5 -right-5 text-4xl">✦</span>
          </div>

          {/* SMALL HEADING */}
          <div className="flex items-center gap-7 mb-3">
            <span className="w-16 sm:w-28 h-[1px] bg-purple-400" />

            <span className="text-purple-200 text-sm sm:text-lg
              tracking-[0.5em] font-medium">
              E - CELL GKV
            </span>

            <span className="w-16 sm:w-28 h-[1px] bg-purple-400" />
          </div>

          {/* MAIN HEADING */}
          <h1 className="text-6xl sm:text-7xl lg:text-8xl
            font-extrabold tracking-tight
            bg-gradient-to-b from-white to-purple-300
            bg-clip-text text-transparent">
            Gallery
          </h1>

          <p className="mt-4 text-base sm:text-xl text-purple-100/80">
            Moments that inspire. Milestones that define our journey.
          </p>

        </div>


        {/* CATEGORY LABELS */}
        <div className="flex flex-wrap justify-center gap-3 sm:gap-5 mb-10">

          <span className="px-7 py-3 rounded-full
            bg-gradient-to-r from-purple-600 to-violet-600
            text-white text-sm font-semibold shadow-lg shadow-purple-700/30">
            All
          </span>

         

        </div>


        {/* TEAM YEAR CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* 2025-2026 BOX */}
          <button
            type="button"
            onClick={openg2025}
            aria-label="Open 2025-2026 Core Team"
            className="w-full text-left overflow-hidden
              bg-slate-900/70 border border-purple-400/30
              rounded-2xl transition-all duration-500
              hover:-translate-y-2 hover:border-purple-400
              hover:shadow-2xl hover:shadow-purple-600/20
              cursor-pointer group"
          >

            {/* IMAGE */}
            <div className="relative h-64 sm:h-72 overflow-hidden">

              <img
                src={image2}
                alt="E-Cell GKV Team 2025-2026"
                className="w-full h-full object-cover
                  transition-transform duration-700
                  group-hover:scale-110"
              />

              <div className="absolute inset-0
                bg-gradient-to-t from-[#10051f]/80
                via-transparent to-transparent" />

              

            </div>

            {/* CARD CONTENT */}
            <div className="p-6 sm:p-8">

              <div className="flex items-center justify-between gap-3">

                <h2 className="text-2xl sm:text-3xl font-bold text-white
                  group-hover:text-purple-400 transition-colors">
                  2025–2026
                </h2>

                <div className="w-9 h-9 flex items-center justify-center
                  rounded-full border border-purple-300/70
                  text-purple-300 group-hover:bg-purple-600
                  group-hover:border-purple-600 group-hover:text-white
                  transition-all duration-300">
                  <ExternalLink size={19} />
                </div>

              </div>

              <p className="text-gray-400 flex items-center gap-2 mt-5 mb-5">
                <GraduationCap size={19} className="text-purple-400" />
                Faculty of Engineering & Technology, GKV
              </p>

              <p className="text-gray-300 text-base sm:text-lg leading-8">
                Dream Bigger. Build Better. Innovate More. Grow Together.
              </p>

              <div className="border-t border-white/10 mt-7 pt-5
                flex items-center justify-between">

                <div>
                  <p className="text-purple-300 text-sm font-semibold">
                    Core Member
                  </p>
                  <p className="text-gray-500 text-xs mt-1">
                    E-Cell GKV
                  </p>
                </div>

                <span className="text-sm text-purple-300
                  group-hover:text-white transition">
                  Explore Gallery →
                </span>

              </div>

            </div>

          </button>


          {/* 2026-2027 BOX */}
          <button
            type="button"
            onClick={openg2026}
            aria-label="Open 2026-2027 Core Team"
            className="w-full text-left overflow-hidden
              bg-slate-900/70 border border-purple-400/30
              rounded-2xl transition-all duration-500
              hover:-translate-y-2 hover:border-purple-400
              hover:shadow-2xl hover:shadow-purple-600/20
              cursor-pointer group"
          >

            {/* IMAGE */}
            <div className="relative h-64 sm:h-72 overflow-hidden">

              <img
                src={image}
                alt="E-Cell GKV Team 2026-2027"
                className="w-full h-full object-cover
                  transition-transform duration-700
                  group-hover:scale-110"
              />

              <div className="absolute inset-0
                bg-gradient-to-t from-[#10051f]/80
                via-transparent to-transparent" />

              <div className="absolute top-4 left-4
                px-4 py-2 rounded-full bg-purple-700/80
                backdrop-blur-md text-white text-xs font-semibold">
                Current Team
              </div>

            </div>

            {/* CARD CONTENT */}
            <div className="p-6 sm:p-8">

              <div className="flex items-center justify-between gap-3">

                <h2 className="text-2xl sm:text-3xl font-bold text-white
                  group-hover:text-purple-400 transition-colors">
                  2026–2027
                </h2>

                <div className="w-9 h-9 flex items-center justify-center
                  rounded-full border border-purple-300/70
                  text-purple-300 group-hover:bg-purple-600
                  group-hover:border-purple-600 group-hover:text-white
                  transition-all duration-300">
                  <ExternalLink size={19} />
                </div>

              </div>

              <p className="text-gray-400 flex items-center gap-2 mt-5 mb-5">
                <GraduationCap size={19} className="text-purple-400" />
                Faculty of Engineering & Technology, GKV
              </p>

              <p className="text-gray-300 text-base sm:text-lg leading-8">
                Passionate about deep-tech ecosystems,
                hackathons, and fostering student founder networks.
              </p>

              <div className="border-t border-white/10 mt-7 pt-5
                flex items-center justify-between">

                <div>
                  <p className="text-purple-300 text-sm font-semibold">
                    Core Member
                  </p>
                  <p className="text-gray-500 text-xs mt-1">
                    E-Cell GKV
                  </p>
                </div>

                <span className="text-sm text-purple-300
                  group-hover:text-white transition">
                  Explore Gallery →
                </span>

              </div>

            </div>

          </button>

        </div>


        {/* BOTTOM DECORATION */}
        <div className="flex items-center justify-center gap-7 mt-12">

          <div className="h-[1px] w-32 bg-gradient-to-r
            from-transparent to-purple-300" />

          <div className="text-4xl font-extrabold text-white">
            E-Cell gkv
          </div>

          <div className="h-[1px] w-32 bg-gradient-to-l
            from-transparent to-purple-300" />

        </div>

      </div>
    </section>
  );
}
