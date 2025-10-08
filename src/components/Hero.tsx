import React from 'react';
import { Shield, Terminal, Code2, Zap } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-blue-600 p-4 rounded-2xl">
              <Shield className="h-12 w-12 text-white" />
            </div>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Firewall Rule Builder
          </h1>
          
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
            Generate UFW and iptables firewall commands with ease. Create professional firewall rules through 
            a simple, intuitive web interface. No command-line expertise required.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200">
              <Terminal className="h-10 w-10 text-blue-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-3">UFW Commands</h3>
              <p className="text-gray-600">
                Generate Ubuntu Firewall (UFW) commands with proper syntax and best practices.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200">
              <Code2 className="h-10 w-10 text-blue-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-3">iptables Rules</h3>
              <p className="text-gray-600">
                Create advanced iptables rules for comprehensive network traffic control.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200">
              <Zap className="h-10 w-10 text-blue-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Instant Copy</h3>
              <p className="text-gray-600">
                One-click copy-to-clipboard functionality for immediate deployment.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;