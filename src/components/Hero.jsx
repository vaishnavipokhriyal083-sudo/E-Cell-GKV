import React from 'react';

// Photos and logo go in the same folder as this file
import campus from './gkv-engineering-campus.jpg';
import ground from './gkv-campus-ground.jpg';
import gate from './gkv-main-gate.jpg';
import logo from "./LOGO.png";

const MEDIA = [campus, ground, gate];
const TAGLINE = 'FOSTERING THE SPIRIT OF ENTREPRENEURSHIP';

const LOOP = 9; // seconds for one full cycle

export default function Hero() {
  const share = 100 / MEDIA.length;

  return (
    <section
    id="home"
        className="relative h-screen w-full overflow-hidden bg-[#0b0b1e] font-['Montserrat',sans-serif]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@600;900&display=swap');
        @keyframes hero-cover { 0%,22% {opacity:1} 27%,72% {opacity:0} 78%,100% {opacity:1} }
        @keyframes hero-zoom {
          0%,27% {transform:scale(1)}
          27.1%,72% {transform:scale(4.5); animation-timing-function:cubic-bezier(.2,.7,.2,1)}
          86%,100% {transform:scale(1)}
        }
        @keyframes hero-slide {
          0% {opacity:0} 3% {opacity:1} ${share}% {opacity:1} ${share + 3}% {opacity:0} 100% {opacity:0}
        }
        @keyframes hero-drift { from {transform:scale(1)} to {transform:scale(1.15)} }
      `}</style>

      {/* Layer 1: college photos / videos */}
      <div className="absolute inset-0">
        {MEDIA.map((src, i) => (
          <div
            key={i}
            className="absolute inset-0 motion-reduce:!animate-none"
            style={
              MEDIA.length > 1
                ? {
                    animation: `hero-slide ${LOOP}s linear infinite both`,
                    animationDelay: `-${((MEDIA.length - i) % MEDIA.length) * (LOOP / MEDIA.length)}s`,
                  }
                : undefined
            }
          >
            <div className="h-full w-full animate-[hero-drift_6s_ease-in-out_infinite_alternate] motion-reduce:animate-none">
              {/\.(mp4|webm)$/i.test(src) ? (
                <video src={src} autoPlay muted loop playsInline className="h-full w-full object-cover" />
              ) : (
                <img src={src} alt="GKV campus" className="h-full w-full object-cover" />
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Soft edges for the full-screen view */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,#0b0b1e_100%)]" />

      {/* Blue-purple glow so the letters stay readable on dark photos */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 mix-blend-screen animate-[hero-cover_9s_linear_infinite] motion-reduce:animate-none" />

      {/* Layer 2: dark cover with the text + logo cut out of it */}
      <svg
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label="E-Cell GKV"
        className="absolute inset-0 h-full w-full overflow-visible animate-[hero-cover_9s_linear_infinite] motion-reduce:animate-none"
      >
        <defs>
          <filter id="hero-black">
            <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" />
          </filter>
          <mask id="hero-holes" maskUnits="userSpaceOnUse" x="-3000" y="-3000" width="7600" height="6900">
            <rect x="-3000" y="-3000" width="7600" height="6900" fill="white" />
            <g
              className="animate-[hero-zoom_9s_linear_infinite] motion-reduce:animate-none"
              style={{ transformOrigin: '800px 430px' }}
              fill="black"
              fontWeight="900"
              fontSize="140"
            >
              <text x="610" y="480" textAnchor="end">E-CELL</text>
              {logo ? (
                <image href={logo} x="640" y="270" width="320" height="320" filter="url(#hero-black)" />
              ) : (
                <>
                  <circle cx="800" cy="430" r="160" />
                  <text x="800" y="485" textAnchor="middle" fontSize="180" fill="white">e</text>
                </>
              )}
              <text x="990" y="480" textAnchor="start">GKV</text>
            </g>
          </mask>
        </defs>
        <rect x="-3000" y="-3000" width="7600" height="6900" fill="#0b0b1e" mask="url(#hero-holes)" />
      </svg>

      <p className="absolute inset-x-0 bottom-[8%] px-4 text-center text-xs font-semibold tracking-wide text-white animate-[hero-cover_9s_linear_infinite] motion-reduce:animate-none md:text-lg">
        {TAGLINE}
      </p>
    </section>
  );
}
