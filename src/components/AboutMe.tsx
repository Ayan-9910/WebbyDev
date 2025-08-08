import React from "react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
// Replace with your actual photo path
import myPhoto from "./ph.png";

const AboutMe = () => {
  return (
    <section
      id="aboutme"
      className="relative w-full py-20 md:py-32 bg-gradient-to-br from-gray-900 via-red-900/20 to-blue-900/20 overflow-hidden"
    >
      {/* Spiderman Web Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-web-pattern bg-repeat opacity-5" style={{ backgroundSize: "120px 120px" }}></div>
        {/* Animated Web and Spider Elements */}
        <div className="absolute top-10 left-10 w-40 h-40 bg-spider-web rounded-full animate-web-pulse opacity-10"></div>
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-spider-web rounded-full animate-web-pulse opacity-15"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-9xl text-red-500/10 animate-spider-spin">🕷️</div>
      </div>
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center md:items-stretch gap-10 md:gap-16">
          {/* Left: Big Spiderman Themed Photo */}
          <div className="relative flex-shrink-0 flex items-center justify-center w-full md:w-auto">
            {/* Spiderman Themed Border (no gray) */}
            <div className="absolute -inset-6 md:-inset-8 rounded-full border-8 border-gradient-to-tr from-red-600 via-blue-500 to-red-600 animate-web-pulse shadow-2xl"></div>
            <Avatar className="w-56 h-56 md:w-72 md:h-72 border-8 border-red-600 shadow-2xl relative z-10">
              <AvatarImage src={myPhoto} alt="Ayan Barman" className="object-cover" />
              <AvatarFallback className="text-4xl">AB</AvatarFallback>
            </Avatar>
            {/* Web overlay */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <svg width="320" height="320" viewBox="0 0 320 320" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute w-full h-full">
                <circle cx="160" cy="160" r="150" stroke="#e11d48" strokeWidth="3" strokeDasharray="12 12" />
                <circle cx="160" cy="160" r="120" stroke="#2563eb" strokeWidth="3" strokeDasharray="10 10" />
                <circle cx="160" cy="160" r="90" stroke="#e11d48" strokeWidth="3" strokeDasharray="8 8" />
              </svg>
            </div>
          </div>
          {/* Right: Details */}
          <div className="flex-1 flex flex-col justify-center">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4 flex items-center gap-3">
              About Me
              <span className="text-3xl md:text-4xl animate-bounce">🕸️</span>
            </h2>
            <p className="text-xl md:text-2xl text-white/90 mb-6 font-medium leading-relaxed">
              Hi, I'm <span className="text-red-400 font-bold">Ayan Barman</span> — Dedicated and detail-oriented 4th-year Engineering student at Haldia Institute of Technology with a strong foundation in machine
learning, data structures and algorithms (C language), and core subjects like DBMS and OS. Proficient in Python, complemented by
hands-on experience in soft computing. Passionate about leveraging technical knowledge to design innovative solutions and contribute
to impactful projects. Adept at problem-solving and eager to grow in dynamic, technology-driven environments..!
            </p>
            <ul className="flex flex-wrap gap-4 mb-6">
              <li className="bg-red-600/90 text-white px-5 py-2 rectangle-full text-base font-bold shadow-lg border-2 border-blue-500/60">Web Developer</li>
              <li className="bg-blue-600/90 text-white px-5 py-2 rectangle-full text-base font-bold shadow-lg border-2 border-red-500/60">UI/UX Enthusiast</li>
              <li className="bg-black/80 text-white px-5 py-2 rectangle-full text-base font-bold shadow-lg border-2 border-blue-500/60">Marvel Fan</li>
            </ul>
            <div className="flex gap-4 mt-2">
              <a href="https://www.linkedin.com/in/ayan-barman-745834291" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white rounded-full font-semibold shadow transition-all duration-200">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.76 0-5 2.24-5 5v14c0 2.76 2.24 5 5 5h14c2.76 0 5-2.24 5-5v-14c0-2.76-2.24-5-5-5zm-11 19h-3v-9h3v9zm-1.5-10.28c-.97 0-1.75-.79-1.75-1.75s.78-1.75 1.75-1.75 1.75.79 1.75 1.75-.78 1.75-1.75 1.75zm15.5 10.28h-3v-4.5c0-1.08-.02-2.47-1.5-2.47-1.5 0-1.73 1.17-1.73 2.39v4.58h-3v-9h2.89v1.23h.04c.4-.75 1.38-1.54 2.84-1.54 3.04 0 3.6 2 3.6 4.59v4.72z"/></svg>
                LinkedIn
              </a>
              <a href="mailto:ayanbarman9910@gmail.com" className="inline-flex items-center gap-2 px-4 py-2 bg-red-700 hover:bg-red-800 text-white rounded-full font-semibold shadow transition-all duration-200">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 13.065l-8-5.065v10h16v-10l-8 5.065zm8-7.065h-16c-1.104 0-2 .896-2 2v.217l10 6.333 10-6.333v-.217c0-1.104-.896-2-2-2z"/></svg>
                Email
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;