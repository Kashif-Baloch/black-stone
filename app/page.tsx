"use client";

import { useState } from "react";
import Link from "next/link";
import Footer from "./layouts/Footer";
import Navbar from "./layouts/Navbar";

export default function Home() {
  return (
    <>
      <main className="min-h-screen bg-black text-white relative overflow-hidden">
        <div className="absolute z-0 -top-20 -right-20 w-148 h-148 rounded-full bg-[#FB03F5] shadow-xl shadow-[#FB03F5]/50 filter blur-[10rem] opacity-60"></div>
        <div className="absolute z-0 -bottom-60 -left-20 w-104 h-104 rounded-full bg-[#FB03F5] shadow-xl shadow-[#FB03F5]/50 filter blur-[10rem] opacity-60"></div>

        <Navbar />

        {/* Hero Section */}
        <section className="relative z-10 py-20 px-4">
          <div className="container max-w-6xl mx-auto text-center">
            <div className="mb-8">
              <div className="inline-block p-4 bg-gradient-to-r from-blue-500/20 to-purple-600/20 rounded-2xl border border-white/10 backdrop-blur-sm">
                <div className="text-6xl font-bold mb-2">Bs</div>
              </div>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Black Stone Future
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Experience the next generation of rewards and financial growth
              with cutting-edge stone technology
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/about"
                className="px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 rounded-xl transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                About Us
              </Link>
              <Link
                href="/features"
                className="px-8 py-4 text-lg font-semibold text-white border-2 border-white/20 hover:border-white/40 rounded-xl transition-all hover:bg-white/10"
              >
                Features
              </Link>
            </div>
          </div>
        </section>

        {/* Feature Grid */}
        <section className="relative z-10 py-16 px-4">
          <div className="container max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Feature 1 */}
              <div className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-6 hover:bg-white/10 transition-all hover:scale-105">
                <div className="text-blue-400 text-4xl mb-4">🚀</div>
                <h3 className="text-xl font-bold mb-2">Easy to start</h3>
                <p className="text-gray-300">
                  Get started in minutes with our streamlined onboarding process
                </p>
              </div>

              {/* Feature 2 */}
              <div className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-6 hover:bg-white/10 transition-all hover:scale-105">
                <div className="text-purple-400 text-4xl mb-4">📈</div>
                <h3 className="text-xl font-bold mb-2">Trust in stone</h3>
                <p className="text-gray-300">
                  Brings growth and stability to your investments
                </p>
              </div>

              {/* Feature 3 */}
              <div className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-6 hover:bg-white/10 transition-all hover:scale-105">
                <div className="text-pink-400 text-4xl mb-4">⚡</div>
                <h3 className="text-xl font-bold mb-2">Live Early Access</h3>
                <p className="text-gray-300">
                  Rewards program with exclusive benefits
                </p>
              </div>

              {/* Feature 4 */}
              <div className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-6 hover:bg-white/10 transition-all hover:scale-105">
                <div className="text-green-400 text-4xl mb-4">🔒</div>
                <h3 className="text-xl font-bold mb-2">100% Secure</h3>
                <p className="text-gray-300">
                  Your data and investments are protected with enterprise-grade
                  security
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Energize Your Future Section */}
        <section className="relative z-10 py-16 px-4">
          <div className="container max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="text-center lg:text-left">
                <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Energize Your Future
                </h2>
                <div className="mb-8">
                  <div className="inline-block p-6 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl border border-white/10 backdrop-blur-sm">
                    <div className="text-6xl font-bold mb-2">Bs</div>
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-4">
                  Black Stone Your Vision
                </h3>
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-start">
                    <span className="text-green-400 mr-3">✓</span>
                    <span>Advanced stone materials and technology</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-400 mr-3">✓</span>
                    <span>Sustainable and eco-friendly solutions</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-400 mr-3">✓</span>
                    <span>Transparent reward system</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-400 mr-3">✓</span>
                    <span>Community-driven growth opportunities</span>
                  </li>
                </ul>
              </div>
              <div className="flex justify-center">
                <div className="w-64 h-64 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center">
                  <div className="text-6xl font-bold text-white">Bs</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <Footer />
      </main>
    </>
  );
}
