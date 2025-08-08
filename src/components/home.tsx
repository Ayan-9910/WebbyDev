import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  ChevronDown,
  Github,
  Linkedin,
  Twitter,
  Mail,
  Phone,
  MapPin,
  Instagram,
} from "lucide-react";
import SkillsSection from "./SkillsSection";
import ProjectsGallery from "./ProjectsGallery";
import ContactSection from "./ContactSection";
import AboutMe from "./AboutMe";

function Home() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Sticky Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/20 backdrop-blur-md border-b border-white/10 font-[Inter] font-semibold">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold text-white">
              Webby<span className="text-blue-500">Dev</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <button
                onClick={() => scrollToSection("hero")}
                className="text-white hover:text-red-400 transition-colors"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection("aboutme")}
                className="text-white hover:text-blue-400 transition-colors"
              >
                About Me
              </button>
              <button
                onClick={() => scrollToSection("skills")}
                className="text-white hover:text-red-400 transition-colors"
              >
                Skills
              </button>
              <button
                onClick={() => scrollToSection("projects")}
                className="text-white hover:text-red-400 transition-colors"
              >
                Projects
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-white hover:text-red-400 transition-colors"
              >
                Contact
              </button>
            </div>
            <div className="flex space-x-4">
              <a
                href="https://www.github.com//Ayan-9910"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-gray-400 transition-colors"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/ayan-barman-745834291"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-blue-400 transition-colors"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="https://www.instagram.com/itshuki_7"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-rose-400 transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </nav>
      {/* Hero Section */}
      <section
        id="hero"
        className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black overflow-hidden"
      >
        {/* Spider Web Background */}
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0 bg-web-pattern bg-repeat"
            style={{ backgroundSize: "100px 100px" }}
          ></div>
        </div>

        {/* Animated Spider Elements */}
        <div className="absolute inset-0">
          {/* Floating Spider Webs */}
          <div className="absolute top-20 left-10 w-32 h-32 bg-spider-web rounded-full animate-web-pulse opacity-20"></div>
          <div
            className="absolute top-40 right-20 w-24 h-24 bg-spider-web rounded-full animate-web-pulse opacity-15"
            style={{ animationDelay: "2s" }}
          ></div>
          <div
            className="absolute bottom-40 left-20 w-20 h-20 bg-spider-web rounded-full animate-web-pulse opacity-25"
            style={{ animationDelay: "4s" }}
          ></div>

          {/* Spider Symbols */}
          <div className="absolute top-32 right-32 text-6xl text-red-500/20 animate-spider-spin">
            🕷️
          </div>
          <div
            className="absolute bottom-32 left-32 text-4xl text-blue-500/20 animate-spider-spin"
            style={{ animationDelay: "3s", animationDirection: "reverse" }}
          >
            🕸️
          </div>

          {/* Web Lines */}
          <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-red-500/20 via-transparent to-blue-500/20 animate-web-swing"></div>
          <div
            className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-blue-500/20 via-transparent to-red-500/20 animate-web-swing"
            style={{ animationDelay: "2s" }}
          ></div>
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <div
            className={`transition-all duration-1000 ${isVisible ? "animate-fade-in" : "opacity-0"}`}
          >
            {/* Hero Image with Spider-Man Elements */}
            <div className="mb-8 flex justify-center">
              <div className="relative">
                {/* Spider Web Border */}
                <div className="absolute -inset-4 bg-spider-web rounded-full animate-spider-spin opacity-30"></div>
                <img
                  src="/hero-image.jpg"
                  alt="Spider-Man Developer"
                  className="w-64 h-64 md:w-80 md:h-80 rounded-full object-cover border-4 border-red-500/50 shadow-2xl animate-web-swing relative z-10"
                />

                {/* Main Image */}

                {/* Glowing Web Effect */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-red-500/30 to-blue-500/30 animate-web-pulse"></div>

                {/* Spider Symbols Around Image */}
                <div className="absolute -top-4 -right-4 text-3xl animate-bounce">
                  🕷️
                </div>
                <div
                  className="absolute -bottom-4 -left-4 text-2xl animate-bounce"
                  style={{ animationDelay: "1s" }}
                >
                  🕸️
                </div>

                {/* Web Strands */}
                <div className="absolute top-1/2 -left-8 w-8 h-px bg-gradient-to-r from-transparent to-red-500/50 animate-web-pulse"></div>
                <div
                  className="absolute top-1/2 -right-8 w-8 h-px bg-gradient-to-l from-transparent to-blue-500/50 animate-web-pulse"
                  style={{ animationDelay: "1s" }}
                ></div>
              </div>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 animate-slide-up relative">
              <span className="relative" style={{ fontFamily: 'Frijole, Arial, Helvetica, sans-serif' }}>
                Welcome to
                <div className="absolute -top-2 -right-2 text-2xl animate-bounce">
                  🕷️
                </div>
              </span>
              <span className="block text-transparent bg-clip-text bg-web-gradient animate-web-pulse relative" style={{ fontFamily: 'Frijole, Arial, Helvetica, sans-serif' }}>
                Webby-Verse
                <div
                  className="absolute -bottom-2 -left-2 text-xl animate-bounce"
                  style={{ animationDelay: "0.5s" }}
                >
                  🕸️
                </div>
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-white/80 mb-8 max-w-3xl mx-auto animate-slide-up relative font-semibold" style={{ animationDelay: "0.2s" }}>
              <span className="relative" style={{ fontFamily: 'Averia Libre, Arial, Helvetica, sans-serif' }}>
                &quot;With great code comes great responsibility&quot; <br></br> I'm a
                full-stack developer who swings between creativity and
                functionality to build amazing web experiences.
                <div className="absolute -right-4 top-0 text-red-400 animate-web-swing">
                </div>
              </span>
            </p>

            <div
              className="flex flex-col sm:flex-row gap-4 justify-center animate-scale-in"
              style={{ animationDelay: "0.4s" }}
            >
              <Button
                onClick={() => scrollToSection("projects")}
                className="border-2 border-transparent bg-blue-600 hover:bg-gray-700 hover:border-white text-white px-8 py-3 text-lg rounded-full transition-all hover:scale-105"
              >
                View My Work
              </Button>
              <Button
                onClick={() => scrollToSection("contact")}
                variant="outline"
                className="border-2 text-black hover:bg-gray-600 hover:text-white hover:border-white-400 px-8 py-3 text-lg rounded-full transition-all duration-300 hover:scale-105"
              >
                Get In Touch
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="h-8 w-8 text-white/60" />
        </div>
      </section>
      {/* About Me Section */}
      <AboutMe />
      {/* Skills Section */}
      <section id="skills">
        <SkillsSection />
      </section>
      {/* Projects Section */}
      <section id="projects">
        <ProjectsGallery />
      </section>
      {/* Contact Section */}
      <section id="contact">
        <ContactSection />
      </section>
      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 border-t border-gray-800">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">
                Webby<span className="text-blue-500">Dev</span>
              </h3>
              <p className="text-gray-400">
                Building the web, one line of code at a time.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2">
                <button
                  onClick={() => scrollToSection("skills")}
                  className="block text-gray-400 hover:text-white transition-colors"
                >
                  Skills
                </button>
                <button
                  onClick={() => scrollToSection("projects")}
                  className="block text-gray-400 hover:text-white transition-colors"
                >
                  Projects
                </button>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="block text-gray-400 hover:text-white transition-colors"
                >
                  Contact
                </button>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Connect</h4>
              <div className="flex space-x-4">
                <a
                  href="mailto:ayanbarman760183@gmail.com"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <Mail className="h-5 w-5" />
                </a>
                <a
                  href="tel:+917601836058"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <Phone className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <MapPin className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 WebbyDev. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;
