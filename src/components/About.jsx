import React from "react";

import {
  Lightbulb,
  Rocket,
  TrendingUp,
  Users,
  CalendarDays,
  Trophy,
} from "lucide-react";

import cllgimage from "./cllg.png";

export default function About() {

  const values = [
    { title: "Innovate", icon: Lightbulb },
    { title: "Ideate", icon: Rocket },
    { title: "Elevate", icon: TrendingUp },
  ];

  const stats = [
    {
      icon: Users,
      title: "A Community",
      subtitle: "of Dreamers",
    },
    {
      icon: CalendarDays,
      title: "100+",
      subtitle: "Events & Initiatives",
    },
    {
      icon: Trophy,
      title: "Countless",
      subtitle: "Ideas to Impact",
    },
  ];

  return (
    <section
        id="about"
        className="relative scroll-mt-30 isolate mx-auto max-w-[1450px] overflow-hidden px-6 pb-10 pt-24 text-white lg:px-10"
        >
          
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-20 -top-20 -z-10 h-64 w-64 rounded-full bg-purple-800/40 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-32 -right-20 -z-10 h-96 w-96 rounded-full bg-purple-700/30 blur-3xl" />


      {/* Main About Section */}
      <div className="relative z-10 grid grid-cols-1 items-center gap-10 xl:grid-cols-[1.1fr_0.9fr]">

        {/* LEFT SIDE - TEXT CONTENT */}
        <div className="w-full min-w-0">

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
            <span className="text-purple-400">
              Ideas.
            </span>

            <br />

            Building{" "}
            <span className="text-purple-400">
              Tomorrow.
            </span>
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

          <p className="text-base leading-8 text-gray-300 md:text-lg">
            Together, we aim to cultivate an entrepreneurial
            ecosystem and transform bold ideas into{" "}
            <span className="font-bold text-purple-400">
              real-world solutions.
            </span>
          </p>


          {/* Values - Innovate, Ideate, Elevate */}
          <div className="mt-8 flex items-center">

            {values.map((value, index) => {
              const Icon = value.icon;

              return (
                <div
                  key={value.title}
                  className={`flex min-w-0 flex-1 flex-col items-center px-3 ${
                    index !== 2
                      ? "border-r border-gray-500"
                      : ""
                  }`}
                >
                  <Icon
                    size={39}
                    strokeWidth={1.7}
                    className="mb-2 text-purple-400"
                  />

                  <h3 className="text-sm font-bold text-purple-400 md:text-lg">
                    {value.title}
                  </h3>
                </div>
              );
            })}

          </div>

        </div>


        {/* RIGHT SIDE - CAMPUS IMAGE */}
        <div className="relative w-full min-w-0">

         <div className="relative h-[280px] w-full overflow-hidden rounded-[35px] border-[3px] border-purple-400 shadow-[0_0_35px_rgba(168,85,247,0.18)] sm:h-[380px] xl:h-[465px]">
            <img
              src={cllgimage}
              alt="E-Cell GKV University Campus"
              className="h-full w-full object-cover"
            />

            

          </div>

        </div>

      </div>


      {/* STATISTICS SECTION */}
      <section className="relative z-10 mt-12 grid grid-cols-1 items-center gap-8 md:grid-cols-3">

        {stats.map((stat, index) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className={`flex items-center justify-center gap-5 px-5 ${
                index !== 2
                  ? "md:border-r md:border-gray-500"
                  : ""
              }`}
            >

              <Icon
                size={43}
                strokeWidth={1.7}
                className="shrink-0 text-purple-400"
              />

              <div>
                <h3 className="text-lg font-bold md:text-xl">
                  {stat.title}
                </h3>

                <p className="text-sm text-gray-300 md:text-base">
                  {stat.subtitle}
                </p>
              </div>

            </div>
          );
        })}

      </section>

    </section>
  );
}
