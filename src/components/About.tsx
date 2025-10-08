import React from 'react';
import { Shield, Lock, Zap, Users } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Use Our Firewall Builder?
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Simplify your network security management with professional-grade firewall rule generation
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="bg-blue-100 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <Shield className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Secure by Default</h3>
            <p className="text-gray-600">
              Generate firewall rules following security best practices and industry standards.
            </p>
          </div>

          <div className="text-center">
            <div className="bg-green-100 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <Lock className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Privacy First</h3>
            <p className="text-gray-600">
              All processing happens in your browser. No data is sent to external servers.
            </p>
          </div>

          <div className="text-center">
            <div className="bg-orange-100 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <Zap className="h-8 w-8 text-orange-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Lightning Fast</h3>
            <p className="text-gray-600">
              Generate commands instantly with real-time validation and error checking.
            </p>
          </div>

          <div className="text-center">
            <div className="bg-purple-100 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <Users className="h-8 w-8 text-purple-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">User Friendly</h3>
            <p className="text-gray-600">
              No command-line expertise required. Simple forms for complex configurations.
            </p>
          </div>
        </div>

        <div className="mt-16 bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Supported Firewall Types
              </h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="bg-orange-100 p-1 rounded">
                    <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">UFW (Uncomplicated Firewall)</h4>
                    <p className="text-gray-600">Ubuntu's user-friendly firewall interface with simplified syntax</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="bg-green-100 p-1 rounded">
                    <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">iptables</h4>
                    <p className="text-gray-600">Advanced Linux firewall with comprehensive rule management</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 rounded-xl p-6">
              <h4 className="font-semibold text-gray-900 mb-4">Common Use Cases</h4>
              <ul className="space-y-2 text-gray-600">
                <li>• SSH access control</li>
                <li>• Web server port management</li>
                <li>• Database connection security</li>
                <li>• Application-specific rules</li>
                <li>• Network troubleshooting</li>
                <li>• Security auditing</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;