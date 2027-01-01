import React, { useState } from 'react';
import { Rocket, Heart, Linkedin, Twitter, Instagram, Youtube, Github, Mail , Send, Check } from 'lucide-react';
import {FcGoogle} from "react-icons/fc";
export default function Footer() {
  const [subscribed, setSubscribed] = useState(false);
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
      setEmail('');
    }, 4000);
  };

  return (
    <footer className="bg-purple-300 border-t border-purple-900 text-slate-900 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10 pt-10 pb-9">
        <div className="grid grid-cols-9 md:grid-cols-9 lg:grid-cols-4 gap-10">

          {/* Brand Info */}
          <div className="lg:col-span-3 space-y-8">

              <span className="font-extrabold text-xl text-black tracking-tight">
                E-CELL <span className="text-blue-900">GKV</span>
              </span>

            <p className="text-xs sm:text-sm text-black-400 leading-relaxed max-w-sm">
              The Entrepreneurship Cell of Gurukula Kangri (Deemed to be University), Haridwar. Dedicated to cultivating an indigenous culture of entrepreneurship, incubation, and technological innovation.
            </p>


            <div className="flex items-center gap-5 pt-2 ">
              <a href="https://www.linkedin.com/company/ecell-gkv/home/?viewAsMember=true"
                 target="_blank"
                 rel="noopener noreferrer"
                 className="no-underline text-white hover:text-purple-400"
  >             <Linkedin className="w-9 h-9 text-purple-900" />
              </a>



              <a href="https://www.instagram.com/ecellgkv?lqvp=bmJqdmdta2Fhb2Vo"
                target="_blank"
                rel="noopener noreferrer"
                className="no-underline text-white hover:text-purple-400">
                <Instagram className="w-9 h-9 text-purple-900" />
              </a>

              <a href="https://youtube.com/@ecellgkv?si=owhDcscZWeqKzCWU"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="E-Cell GKV on YouTube"
                className="no-underline text-white hover:text-purple-400">
                <Youtube className="w-9 h-9 text-purple-900" />
              </a>

            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-black mb-4">Navigation</h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li><a href="#Home" className="hover:text-emerald-400 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-emerald-400 transition-colors">About Us</a></li>
              <li><a href="#events" className="hover:text-emerald-400 transition-colors">Events </a></li>
              <li><a href="#team" className="hover:text-emerald-400 transition-colors">Core Team & Mentors</a></li>
              <li><a href="#gallery" className="hover:text-emerald-400 transition-colors">Gallery</a></li>
              <li><a href="#contact us" className="hover:text-emerald-400 transition-colors">Contact Us</a></li>
            </ul>
          </div>




        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-black flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-black">
          <p>© {new Date().getFullYear()} E-Cell GKV. Gurukula Kangri (Deemed to be University), Haridwar. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with <Heart className="w-3.5 h-3.5 text-black fill-rose-500" /> by Student Developers at E-Cell GKV
          </p>
        </div>
      </div>
    </footer>
  );
}
