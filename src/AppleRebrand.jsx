import React, { useState, useEffect } from "react";
import {
  Menu,
  X,
  Search,
  ShoppingBag,
  Play,
  ChevronRight,
  Star,
  Zap,
  Globe,
  Shield,
} from "lucide-react";

const AppleRebrand = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [currentProduct, setCurrentProduct] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const products = [
    {
      name: "iPhone 16 AI",
      tagline: "Intelligence. Amplified.",
      image: "📱",
      color: "from-purple-600 to-pink-600",
    },
    {
      name: "MacBook Neural",
      tagline: "Think Different. Think AI.",
      image: "💻",
      color: "from-blue-600 to-cyan-600",
    },
    {
      name: "Vision AI Pro",
      tagline: "Reality. Reimagined.",
      image: "🥽",
      color: "from-emerald-600 to-teal-600",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentProduct((prev) => (prev + 1) % products.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Navigation */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrollY > 50
            ? "bg-black/80 backdrop-blur-xl border-b border-white/10"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-8">
              <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                ◉ AI
              </div>
              <div className="hidden md:flex space-x-6">
                <a href="#" className="hover:text-purple-400 transition-colors">
                  Products
                </a>
                <a href="#" className="hover:text-purple-400 transition-colors">
                  AI Studio
                </a>
                <a href="#" className="hover:text-purple-400 transition-colors">
                  Neural Store
                </a>
                <a href="#" className="hover:text-purple-400 transition-colors">
                  Support
                </a>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Search className="w-5 h-5 hover:text-purple-400 cursor-pointer transition-colors" />
              <ShoppingBag className="w-5 h-5 hover:text-purple-400 cursor-pointer transition-colors" />
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden"
              >
                {isMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-pink-900/20"></div>
          <div className="absolute inset-0">
            {[...Array(50)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 3}s`,
                  animationDuration: `${2 + Math.random() * 3}s`,
                }}
              ></div>
            ))}
          </div>
        </div>

        <div className="relative z-10 text-center max-w-6xl mx-auto px-4">
          <div className="mb-8">
            <div className="text-8xl mb-4 animate-bounce">
              {products[currentProduct].image}
            </div>
            <h1
              className={`text-7xl md:text-9xl font-bold mb-6 bg-gradient-to-r ${products[currentProduct].color} bg-clip-text text-transparent transform transition-all duration-1000`}
            >
              {products[currentProduct].name}
            </h1>
            <p className="text-2xl md:text-3xl text-gray-300 mb-8 transform transition-all duration-1000">
              {products[currentProduct].tagline}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/25">
              Experience AI
            </button>
            <button className="border border-white/30 hover:border-white/60 px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 flex items-center gap-2">
              <Play className="w-5 h-5" />
              Watch Demo
            </button>
          </div>

          {/* Product Indicators */}
          <div className="flex justify-center mt-12 space-x-3">
            {products.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentProduct(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentProduct
                    ? "bg-purple-500 w-8"
                    : "bg-white/30 hover:bg-white/50"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronRight className="w-6 h-6 rotate-90 text-white/60" />
        </div>
      </section>

      {/* AI Features Section */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Powered by Neural Intelligence
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Experience the future of technology with our revolutionary
              AI-powered ecosystem
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Zap className="w-8 h-8" />,
                title: "Quantum Processing",
                description:
                  "AI-powered chips that learn and adapt to your usage patterns in real-time",
              },
              {
                icon: <Globe className="w-8 h-8" />,
                title: "Neural Connectivity",
                description:
                  "Seamless integration across all devices with predictive synchronization",
              },
              {
                icon: <Shield className="w-8 h-8" />,
                title: "Privacy AI",
                description:
                  "Advanced AI that protects your data while enhancing your experience",
              },
            ].map((feature, index) => (
              <div key={index} className="group">
                <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 p-8 rounded-2xl border border-white/10 hover:border-purple-500/50 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/10">
                  <div className="text-purple-400 mb-4 group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-purple-300 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400 group-hover:text-gray-300 transition-colors">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Showcase */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
                iPhone 16 AI
              </h2>
              <p className="text-xl text-gray-300 mb-8">
                The first smartphone that truly understands you. With our
                revolutionary Neural Engine, your iPhone learns, adapts, and
                anticipates your needs before you even know them.
              </p>
              <div className="space-y-4 mb-8">
                {[
                  "AI-powered camera that captures perfect shots automatically",
                  "Neural assistant that predicts your daily needs",
                  "Adaptive battery that optimizes for your usage patterns",
                ].map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <Star className="w-5 h-5 text-emerald-400" />
                    <span className="text-gray-300">{feature}</span>
                  </div>
                ))}
              </div>
              <button className="bg-gradient-to-r from-emerald-600 to-blue-600 hover:from-emerald-700 hover:to-blue-700 px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105">
                Pre-order Now
              </button>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-blue-500/20 rounded-3xl blur-2xl transform rotate-6"></div>
              <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-3xl border border-white/10">
                <div className="text-8xl text-center mb-4">📱</div>
                <div className="text-center">
                  <div className="text-2xl font-bold mb-2">iPhone 16 AI</div>
                  <div className="text-emerald-400 text-lg">
                    Starting at $999
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Studio Section */}
      <section className="py-20 bg-gradient-to-b from-black to-purple-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
              AI Creative Studio
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Design, create, and innovate with our suite of AI-powered creative
              tools
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                name: "AI Designer",
                icon: "🎨",
                desc: "Generate stunning visuals",
              },
              {
                name: "Neural Video",
                icon: "🎬",
                desc: "AI-powered video editing",
              },
              {
                name: "Smart Music",
                icon: "🎵",
                desc: "Compose with AI assistance",
              },
              { name: "Code Genius", icon: "👨‍💻", desc: "AI coding companion" },
            ].map((tool, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="bg-gradient-to-br from-purple-800/30 to-pink-800/30 p-6 rounded-2xl border border-white/10 hover:border-purple-500/50 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/20">
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {tool.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-purple-300 transition-colors">
                    {tool.name}
                  </h3>
                  <p className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors">
                    {tool.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Stats */}
      <section className="py-20 bg-gradient-to-b from-purple-900/20 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              {
                number: "2B+",
                label: "AI Interactions Daily",
                color: "text-purple-400",
              },
              {
                number: "99.9%",
                label: "Accuracy Rate",
                color: "text-emerald-400",
              },
              {
                number: "50+",
                label: "Languages Supported",
                color: "text-blue-400",
              },
              {
                number: "24/7",
                label: "Neural Processing",
                color: "text-pink-400",
              },
            ].map((stat, index) => (
              <div
                key={index}
                className="group hover:scale-110 transition-transform duration-300"
              >
                <div
                  className={`text-4xl md:text-5xl font-bold mb-2 ${stat.color} group-hover:animate-pulse`}
                >
                  {stat.number}
                </div>
                <div className="text-gray-400 group-hover:text-white transition-colors">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-gradient-to-r from-purple-900/30 to-pink-900/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            Stay Connected to the Future
          </h2>
          <p className="text-xl text-gray-400 mb-8">
            Get exclusive access to AI innovations and early product releases
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-full bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-colors"
            />
            <button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105">
              Join AI
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 bg-black border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-5 gap-8">
            <div className="md:col-span-2">
              <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
                ◉ AI
              </div>
              <p className="text-gray-400 mb-6 max-w-md">
                Redefining technology through artificial intelligence. Building
                the future, one neural network at a time.
              </p>
              <div className="flex space-x-4">
                {["🐦", "📘", "📷", "🎥"].map((social, index) => (
                  <div
                    key={index}
                    className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-purple-600 transition-colors cursor-pointer"
                  >
                    {social}
                  </div>
                ))}
              </div>
            </div>

            {[
              {
                title: "Products",
                links: [
                  "iPhone AI",
                  "MacBook Neural",
                  "Vision AI Pro",
                  "Neural Studio",
                ],
              },
              {
                title: "AI Services",
                links: [
                  "Neural Assistant",
                  "AI Studio",
                  "Smart Analytics",
                  "Custom AI",
                ],
              },
              {
                title: "Support",
                links: [
                  "AI Help",
                  "Neural Store",
                  "Community",
                  "Developer Portal",
                ],
              },
            ].map((column, index) => (
              <div key={index}>
                <h3 className="text-white font-semibold mb-4">
                  {column.title}
                </h3>
                <ul className="space-y-3">
                  {column.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <a
                        href="#"
                        className="text-gray-400 hover:text-purple-400 transition-colors"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-white/10 mt-12 pt-8 text-center text-gray-400">
            <p>
              &copy; 2025 Apple AI. Reimagined for the Neural Age. Privacy
              Policy | Terms of Service
            </p>
          </div>
        </div>
      </footer>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl md:hidden">
          <div className="flex flex-col items-center justify-center h-full space-y-8">
            <button
              onClick={() => setIsMenuOpen(false)}
              className="absolute top-6 right-6"
            >
              <X className="w-8 h-8" />
            </button>
            {["Products", "AI Studio", "Neural Store", "Support"].map(
              (item, index) => (
                <a
                  key={index}
                  href="#"
                  className="text-3xl font-light hover:text-purple-400 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </a>
              )
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AppleRebrand;
