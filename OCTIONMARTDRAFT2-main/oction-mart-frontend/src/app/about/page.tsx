'use client';

import { useEffect, useState } from 'react';

export default function AboutPage() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // A small delay for the fade-in effect to be noticeable
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main
      className={`bg-liquid-blobs transition-opacity duration-1000 ease-in-out ${
        visible ? 'opacity-100' : 'opacity-0'
      } text-gray-300 min-h-screen w-full px-4 md:px-8 py-16 font-sans overflow-hidden`}
    >
      <div className="relative z-10 max-w-6xl mx-auto space-y-20 md:space-y-24">

        {/* Hero Section: A prominent, centered introduction */}
        <section className="text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-4 leading-tight tracking-tight">
            About <span className="text-blue-400">Oction Mart</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto">
            Empowering the future of digital auctions through innovation, trust, and cutting-edge technology.
          </p>
        </section>

        {/* Mission Section: A clean, card-like display of the mission */}
        <section className="bg-gradient-to-br from-gray-900 to-gray-850 rounded-2xl p-8 md:p-12 shadow-2xl space-y-6 transform hover:scale-105 transition-transform duration-300">
          <div className="flex items-center justify-center space-x-4 mb-4">
            <span className="w-8 h-8 text-blue-400 flex items-center justify-center text-4xl">🚀</span>
            <h2 className="text-3xl font-bold text-white">Our Mission</h2>
          </div>
          <p className="text-lg text-gray-400 leading-relaxed">
            At Oction Mart, we aim to revolutionize the way auctions are conducted online. Our goal is to provide
            a seamless, secure, and real-time bidding experience for users across the globe. We are committed to
            enabling smart, fast, and fair transactions in a transparent digital environment.
          </p>
        </section>

        {/* What We Offer Section: A visually appealing list with icons */}
        <section className="space-y-10">
          <div className="flex items-center justify-center space-x-4">
            <span className="w-8 h-8 text-blue-400 flex items-center justify-center text-4xl">✨</span>
            <h2 className="text-3xl font-bold text-white text-center">What We Offer</h2>
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <li className="bg-gradient-to-br from-gray-900 to-gray-850 rounded-xl p-6 shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
              <span className="flex items-center text-xl font-semibold text-white mb-2">
                <span className="w-6 h-6 text-yellow-400 mr-2 flex items-center justify-center">✨</span> Live Auction Participation
              </span>
              <p className="text-gray-400">Join real-time bidding with instant updates on all auctions.</p>
            </li>
            <li className="bg-gradient-to-br from-gray-900 to-gray-850 rounded-xl p-6 shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
              <span className="flex items-center text-xl font-semibold text-white mb-2">
                <span className="w-6 h-6 text-green-400 mr-2 flex items-center justify-center">🔐</span> Secure User Authentication
              </span>
              <p className="text-gray-400">Bid with confidence on a platform that values your security.</p>
            </li>
            <li className="bg-gradient-to-br from-gray-900 to-gray-850 rounded-xl p-6 shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
              <span className="flex items-center text-xl font-semibold text-white mb-2">
                <span className="w-6 h-6 text-purple-400 mr-2 flex items-center justify-center">📊</span> Powerful Dashboards
              </span>
              <p className="text-gray-400">Sellers and admins get full control over listings and user data.</p>
            </li>
            <li className="bg-gradient-to-br from-gray-900 to-gray-850 rounded-xl p-6 shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
              <span className="flex items-center text-xl font-semibold text-white mb-2">
                <span className="w-6 h-6 text-orange-400 mr-2 flex items-center justify-center">🤝</span> Seamless Transactions
              </span>
              <p className="text-gray-400">Integrated payment systems for fast and secure transactions.</p>
            </li>
          </ul>
        </section>

        {/* Technologies Section: A clean, card-like list */}
        <section className="space-y-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Built With</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 text-gray-200">
            <div className="bg-gray-800 px-6 py-4 rounded-xl border border-gray-700 font-medium flex flex-col items-center justify-center space-y-2 transition-transform duration-200 hover:shadow-lg hover:-translate-y-1">
              <span className="text-2xl">⚛️</span>
              <span className="text-sm">React</span>
            </div>
            <div className="bg-gray-800 px-6 py-4 rounded-xl border border-gray-700 font-medium flex flex-col items-center justify-center space-y-2 transition-transform duration-200 hover:shadow-lg hover:-translate-y-1">
              <span className="text-2xl">⚡</span>
              <span className="text-sm">Next.js</span>
            </div>
            <div className="bg-gray-800 px-6 py-4 rounded-xl border border-gray-700 font-medium flex flex-col items-center justify-center space-y-2 transition-transform duration-200 hover:shadow-lg hover:-translate-y-1">
              <span className="text-2xl">🎨</span>
              <span className="text-sm">Tailwind CSS</span>
            </div>
            <div className="bg-gray-800 px-6 py-4 rounded-xl border border-gray-700 font-medium flex flex-col items-center justify-center space-y-2 transition-transform duration-200 hover:shadow-lg hover:-translate-y-1">
              <span className="text-2xl">✍️</span>
              <span className="text-sm">TypeScript</span>
            </div>
            <div className="bg-gray-800 px-6 py-4 rounded-xl border border-gray-700 font-medium flex flex-col items-center justify-center space-y-2 transition-transform duration-200 hover:shadow-lg hover:-translate-y-1">
              <span className="text-2xl">🔥</span>
              <span className="text-sm">Firebase</span>
            </div>
            <div className="bg-gray-800 px-6 py-4 rounded-xl border border-gray-700 font-medium flex flex-col items-center justify-center space-y-2 transition-transform duration-200 hover:shadow-lg hover:-translate-y-1">
              <span className="text-2xl">🍃</span>
              <span className="text-sm">MongoDB</span>
            </div>
          </div>
        </section>

        {/* Call to Action Section: A clear, inviting button with hover effects */}
        <section className="text-center space-y-6">
          <h2 className="text-3xl font-bold text-white">Join the Next Generation of Auctions</h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Ready to explore? Discover live auctions, become a seller, or find your next great item.
          </p>
          <a
            href="/explore-auctions"
            className="inline-block bg-blue-500 text-white font-semibold px-8 py-4 rounded-full shadow-lg hover:bg-blue-600 transition-colors duration-300 transform hover:-translate-y-1"
          >
            Explore Auctions
          </a>
        </section>

      </div>
    </main>
  );
}
