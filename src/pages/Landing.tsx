import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, BarChart3, Brain, Shield, Users, Clock, LogIn } from 'lucide-react';

const Landing: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-900">
      {/* Header */}
      <header className="absolute top-0 left-0 right-0 z-10">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <Phone className="h-8 w-8 text-blue-500" />
              <span className="ml-2 text-xl font-bold text-white">CallCenterOS</span>
            </div>
            <Link
              to="/login"
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 transition-colors"
            >
              <LogIn className="w-4 h-4 mr-2" />
              Sign In
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Next-Gen Call Center
              <span className="text-blue-500"> Management</span>
            </h1>
            <p className="text-xl text-slate-300 mb-8 max-w-3xl mx-auto">
              Empower your call center with AI-driven insights, real-time monitoring,
              and advanced analytics for superior customer service.
            </p>
            <div className="flex justify-center gap-4">
              <Link
                to="/login"
                className="btn-primary px-8 py-3 text-base"
              >
                Get Started
              </Link>
              <a
                href="#features"
                className="btn-secondary px-8 py-3 text-base"
              >
                Learn More
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div id="features" className="py-24 bg-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">
              Powerful Features for Modern Call Centers
            </h2>
            <p className="text-slate-300">
              Everything you need to manage and optimize your call center operations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Phone className="w-8 h-8 text-blue-500" />,
                title: 'Call Management',
                description: 'Real-time monitoring, recording, and advanced call routing capabilities'
              },
              {
                icon: <Brain className="w-8 h-8 text-blue-500" />,
                title: 'AI-Powered Insights',
                description: 'Sentiment analysis, call volume prediction, and automated recommendations'
              },
              {
                icon: <BarChart3 className="w-8 h-8 text-blue-500" />,
                title: 'Advanced Analytics',
                description: 'Comprehensive reporting and performance metrics visualization'
              },
              {
                icon: <Users className="w-8 h-8 text-blue-500" />,
                title: 'Agent Management',
                description: 'Complete agent scheduling, performance tracking, and skills-based routing'
              },
              {
                icon: <Shield className="w-8 h-8 text-blue-500" />,
                title: 'Quality Assurance',
                description: 'Call quality monitoring, scoring, and continuous improvement tools'
              },
              {
                icon: <Clock className="w-8 h-8 text-blue-500" />,
                title: 'Real-Time Monitoring',
                description: 'Live dashboards, alerts, and supervisor intervention capabilities'
              }
            ].map((feature, index) => (
              <div
                key={index}
                className="p-6 bg-slate-800 rounded-lg border border-slate-700 hover:border-blue-500 transition-colors"
              >
                <div className="p-3 bg-blue-900/20 rounded-lg inline-block mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-slate-300">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-blue-600 rounded-2xl p-8 md:p-16 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to Transform Your Call Center?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Join the next generation of call center management with our AI-powered solution.
            </p>
            <Link
              to="/login"
              className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-blue-600 bg-white hover:bg-blue-50 transition-colors"
            >
              Get Started Now
            </Link>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-slate-800/50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center">
                <Phone className="h-8 w-8 text-blue-500" />
                <span className="ml-2 text-xl font-bold text-white">CallCenterOS</span>
              </div>
              <p className="mt-4 text-slate-400">
                Next-generation call center management system powered by AI
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><a href="#features" className="text-slate-400 hover:text-white">Features</a></li>
                <li><Link to="/login" className="text-slate-400 hover:text-white">Sign In</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Contact</h3>
              <p className="text-slate-400">
                Email: info@callcenteros.com<br />
                Phone: +1 (555) 123-4567
              </p>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-slate-700 text-center text-slate-400">
            <p>&copy; 2025 CallCenterOS. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;