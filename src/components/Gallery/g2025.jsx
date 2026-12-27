import React from "react";
import Navbar from "../Navbar"; // change if your navbar is elsewhere

import i1 from "../images/1.jpg";
import i2 from "../images/2.jpg";
import i3 from "../images/3.jpg";
import i4 from "../images/4.jpg";
import i5 from "../images/5.jpg";
import i6 from "../images/6.jpg";
import i7 from "../images/7.jpg";
import i8 from "../images/8.jpg";
import i9 from "../images/9.jpg";
import i10 from "../images/10.jpg";
import i11 from "../images/11.jpg";
import i12 from "../images/12.jpg";
import i13 from "../images/13.jpg";
import i14 from "../images/14.jpg";
import i15 from "../images/15.jpg";
import i16 from "../images/16.jpg";
import i17 from "../images/17.jpg";
import i18 from "../images/18.jpg";
import i19 from "../images/19.jpg";
import i20 from "../images/20.jpg";
import i21 from "../images/21.jpg";
import i22 from "../images/22.jpg";
import i23 from "../images/23.jpg";
import i24 from "../images/24.jpg";
import i25 from "../images/25.jpg";
import i26 from "../images/26.jpg";
import i27 from "../images/27.jpg";
import i28 from "../images/28.jpg";
import i29 from "../images/29.jpg";
import i30 from "../images/30.jpg";
import i31 from "../images/31.jpg";
import i32 from "../images/32.jpg";
import i33 from "../images/33.jpg";
import i34 from "../images/34.jpg";
import i35 from "../images/35.jpg";
import i36 from "../images/36.jpg";
import i37 from "../images/37.jpg";
import i38 from "../images/38.jpg";
import i39 from "../images/39.jpg";
import i40 from "../images/40.jpg";
import i41 from "../images/41.jpg";
import i42 from "../images/42.jpg";
import i43 from "../images/43.jpg";
import i44 from "../images/44.jpg";
import i45 from "../images/45.jpg";
import i46 from "../images/46.jpg";
import i47 from "../images/47.jpg";
import i48 from "../images/48.jpg";
import i49 from "../images/49.jpg";
import i50 from "../images/50.jpg";
import i51 from "../images/51.jpg";
import i52 from "../images/52.jpg";


const galleryImages = [
  i1, i2, i3, i4, i5, i6, i7, i8, i9, i10,
  i11, i12, i13, i14, i15, i16, i17, i18, i19, i20,
  i21, i22, i23, i24, i25, i26, i27, i28, i29, i30,
  i31, i32, i33, i34, i35, i36, i37, i38, i39, i40,
  i41, i42, i43, i44, i45, i46, i47, i48, i49, i50,
  i51,i52
];

function goBack() {
  if (window.history.length > 1) {
    window.history.back();
  } else {
    window.location.href = "/"; // no previous page, so go home
  }
}

export default function G2025() {
  return (
    <>
      <Navbar />

      <section className="min-h-screen bg-[#080914] text-white px-5 md:px-12 lg:px-20 py-32 overflow-hidden">
        {/* Back Button */}
        <div className="max-w-[1450px] mx-auto mb-8">
          <button
            type="button"
            onClick={goBack}
            className="inline-flex items-center gap-2 rounded-full border border-purple-500/50 bg-[#171629] px-30 py-30 text-sm font-semibold text-purple-300 hover:border-purple-400 hover:text-white transition-colors duration-300 cursor-pointer"
          >
            <span aria-hidden="true">←</span>
            Back
          </button>
        </div>

        
        {/* Top Left Purple Glow */}
        <div className="absolute top-0 left-0 w-72 h-72
          bg-purple-600/60 rounded-full blur-[120px]
          pointer-events-none">
        </div>

        {/* Bottom Right Purple Glow */}
        <div className="absolute bottom-0 right-0 w-80 h-80
          bg-indigo-500/50 rounded-full blur-[130px]
          pointer-events-none">
        </div>

        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-purple-400 uppercase tracking-[5px] text-sm font-semibold">
            Our Memories
          </span>

          <h1 className="text-4xl md:text-6xl font-extrabold mt-5">
            Life at <span className="text-purple-400">E-Cell GKV</span>
          </h1>

          <p className="text-gray-400 mt-5 text-base md:text-lg leading-8">
            A glimpse into our journey of innovation, collaboration,
            entrepreneurship and unforgettable moments.
          </p>
        </div>

        {/* Masonry Gallery */}
        <div className="max-w-[1450px] mx-auto columns-1 sm:columns-2 lg:columns-3 gap-5">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="mb-5 break-inside-avoid overflow-hidden rounded-2xl border border-purple-500/20 bg-[#171629] shadow-lg hover:border-purple-400 hover:shadow-purple-500/20 transition-all duration-500"
            >
              <img
                src={image}
                alt={`E-Cell GKV memory ${index + 1}`}
                loading="lazy"
                className="block w-full h-auto"
              />
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="text-center mt-16">
          <p className="text-gray-400 text-sm md:text-base">
            Every picture tells a story. Every moment builds a legacy.
          </p>
        </div>
      </section>
    </>
  );
}