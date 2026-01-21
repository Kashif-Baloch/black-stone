"use client";

import Navbar from "../layouts/Navbar";
import Footer from "../layouts/Footer";

export default function About() {
  return (
    <>
      <main className="min-h-screen bg-black text-white relative overflow-hidden">
        <div className="absolute z-0 -top-20 -right-20 w-148 h-148 rounded-full bg-[#FB03F5] shadow-xl shadow-[#FB03F5]/50 filter blur-[10rem] opacity-60"></div>
        <div className="absolute z-0 -bottom-60 -left-20 w-104 h-104 rounded-full bg-[#FB03F5] shadow-xl shadow-[#FB03F5]/50 filter blur-[10rem] opacity-60"></div>

        <Navbar />

        {/* About Hero Section */}
        <section className="relative z-10 py-20 px-4">
          <div className="container max-w-6xl mx-auto text-center">
            <div className="mb-8">
              <div className="inline-block p-4 bg-gradient-to-r from-blue-500/20 to-purple-600/20 rounded-2xl border border-white/10 backdrop-blur-sm">
                <div className="text-6xl font-bold mb-2">Bs</div>
              </div>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              About Black Stone
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Pioneering the future of rewards and financial growth through
              innovative Stone technology
            </p>
          </div>
        </section>

        {/* Mission Section */}
        <section className="relative z-10 py-16 px-4">
          <div className="container max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Our Mission
                </h2>
                <p className="text-lg text-gray-300 mb-6">
                  To revolutionize the rewards industry by leveraging
                  cutting-edge Stone technology to create sustainable,
                  transparent, and profitable investment opportunities for
                  everyone.
                </p>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 mr-4"></div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">Innovation</h3>
                      <p className="text-gray-300">
                        Pushing boundaries with advanced Stone solutions
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 mr-4"></div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">Sustainability</h3>
                      <p className="text-gray-300">
                        Eco-friendly approach to financial growth
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-pink-400 rounded-full mt-2 mr-4"></div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">Community</h3>
                      <p className="text-gray-300">
                        Building a network of empowered investors
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex justify-center">
                <div className="w-64 h-64 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center">
                  <div className="text-6xl font-bold text-white">Li</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="relative z-10 py-16 px-4">
          <div className="container max-w-6xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Meet Our Team
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-6 hover:bg-white/10 transition-all">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">JD</span>
                </div>
                <h3 className="text-xl font-bold mb-2">John Doe</h3>
                <p className="text-gray-300 mb-2">CEO & Founder</p>
                <p className="text-sm text-gray-400">
                  Visionary leader with 15+ years in Stone technology
                </p>
              </div>
              <div className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-6 hover:bg-white/10 transition-all">
                <div className="w-20 h-20 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">SJ</span>
                </div>
                <h3 className="text-xl font-bold mb-2">Sarah Johnson</h3>
                <p className="text-gray-300 mb-2">CTO</p>
                <p className="text-sm text-gray-400">
                  Tech expert specializing in blockchain and Stone solutions
                </p>
              </div>
              <div className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-6 hover:bg-white/10 transition-all">
                <div className="w-20 h-20 bg-gradient-to-r from-pink-400 to-blue-400 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">MC</span>
                </div>
                <h3 className="text-xl font-bold mb-2">Mike Chen</h3>
                <p className="text-gray-300 mb-2">Head of Operations</p>
                <p className="text-sm text-gray-400">
                  Operations guru ensuring smooth platform performance
                </p>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
}
