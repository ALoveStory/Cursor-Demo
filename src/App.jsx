import { useState } from 'react'
import SnakeGame from './SnakeGame'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      {/* Navigation */}
      <nav className="container mx-auto px-6 py-6">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            BrandName
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-gray-700 hover:text-purple-600 transition">Features</a>
            <a href="#game" className="text-gray-700 hover:text-purple-600 transition">Game</a>
            <a href="#about" className="text-gray-700 hover:text-purple-600 transition">About</a>
            <a href="#contact" className="text-gray-700 hover:text-purple-600 transition">Contact</a>
            <button className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition shadow-md hover:shadow-lg">
              Get Started
            </button>
          </div>
          <button className="md:hidden text-gray-700">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6">
            Build Something
            <span className="block bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Extraordinary
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-10 max-w-2xl mx-auto">
            The ultimate platform to bring your ideas to life. Fast, powerful, and beautifully designed.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition shadow-lg hover:shadow-xl text-lg font-semibold">
              Start Free Trial
            </button>
            <button className="px-8 py-4 bg-white text-purple-600 rounded-lg hover:bg-gray-50 transition shadow-lg hover:shadow-xl text-lg font-semibold border-2 border-purple-600">
              Watch Demo
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Why Choose Us?
          </h2>
          <p className="text-xl text-gray-600">Everything you need to succeed</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <FeatureCard
            icon="🚀"
            title="Lightning Fast"
            description="Optimized for speed and performance. Launch in seconds, not minutes."
          />
          <FeatureCard
            icon="🔒"
            title="Secure by Default"
            description="Enterprise-grade security built in. Your data is always protected."
          />
          <FeatureCard
            icon="🎨"
            title="Beautiful Design"
            description="Stunning interfaces that users love. No design skills required."
          />
          <FeatureCard
            icon="📱"
            title="Mobile Ready"
            description="Perfect on every device. Responsive design out of the box."
          />
          <FeatureCard
            icon="⚡"
            title="Easy to Use"
            description="Intuitive interface that anyone can master in minutes."
          />
          <FeatureCard
            icon="🌐"
            title="Global Scale"
            description="Deploy worldwide with a single click. Reach users everywhere."
          />
        </div>
      </section>

      {/* Snake Game Section */}
      <section id="game" className="container mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Take a Break!
          </h2>
          <p className="text-xl text-gray-600">Play a quick game of Snake while you're here</p>
        </div>
        
        <div className="flex justify-center">
          <SnakeGame />
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-6 py-20">
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-3xl p-12 md:p-16 text-center shadow-2xl">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
            Join thousands of users who are already building amazing things.
          </p>
          <button className="px-8 py-4 bg-white text-purple-600 rounded-lg hover:bg-gray-100 transition shadow-xl hover:shadow-2xl text-lg font-semibold">
            Start Your Free Trial
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="container mx-auto px-6 py-12 border-t border-gray-200">
        <div className="text-center text-gray-600">
          <p className="mb-4">© 2025 BrandName. All rights reserved.</p>
          <div className="flex justify-center space-x-6">
            <a href="#" className="hover:text-purple-600 transition">Privacy</a>
            <a href="#" className="hover:text-purple-600 transition">Terms</a>
            <a href="#" className="hover:text-purple-600 transition">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

function FeatureCard({ icon, title, description }) {
  return (
    <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  )
}

export default App
