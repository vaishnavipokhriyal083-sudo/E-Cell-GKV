import React from "react";

import i1 from "../images/1.jpg";
import i2 from "../images/2.jpg";
import i3 from "../images/3.jpg";
import i4 from "../images/4.jpg";
import i5 from "../images/5.jpg";

const galleryImages = [
  {
    id: 1,
    image: i1,
    title: "E-Cell Team",
    category: "Our Team",
    position: "left-top",
  },
  {
    id: 2,
    image: i2,
    title: "Guest Speaker Session",
    category: "Guest Sessions",
    position: "center",
  },
  {
    id: 3,
    image: i3,
    title: "Campus Activities",
    category: "Campus Life",
    position: "right-top",
  },
  {
    id: 4,
    image: i4,
    title: "Networking Session",
    category: "Networking",
    position: "left-bottom",
  },
  {
    id: 5,
    image: i5,
    title: "Entrepreneurship Events",
    category: "Events",
    position: "right-bottom",
  },
];

export default function g2025() {
  return (
    <section className="min-h-screen bg-[#080914] text-white px-5 md:px-12 lg:px-20 py-24">

      {/* Heading */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-purple-400 uppercase tracking-[5px] text-sm font-semibold">
          Our Memories
        </span>

        <h1 className="text-4xl md:text-6xl font-extrabold mt-5">
          Life at{" "}
          <span className="text-purple-400">E-Cell GKV</span>
        </h1>

        <p className="text-gray-400 mt-5 text-base md:text-lg leading-8">
          A glimpse into our journey of innovation, collaboration,
          entrepreneurship and unforgettable moments.
        </p>
      </div>

      {/* Gallery Layout */}
      <div className="max-w-[1450px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-5 md:grid-rows-[240px_300px]">

        {galleryImages.map((item) => {
          const positionClasses = {
            "left-top": "md:col-start-1 md:row-start-1",
            "center": "md:col-start-2 md:row-span-2 md:row-start-1",
            "right-top": "md:col-start-3 md:row-start-1",
            "left-bottom": "md:col-start-1 md:row-start-2",
            "right-bottom": "md:col-start-3 md:row-start-2",
          };

          return (
            <div
              key={item.id}
              className={`group relative overflow-hidden rounded-2xl border border-purple-500/20 bg-[#171629] shadow-lg hover:border-purple-400 hover:shadow-purple-500/20 transition-all duration-500 min-h-[250px] ${positionClasses[item.position]} ${
                item.position === "center" ? "md:min-h-0" : ""
              }`}
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover absolute inset-0 transition-transform duration-700 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent opacity-80 group-hover:opacity-100 transition-all duration-500" />

              {/* Image Content */}
              <div className="absolute bottom-0 left-0 p-5 md:p-6 translate-y-3 group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-purple-300 text-xs uppercase tracking-[2px] font-semibold">
                  {item.category}
                </span>

                <h3 className="text-lg md:text-xl font-bold mt-2">
                  {item.title}
                </h3>
              </div>
            </div>
          );
        })}

      </div>

      {/* Footer */}
      <div className="text-center mt-16">
        <p className="text-gray-400 text-sm md:text-base">
          Every picture tells a story. Every moment builds a legacy.
        </p>
      </div>

    </section>
  );
}
   