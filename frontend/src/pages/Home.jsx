import React from 'react';

const Home = () => {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-zinc-100 font-sans selection:bg-orange-500 selection:text-white">
      {/* Navbar */}
      <nav className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <a href="#" className="text-xl font-bold tracking-tight text-white">
          Brand<span className="text-orange-500">.</span>
        </a>

        <div className="hidden md:flex items-center gap-8 text-sm text-zinc-400">
          <a href="#features" className="hover:text-white transition">Features</a>
          <a href="#about" className="hover:text-white transition">About</a>
          <a href="#pricing" className="hover:text-white transition">Pricing</a>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="/login"
            className="text-sm font-medium text-zinc-300 hover:text-white transition"
          >
            Log in
          </a>
          <a
            href="/signup"
            className="text-sm font-medium bg-white text-black px-4 py-2 rounded-lg hover:bg-zinc-200 transition"
          >
            Get Started
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-5xl mx-auto px-6 pt-24 pb-20 text-center">
        <div className="inline-block mb-6 px-3.5 py-1.5 rounded-full border border-zinc-800 bg-zinc-900/60 text-xs font-medium text-zinc-300">
          Now in public beta &rarr;
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-[1.1] max-w-3xl mx-auto">
          Build faster, ship cleaner, and scale without the{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-500">
            complexity.
          </span>
        </h1>

        <p className="mt-6 text-base sm:text-lg text-zinc-400 max-w-xl mx-auto leading-relaxed">
          A minimal workspace designed to keep your workflow focused. Everything you need to launch your next project in one clean interface.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="/signup"
            className="w-full sm:w-auto px-7 py-3.5 rounded-lg bg-orange-500 text-white font-semibold text-sm hover:bg-orange-600 transition shadow-lg shadow-orange-500/20"
          >
            Start Building Free
          </a>
          <a
            href="#features"
            className="w-full sm:w-auto px-7 py-3.5 rounded-lg border border-zinc-800 bg-zinc-900/50 text-zinc-300 font-semibold text-sm hover:bg-zinc-800 hover:text-white transition"
          >
            Explore Features
          </a>
        </div>
      </main>

      {/* Feature Grid */}
      <section id="features" className="max-w-6xl mx-auto px-6 py-20 border-t border-zinc-900">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 hover:border-zinc-700 transition">
            <div className="w-10 h-10 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400 font-bold mb-4">
              01
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Lightning Fast</h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Engineered for zero bloat and instant response times across every device and screen size.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 hover:border-zinc-700 transition">
            <div className="w-10 h-10 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400 font-bold mb-4">
              02
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Clean Architecture</h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Modular structure that stays readable and easy to extend as your application grows.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 hover:border-zinc-700 transition">
            <div className="w-10 h-10 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400 font-bold mb-4">
              03
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Secure by Default</h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Built with modern authentication standards and best practices baked right in from day one.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="max-w-6xl mx-auto px-6 py-10 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 gap-4">
        <p>&copy; {new Date().getFullYear()} Brand Inc. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-zinc-300 transition">Privacy</a>
          <a href="#" className="hover:text-zinc-300 transition">Terms</a>
          <a href="#" className="hover:text-zinc-300 transition">GitHub</a>
        </div>
      </footer>
    </div>
  );
};

export default Home;