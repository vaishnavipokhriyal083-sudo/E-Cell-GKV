import React from 'react';
import { GraduationCap, ExternalLink } from 'lucide-react';
import image from './images/group.jpg';
import image2 from './images/group2.jpg';


export default function Team() {

  // Open 2025-2026 team in a new tab
  const openTeam2025 = () => {
    window.open('/team-2025-2026', '_blank', 'noopener,noreferrer');
  };

  // Open 2026-2027 team in a new tab
  const openTeam2026 = () => {
    window.open('/team-2026-2027', '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="team" className="py-24 bg-slate-950 relative border-t border-purple-900">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Top Left Purple Glow */}
        <div className="absolute top-0 left-0 w-72 h-72
          bg-purple-600/30 rounded-full blur-[120px]
          pointer-events-none">
        </div>

        {/* Bottom Right Purple Glow */}
        <div className="absolute bottom-0 right-0 w-80 h-80
          bg-indigo-500/40 rounded-full blur-[130px]
          pointer-events-none">
        </div>

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">

          <span className="text-xs font-bold uppercase tracking-wider text-purple-400 bg-teal-500/10 border border-purple-500/20 px-3 py-1 rounded-full">
            People Behind E-Cell
          </span>

          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Leadership <span className="text-purple-400">&</span> Mentors
          </h2>

          <p className="mt-3 text-slate-300 text-base">
            Meet the passionate minds behind E-Cell GKV, a team of innovators,
            leaders, and aspiring entrepreneurs working together to build a culture
            of innovation, creativity, and entrepreneurship.
          </p>

        </div>

        {/* Team Year Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* 2025-2026 Box */}
          <button
            type="button"
            onClick={openTeam2025}
            aria-label="Open 2025-2026 Core Team"
            className="w-full text-left bg-slate-900/60 border border-purple-500/50
              rounded-3xl p-8 transition-all duration-300
              hover:border-purple-400 hover:shadow-xl
              hover:shadow-purple-500/20 cursor-pointer group"
          >

            <div className="h-72 rounded-2xl overflow-hidden
                  mb-7 bg-gradient-to-br from-purple-900 to-slate-900 rounded-2xl
                  p-[2px]
                  bg-gradient-to-r
                  from-purple-500
                  via-fuchsia-400
                          to-indigo-600
              shadow-[0_0_20px_rgba(168,85,247,0.4)]
                hover:shadow-[0_0_35px_rgba(168,85,247,0.8)]
                transition-all duration-500">

              <img
                src={image2}
                alt="E-Cell GKV Team 2025-2026"
                className="w-full h-full object-cover
                  group-hover:scale-105
                  transition-transform duration-500"
              />

            </div>

            <div className="flex items-center justify-between">

              <h2 className="text-3xl font-bold text-white mb-4
                group-hover:text-purple-400 transition-colors">
                2025–2026
              </h2>

              <ExternalLink size={20} className="text-purple-400 mb-4" />

            </div>

            <p className="text-gray-400 flex items-center gap-2 mb-7">
              <GraduationCap size={19} />
              Faculty of Engineering & Technology, GKV
            </p>

            <p className="text-gray-300 text-lg leading-8">
              Dream Bigger. Build Better. Innovate More. Grow Together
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
                  Explore Team →
                </span>

              </div>

          </button>


          {/* 2026-2027 Box */}
          <button
            type="button"
            onClick={openTeam2026}
            aria-label="Open 2026-2027 Core Team"
            className="w-full text-left bg-slate-900/60
              border border-purple-500/50 rounded-3xl p-8
              transition-all duration-300
              hover:border-purple-400
              hover:shadow-xl hover:shadow-purple-500/20
              cursor-pointer group"
          >

            <div className="h-72 rounded-2xl overflow-hidden
              mb-7 bg-gradient-to-br from-purple-900 to-slate-900 rounded-2xl
  p-[2px]
  bg-gradient-to-r
  from-purple-500
  via-fuchsia-400
  to-indigo-600
  shadow-[0_0_20px_rgba(168,85,247,0.4)]
  hover:shadow-[0_0_35px_rgba(168,85,247,0.8)]
  transition-all duration-500">

              <img
                src={image}
                alt="E-Cell GKV Team 2026-2027"
                className="w-full h-full object-cover
                  group-hover:scale-105
                  transition-transform duration-500"
              />

            </div>

            <div className="flex items-center justify-between">

              <h2 className="text-3xl font-bold text-white mb-4
                group-hover:text-purple-400 transition-colors">
                2026–2027
              </h2>

              <ExternalLink size={20} className="text-purple-400 mb-4" />

            </div>

            <p className="text-gray-400 flex items-center gap-2 mb-7">
              <GraduationCap size={19} />
              Faculty of Engineering & Technology, GKV
            </p>

            <p className="text-gray-300 text-lg leading-8">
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

          </button>

        </div>

      </div>
    </section>
  );
}
