import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";

interface ContactSectionProps {
  title?: string;
  subtitle?: string;
}

const ContactSection = ({
  title = "Contact the Web-Slinger",
  subtitle = "Send me a message and I'll swing back to you as soon as possible!",
}: ContactSectionProps) => {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  return (
    <section className="relative w-full py-16 md:py-24 bg-gradient-to-br from-[#1E3A8A] via-[#111827] to-[#DC2626] overflow-hidden">
      {/* Subtle Spider Web Background */}
      <div className="absolute inset-0 pointer-events-none select-none">
        {/* SVG background: dot mesh + abstract Spiderman logo, low opacity */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url('data:image/svg+xml;utf8,<svg width=\"100%\" height=\"100%\" viewBox=\"0 0 800 600\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><defs><pattern id=\"dots\" x=\"0\" y=\"0\" width=\"32\" height=\"32\" patternUnits=\"userSpaceOnUse\"><circle cx=\"16\" cy=\"16\" r=\"2\" fill=\"%231E3A8A\" fill-opacity=\"0.18\"/></pattern></defs><rect width=\"800\" height=\"600\" fill=\"url(%23dots)\"/><g opacity=\"0.13\"><path d=\"M400 180 L420 260 L410 340 L400 260 L390 340 L380 260 L400 180 Z M400 260 L400 420 M400 260 L370 420 M400 260 L430 420\" stroke=\"%23DC2626\" stroke-width=\"10\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><ellipse cx=\"400\" cy=\"250\" rx=\"30\" ry=\"18\" fill=\"%23DC2626\" fill-opacity=\"0.7\"/></g></svg>')`,
            backgroundRepeat: 'repeat',
            backgroundSize: '120px 120px',
            opacity: 0.7,
          }}
        ></div>
        {/* One faint red-blue web accent in the bottom right, away from text */}
        <div className="absolute bottom-8 right-8 w-56 h-56 bg-spider-web rounded-full animate-web-pulse opacity-15" style={{ background: 'radial-gradient(circle at 70% 70%, #DC2626 0%, #1E40AF 100%)' }}></div>
        {/* One Spider symbol, far from main content */}
        <div className="absolute top-8 left-8 text-7xl text-blue-900/10 animate-spider-spin">
          🕷️
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col items-center mb-10">
          <div className="relative">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 text-center relative">
              <span className="relative" style={{ fontFamily: 'Libertinus Sans, Arial, Helvetica, sans-serif', fontWeight: 700 }}>
                Contact the Web-Slinger 🕷️
                <div className="absolute -top-2 -right-2 text-2xl animate-bounce">
                  🕸️
                </div>
              </span>
            </h2>
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-gradient-to-r from-red-500 to-blue-500 rounded-full animate-web-pulse"></div>
          </div>
          <p className="text-white/80 text-center mt-6 max-w-2xl relative">
            <span className="relative">
              Send me a message and I'll swing back to you as soon as possible!
              🕷️
              <div className="absolute -right-4 top-0 text-red-400 animate-web-swing">
                🕸️
              </div>
            </span>
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Spider-Man Image with Web Effects */}
          <div className="flex justify-center lg:justify-start">
            <div className="relative">
              {/* Spider Web Frame */}
              <div className="absolute -inset-8 bg-spider-web rounded-full animate-spider-spin opacity-20"></div>

              {/* Web Strands */}
              <div className="absolute top-0 left-1/2 w-px h-20 bg-gradient-to-b from-red-500/50 to-transparent animate-web-swing"></div>
              <div className="absolute -top-4 left-1/2 w-8 h-px bg-gradient-to-r from-transparent to-red-500/50 animate-web-pulse"></div>

              {/* Main Image */}
              <img
                src="src\components\spider.png"
                alt="Spider-Man"
                className="max-w-full h-auto max-h-[500px] object-contain relative z-10 animate-web-swing"
              />

              {/* Floating Spider Symbols */}
              <div className="absolute -top-8 -right-8 text-4xl animate-upside">
                🕷️
              </div>
              <div
                className="absolute -bottom-8 -left-8 text-3xl animate-bounce"
                style={{ animationDelay: "1s" }}
              >
                🕸️
              </div>
              <div
                className="absolute top-1/2 -left-12 text-2xl animate-bounce"
                style={{ animationDelay: "2s" }}
              >
                🕷️
              </div>

              {/* Glowing Web Effect */}
              <div className="absolute inset-0 bg-gradient-to-tr from-red-500/10 to-blue-500/10 rounded-lg animate-web-pulse"></div>
            </div>
          </div>

          {/* Contact Form with Spider Web Border */}
          <div className="relative">
            {/* Web Border Effect */}
            <div className="absolute -inset-4 bg-spider-web rounded-lg opacity-10 animate-web-pulse"></div>

            <form
              className="space-y-4 relative z-10"
              onSubmit={async (e) => {
                e.preventDefault();
                setStatus("");
                setLoading(true);
                const form = e.target as HTMLFormElement;
                const formData = new FormData(form);
                const firstName = (formData.get("firstName") || "").toString().trim();
                const lastName = (formData.get("lastName") || "").toString().trim();
                const email = (formData.get("email") || "").toString().trim();
                const phone = (formData.get("phone") || "").toString().trim();
                const message = (formData.get("message") || "").toString().trim();
                const name = `${firstName} ${lastName}`.trim();
                try {
                  const res = await fetch("http://localhost:5000/api/contact", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ name, email, message, phone }),
                  });
                  const data = await res.json();
                  if (data.success) {
                    setStatus("Message sent! Thank you for your time,I'll get back to you soon.");
                    form.reset();
                  } else {
                    setStatus(data.error || "Failed to send message.");
                  }
                } catch (err) {
                  setStatus("Failed to send message. Please try again later.");
                }
                setLoading(false);
              }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Input
                    type="text"
                    name="firstName"
                    placeholder="First Name"
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-red-500"
                    required
                  />
                </div>
                <div>
                  <Input
                    type="text"
                    name="lastName"
                    placeholder="Last Name"
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-red-500"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-red-500"
                    required
                  />
                </div>
                <div>
                  <Input
                    type="tel"
                    name="phone"
                    placeholder="Phone No."
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-red-500"
                  />
                </div>
              </div>

              <div>
                <Textarea
                  name="message"
                  placeholder="Message"
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-red-500 min-h-[120px]"
                  required
                />
              </div>

              <div>
                <Button
                  type="submit"
                  className="bg-blue-900/100 text-white px-8 py-3 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg relative group border-2 border- hover:border-white hover:bg-gray-700 "
                  disabled={loading}
                >
                  <span className="relative">
                    {loading ? "Swinging..." : "Send Message"}
                    <div className="absolute -right-6 top-0 text-sm group-hover:animate-bounce">
                      🕸️
                    </div>
                  </span>
                </Button>
                {status && (
                  <div className="mt-4 text-center text-white/90 font-semibold">
                    {status}
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Newsletter Section with Spider Web Theme */}
        <div className="mt-24 relative">
          {/* Web Background for Newsletter */}
          <div className="absolute -inset-4 bg-spider-web rounded-2xl opacity-5 animate-web-pulse"></div>




          {/* <Card className="bg-white rounded-2xl p-6 md:p-8 shadow-xl max-w-4xl mx-auto relative z-10 border-2 border-red-100">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="text-center md:text-left relative">
                <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-2 relative">
                  <span className="relative">
                    Subscribe to our Spider-Newsletter 🕷️
                    <div className="absolute -top-1 -right-1 text-sm animate-bounce">
                      🕸️
                    </div>
                  </span>
                </h3>
                <p className="text-gray-600 relative">
                  &amp; Never miss latest web-slinging updates
                  <span className="ml-2 text-red-500 animate-bounce">🕷️</span>
                </p>
              </div>

              <div className="flex flex-col sm:flex-row w-full md:w-auto gap-3">
                <Input
                  type="email"
                  placeholder="Email Address"
                  className="rounded-full border-gray-300 focus:border-red-500 focus:ring-red-500"
                />
                <Button
                  type="submit"
                  className="bg-web-gradient hover:from-red-700 hover:to-blue-700 text-white rounded-full px-6 transition-all duration-300 hover:scale-105 relative group"
                  onClick={() => {
                    // Handle newsletter subscription
                    alert("Successfully subscribed to newsletter!");
                  }}
                >
                  <span className="relative">
                    Subscribe 🕷️
                    <div className="absolute -right-4 top-0 text-xs group-hover:animate-bounce">
                      🕸️
                    </div>
                  </span>
                </Button>
              </div>
            </div>
          </Card> */}


          
        </div>
      </div>
    </section>
  );

};

export default ContactSection;
