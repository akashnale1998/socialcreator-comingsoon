import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Instagram, Youtube, Send, Zap, Rocket, Clock } from 'lucide-react';

// --- Countdown Component ---
const Countdown = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0, hours: 0, minutes: 0, seconds: 0
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const difference = +new Date(targetDate) - +new Date();
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="flex gap-4 md:gap-8 justify-center items-center my-8">
      {Object.entries(timeLeft).map(([unit, value]) => (
        <div key={unit} className="flex flex-col items-center">
          <div className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500">
            {value.toString().padStart(2, '0')}
          </div>
          <div className="text-[10px] md:text-xs uppercase tracking-widest text-gray-500 font-medium">
            {unit}
          </div>
        </div>
      ))}
    </div>
  );
};

// --- Feature Card Component ---
const FeatureCard = ({ icon: Icon, title, description }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:border-purple-500/50 transition-colors"
  >
    <div className="w-12 h-12 rounded-lg bg-purple-500/10 flex items-center justify-center mb-6 border border-purple-500/20">
      <Icon className="w-6 h-6 text-purple-500" />
    </div>
    <h3 className="text-xl font-semibold mb-3 text-white">{title}</h3>
    <p className="text-gray-400 leading-relaxed">{description}</p>
  </motion.div>
);

function App() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setEmail('');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background text-white selection:bg-purple-500/30">
      {/* Background Glows */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[120px]" />
      </div>

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-20">
        
        {/* Navigation / Logo */}
        <nav className="flex justify-between items-center mb-24">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center shadow-lg shadow-purple-500/20 group-hover:scale-110 transition-transform">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight">SocialCreator <span className="text-purple-500">AI</span></span>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="text-center mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-purple-400 mb-8 backdrop-blur-sm">
              <Rocket className="w-4 h-4" />
              <span>Launching Q2 2026</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold mb-8 tracking-tight leading-[1.1]">
              AI Tools to Help <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-blue-400 to-pink-400">
                Creators Go Viral
              </span>
            </h1>
            
            <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-400 mb-12 leading-relaxed">
              Generate viral hooks, captions, and content ideas for Instagram and YouTube in seconds. 
              Built for the next generation of social media influencers.
            </p>

            {/* Launching Soon & Countdown */}
            <div className="mb-12">
              <div className="inline-block px-3 py-1 rounded-md bg-purple-500/10 border border-purple-500/20 text-xs font-bold uppercase tracking-[0.2em] text-purple-500 mb-4">
                Launching Soon
              </div>
              <Countdown targetDate="2026-06-01T00:00:00" />
            </div>

            {/* Buttons & Waitlist */}
            <div className="flex flex-col md:flex-row gap-4 justify-center items-center mb-12">
              <button 
                onClick={() => document.getElementById('waitlist').scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition-all transform hover:scale-105 active:scale-95 shadow-xl shadow-white/10"
              >
                Join the Waitlist
              </button>
              <button className="px-8 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-full hover:bg-white/10 transition-all backdrop-blur-sm">
                Get Early Access
              </button>
            </div>

            {/* Social Proof Placeholder */}
            <div className="flex justify-center items-center gap-8 text-gray-500 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
              <Instagram className="w-6 h-6 hover:text-white cursor-pointer" />
              <Youtube className="w-7 h-7 hover:text-white cursor-pointer" />
              <div className="h-4 w-[1px] bg-white/20" />
              <span className="text-sm font-medium">Join 2,000+ creators</span>
            </div>
          </motion.div>
        </section>

        {/* Features Section */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
          <FeatureCard 
            icon={Sparkles}
            title="Viral Hook Generator"
            description="Generate scroll-stopping hooks for your reels and shorts. Optimized for high retention and engagement."
          />
          <FeatureCard 
            icon={Instagram}
            title="AI Caption Generator"
            description="Create engaging captions and high-performing hashtags in seconds. Multi-platform optimization included."
          />
          <FeatureCard 
            icon={Send}
            title="Content Idea Generator"
            description="Never run out of viral content ideas. AI-driven trends analysis to keep you ahead of the algorithm."
          />
        </section>

        {/* Waitlist Section */}
        <section id="waitlist" className="max-w-3xl mx-auto text-center py-24 rounded-[2rem] bg-gradient-to-br from-white/5 to-transparent border border-white/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 blur-3xl -z-10" />
          
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Be the first to know</h2>
          <p className="text-gray-400 mb-10 px-6">Leave your email below to get exclusive early access and special launch discounts.</p>
          
          <form onSubmit={handleSubmit} className="relative max-w-md mx-auto px-6">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.div 
                  key="form"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex flex-col sm:flex-row gap-3"
                >
                  <input
                    type="email"
                    placeholder="Enter your email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1 bg-white/5 border border-white/10 px-6 py-4 rounded-full focus:outline-none focus:border-purple-500 transition-colors placeholder:text-gray-500"
                  />
                  <button
                    disabled={isSubmitting}
                    className="bg-purple-600 hover:bg-purple-700 text-white font-bold px-8 py-4 rounded-full transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-purple-500/30"
                  >
                    {isSubmitting ? 'Sending...' : 'Notify Me'}
                  </button>
                </motion.div>
              ) : (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center gap-4 text-purple-400"
                >
                  <div className="w-16 h-16 rounded-full bg-purple-500/10 flex items-center justify-center">
                    <Sparkles className="w-8 h-8" />
                  </div>
                  <span className="text-lg font-semibold text-white">You're on the list!</span>
                  <p className="text-sm text-gray-400">We'll reach out as soon as we're ready.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </section>

        {/* Footer */}
        <footer className="mt-40 border-t border-white/5 pt-12 text-center text-gray-500 text-sm">
          <div className="flex justify-center items-center gap-6 mb-8">
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
            <a href="#" className="hover:text-white transition-colors">YouTube</a>
          </div>
          <p className="mb-2">© 2026 SocialCreator AI. All rights reserved.</p>
          <p>Built for content creators who want to win.</p>
        </footer>
      </main>
    </div>
  );
}

export default App;
