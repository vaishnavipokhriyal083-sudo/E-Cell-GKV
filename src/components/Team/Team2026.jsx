
import React from 'react';
import { ArrowLeft, Linkedin, GraduationCap } from 'lucide-react';

const CORE_TEAM = [
  {
    id: 1,
    name: 'Member Name 1',
    role: 'President',
    department: 'Core Team',
    image: '/images/member1.jpg',
    linkedin: '#',
  },
  {
    id: 2,
    name: 'Member Name 2',
    role: 'Vice President',
    department: 'Core Team',
    image: '/images/member2.jpg',
    linkedin: '#',
  },
  {
    id: 3,
    name: 'Member Name 3',
    role: 'Technical Head',
    department: 'Core Team',
    image: '/images/member3.jpg',
    linkedin: '#',
  },
  {
    id: 4,
    name: 'Member Name 4',
    role: 'Marketing Head',
    department: 'Core Team',
    image: '/images/member4.jpg',
    linkedin: '#',
  },
];

export default function Team2026() {

  return (
    <section className="min-h-screen bg-[#080B18] text-white py-16 px-6">

      <div className="max-w-7xl mx-auto">

        {/* Back Button */}
        <button
          onClick={() => {
            window.location.href = '/';
          }}
          className="flex items-center gap-2 text-purple-400
            hover:text-purple-300 mb-12 transition"
        >
          <ArrowLeft size={20} />
          Back to Website
        </button>

        {/* Heading */}
        <div className="text-center mb-16">

          <p className="text-purple-400 font-semibold
            tracking-widest uppercase mb-4">
            E-Cell GKV
          </p>

          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Our Core Team
            <span className="text-purple-400"> 2026–2027</span>
          </h1>

          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Meet the passionate individuals driving innovation,
            entrepreneurship, and creativity at E-Cell GKV.
          </p>

          <div className="flex justify-center items-center
            gap-2 text-gray-400 mt-6">
            <GraduationCap size={20} />
            Faculty of Engineering & Technology, GKV
          </div>

        </div>

        {/* Core Team Members */}
        <div className="grid grid-cols-1 sm:grid-cols-2
          lg:grid-cols-3 xl:grid-cols-4 gap-8">

          {CORE_TEAM.map((member) => (

            <div
              key={member.id}
              className="group bg-[#11172B]
                border border-purple-400/20
                rounded-2xl overflow-hidden
                hover:border-purple-400
                hover:shadow-xl hover:shadow-purple-500/10
                transition-all duration-300"
            >

              {/* Member Image */}
              <div className="h-72 overflow-hidden
                bg-gradient-to-br from-purple-900 to-slate-900">

                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover
                    group-hover:scale-105
                    transition-transform duration-500"
                />

              </div>

              {/* Member Information */}
              <div className="p-6">

                <p className="text-purple-400 text-sm
                  font-medium mb-2">
                  {member.department}
                </p>

                <h2 className="text-xl font-bold mb-2">
                  {member.name}
                </h2>

                <p className="text-gray-400 mb-5">
                  {member.role}
                </p>

                <div className="border-t border-white/10 pt-4">

                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`LinkedIn profile of ${member.name}`}
                    className="inline-flex items-center gap-2
                      text-purple-400 hover:text-purple-300"
                  >
                    <Linkedin size={20} />
                    LinkedIn Profile
                  </a>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}
