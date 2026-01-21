"use client";

import Navbar from "../layouts/Navbar";
import Footer from "../layouts/Footer";

export default function Features() {
  return (
    <>
      <main className="min-h-screen bg-black text-white relative overflow-hidden">
        <div className="absolute z-0 -top-20 -right-20 w-148 h-148 rounded-full bg-[#FB03F5] shadow-xl shadow-[#FB03F5]/50 filter blur-[10rem] opacity-60"></div>
        <div className="absolute z-0 -bottom-60 -left-20 w-104 h-104 rounded-full bg-[#FB03F5] shadow-xl shadow-[#FB03F5]/50 filter blur-[10rem] opacity-60"></div>

        <Navbar />

        {/* Features Hero Section */}
        <section className="relative z-10 py-20 px-4">
          <div className="container max-w-6xl mx-auto text-center">
            <div className="mb-8">
              <div className="inline-block p-4 bg-gradient-to-r from-blue-500/20 to-purple-600/20 rounded-2xl border border-white/10 backdrop-blur-sm">
                <div className="text-6xl font-bold mb-2">Bs</div>
              </div>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Powerful Features
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Discover the cutting-edge features that make Black Stone the
              ultimate platform for growth
            </p>
          </div>
        </section>

        {/* Main Features Grid */}
        <section className="relative z-10 py-16 px-4">
          <div className="container max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Core Features
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Feature 1 */}
              <div className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-8 hover:bg-white/10 transition-all hover:scale-105">
                <div className="text-blue-400 text-5xl mb-6">🚀</div>
                <h3 className="text-2xl font-bold mb-4">Instant Rewards</h3>
                <p className="text-gray-300 mb-4">
                  Get rewarded immediately for your participation with our
                  instant reward system
                </p>
                <ul className="space-y-2 text-gray-400">
                  <li className="flex items-center">
                    <span className="text-green-400 mr-2">✓</span>
                    <span>Real-time reward distribution</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-400 mr-2">✓</span>
                    <span>Multiple reward types</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-400 mr-2">✓</span>
                    <span>Transparent tracking</span>
                  </li>
                </ul>
              </div>

              {/* Feature 2 */}
              <div className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-8 hover:bg-white/10 transition-all hover:scale-105">
                <div className="text-purple-400 text-5xl mb-6">🔒</div>
                <h3 className="text-2xl font-bold mb-4">Advanced Security</h3>
                <p className="text-gray-300 mb-4">
                  Enterprise-grade security to protect your investments and data
                </p>
                <ul className="space-y-2 text-gray-400">
                  <li className="flex items-center">
                    <span className="text-green-400 mr-2">✓</span>
                    <span>Multi-factor authentication</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-400 mr-2">✓</span>
                    <span>End-to-end encryption</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-400 mr-2">✓</span>
                    <span>Regular security audits</span>
                  </li>
                </ul>
              </div>

              {/* Feature 3 */}
              <div className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-8 hover:bg-white/10 transition-all hover:scale-105">
                <div className="text-pink-400 text-5xl mb-6">📊</div>
                <h3 className="text-2xl font-bold mb-4">Real-time Analytics</h3>
                <p className="text-gray-300 mb-4">
                  Track your performance with comprehensive analytics dashboard
                </p>
                <ul className="space-y-2 text-gray-400">
                  <li className="flex items-center">
                    <span className="text-green-400 mr-2">✓</span>
                    <span>Live performance metrics</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-400 mr-2">✓</span>
                    <span>Detailed reports</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-400 mr-2">✓</span>
                    <span>Customizable dashboards</span>
                  </li>
                </ul>
              </div>

              {/* Feature 4 */}
              <div className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-8 hover:bg-white/10 transition-all hover:scale-105">
                <div className="text-green-400 text-5xl mb-6">⚡</div>
                <h3 className="text-2xl font-bold mb-4">Lightning Fast</h3>
                <p className="text-gray-300 mb-4">
                  Experience blazing fast transactions and platform performance
                </p>
                <ul className="space-y-2 text-gray-400">
                  <li className="flex items-center">
                    <span className="text-green-400 mr-2">✓</span>
                    <span>Sub-second transactions</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-400 mr-2">✓</span>
                    <span>Global CDN network</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-400 mr-2">✓</span>
                    <span>Optimized infrastructure</span>
                  </li>
                </ul>
              </div>

              {/* Feature 5 */}
              <div className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-8 hover:bg-white/10 transition-all hover:scale-105">
                <div className="text-yellow-400 text-5xl mb-6">🌍</div>
                <h3 className="text-2xl font-bold mb-4">Global Access</h3>
                <p className="text-gray-300 mb-4">
                  Access your rewards and investments from anywhere in the world
                </p>
                <ul className="space-y-2 text-gray-400">
                  <li className="flex items-center">
                    <span className="text-green-400 mr-2">✓</span>
                    <span>Multi-currency support</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-400 mr-2">✓</span>
                    <span>24/7 availability</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-400 mr-2">✓</span>
                    <span>Mobile optimized</span>
                  </li>
                </ul>
              </div>

              {/* Feature 6 */}
              <div className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-8 hover:bg-white/10 transition-all hover:scale-105">
                <div className="text-cyan-400 text-5xl mb-6">🤝</div>
                <h3 className="text-2xl font-bold mb-4">Community Driven</h3>
                <p className="text-gray-300 mb-4">
                  Join a thriving community of investors and innovators
                </p>
                <ul className="space-y-2 text-gray-400">
                  <li className="flex items-center">
                    <span className="text-green-400 mr-2">✓</span>
                    <span>Community forums</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-400 mr-2">✓</span>
                    <span>Expert support</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-400 mr-2">✓</span>
                    <span>Regular events</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Technology Stack Section */}
        <section className="relative z-10 py-16 px-4">
          <div className="container max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Cutting-Edge Technology
                </h2>
                <p className="text-lg text-gray-300 mb-6">
                  Built with the latest technologies to ensure maximum
                  performance and security
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-4">
                    <h4 className="font-bold mb-2">Stone Blockchain</h4>
                    <p className="text-sm text-gray-400">
                      Proprietary blockchain technology
                    </p>
                  </div>
                  <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-4">
                    <h4 className="font-bold mb-2">AI Integration</h4>
                    <p className="text-sm text-gray-400">
                      Smart AI-powered insights
                    </p>
                  </div>
                  <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-4">
                    <h4 className="font-bold mb-2">Cloud Native</h4>
                    <p className="text-sm text-gray-400">
                      Scalable cloud infrastructure
                    </p>
                  </div>
                  <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-4">
                    <h4 className="font-bold mb-2">Real-time Sync</h4>
                    <p className="text-sm text-gray-400">
                      Instant data synchronization
                    </p>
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

        <Footer />
      </main>
    </>
  );
}
