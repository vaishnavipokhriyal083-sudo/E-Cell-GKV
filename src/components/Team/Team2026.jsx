import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { FaLinkedin } from 'react-icons/fa';

const images = import.meta.glob(
  '../teamimg/**/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG}',
  { eager: true, import: 'default' }
);
const img = (name) =>
  Object.entries(images).find(([path]) => path.endsWith(`/${name}`))?.[1];

// Put your name, image file name and LinkedIn link here
const president = {
  name: 'Vaishnavi Pokhriiyal',
  role: 'President',
  file: 'president.png',
  linkedin: 'https://www.linkedin.com/in/vaishnavi-pokhriyal-48b7ba304/',
};

const vicePresidents = [
  { name: 'Mansi Pokhriyal', role: 'Member', file: 'm1.png', linkedin: 'https://www.linkedin.com/in/mansi-pokhriyal-bb71833a0/' },
  { name: 'Anshu ', role: 'Member', file: 'm2.png', linkedin: 'https://www.linkedin.com/in/anshu-kashyap-651575383' },
  { name: 'Ashish kumar singh', role: 'Member', file: 'm3.png', linkedin: 'https://www.linkedin.com/in/ashish-kumar-singh-41908a325?utm_source=share_via&utm_content=profile&utm_medium=member_android' },
  { name: 'Ujjwal Raj ', role: 'Member', file: 'm4.png', linkedin: 'https://www.linkedin.com/in/ujjwal-raj-450125281?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app' },
  { name: 'Jaydev Sharma ', role: 'Member', file: 'm5.png', linkedin: 'https://www.linkedin.com/in/jaydev-sharma-980216384' },
  { name: 'Vartika Joshi  ', role: 'Member', file: 'm6.png', linkedin: 'https://www.linkedin.com/in/vartika-joshi-8981b7370?utm_source=share_via&utm_content=profile&utm_medium=member_android' },
  { name: 'Aarya Saini ', role: 'Member', file: 'm7.png', linkedin: 'https://www.linkedin.com/in/aarya-saini-a9597537a?utm_source=share_via&utm_content=profile&utm_medium=member_android' },
  { name: 'Avinash Kumar ', role: 'Member', file: 'm8.png', linkedin: '#' },
  { name: 'Mayank  Verma', role: 'Member', file: 'm9.png', linkedin: '#' },
  { name: 'Pragati Mishra', role: 'Member', file: 'm10.png', linkedin: '#' },
];

function MemberCard({ name, role, file, linkedin }) {

  
  return (
    <div className="w-full max-w-xs flex flex-col items-center text-center">
      <div className="w-56 aspect-[3/4] rounded-2xl overflow-hidden">

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-20 -top-20 -z-10 h-64 w-64 rounded-full bg-purple-800/40 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-32 -right-20 -z-10 h-96 w-96 rounded-full bg-purple-700/30 blur-3xl" />

        <img
          src={img(file)}
          alt={name}
          className="block w-full h-full object-cover object-top"
        />
      </div>

      <h3 className="mt-5 text-xl font-bold break-words">{name}</h3>
      <p className="mt-1 text-xs uppercase tracking-widest text-purple-400">{role}</p>

      {linkedin && (
        <a
          href={linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${name} on LinkedIn`}
          className="mt-3 text-[#0A66C2] hover:scale-110 transition"
        >
          <FaLinkedin size={32} />
        </a>
      )}
    </div>
  );
}

function Heading({ children }) {
  return (
    <h2 className="text-2xl font-bold text-center underline underline-offset-8 mb-10">
      {children}
    </h2>
  );
}

export default function Team2026() {
  return (
    <section className="min-h-screen overflow-x-hidden bg-[#080B18] text-white py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <button
          onClick={() => { window.location.href = '/'; }}
          className="flex items-center gap-2 text-purple-400 hover:text-purple-300 mb-12 transition"
        >
          <ArrowLeft size={20} />
          Back to Website
        </button>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-center mb-16">
          E-Cell 2026-2027
        </h1>

        <Heading>President</Heading>
        <div className="flex justify-center mb-20">
          <MemberCard {...president} />
        </div>

        <Heading>Team</Heading>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 justify-items-center max-w-4xl mx-auto">
          {vicePresidents.map((member) => (
            <MemberCard key={member.file} {...member} />
          ))}
        </div>
      </div>
    </section>
  );
}