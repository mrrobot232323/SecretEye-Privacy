import React from 'react';
import { Shield, Lock, Smartphone, ArrowRight } from 'lucide-react'; // Optional: npm install lucide-react

export default function Introduction() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12 space-y-16 animate-in fade-in slide-in-from-bottom-4 duration-700">

      {/* Hero Section */}
      <header className="space-y-6">

        <h1 className="text-5xl font-display font-extrabold tracking-tight text-slate-900 sm:text-6xl">
          Secret Eye Home (SE Home)
        </h1>
        <p className="text-xl text-slate-600 leading-relaxed max-w-3xl font-light">
          Welcome to <span className="text-slate-900 font-medium">Secret Eye Home (SE Home)</span>.
          Our mission is to provide peace of mind through intelligent safety monitoring and
          state-of-the-art telematics technology.
        </p>
      </header>

      {/* Feature Highlights Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="group p-8 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300">
          <div className="w-12 h-12 bg-indigo-600 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <Shield className="text-white w-6 h-6" />
          </div>
          <h3 className="text-lg font-display font-bold text-slate-900">Safety First</h3>
          <p className="mt-2 text-slate-600 text-sm leading-relaxed">
            Real-time insights and essential safety features designed to keep you protected.
          </p>
        </div>

        <div className="group p-8 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300">
          <div className="w-12 h-12 bg-emerald-600 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <Lock className="text-white w-6 h-6" />
          </div>
          <h3 className="text-lg font-display font-bold text-slate-900">Privacy Driven</h3>
          <p className="mt-2 text-slate-600 text-sm leading-relaxed">
            Transparent data policies with user-controlled permissions at every step.
          </p>
        </div>

        <div className="group p-8 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300">
          <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <Smartphone className="text-white w-6 h-6" />
          </div>
          <h3 className="text-lg font-display font-bold text-slate-900">Modern Stack</h3>
          <p className="mt-2 text-slate-600 text-sm leading-relaxed">
            Built for reliability and performance across all modern mobile and web devices.
          </p>
        </div>
      </section>

      {/* Detailed Content Section */}
      <div className="prose prose-slate prose-lg max-w-none">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-6 text-slate-600">
            <p className="text-lg leading-relaxed">
              Developed by <a href="https://www.secreteye.co.in/" target="_blank" rel="noopener noreferrer" className="font-semibold text-slate-900 underline decoration-indigo-500/30 hover:text-indigo-600 transition-colors">SecretEye Telematics Pvt Ltd</a>,
              SE Home bridges the gap between digital security and physical safety.
            </p>
            <p>
              The app provides real-time insights and subscription-based services that
              prioritize user experience without compromising on security. Whether you're
              tracking assets or monitoring home safety, the interface is designed to be
              intuitive and dependable.
            </p>
          </div>

          <aside className="bg-white rounded-2xl p-8 text-slate-900 border border-black">
            <h3 className="text-xl font-display font-bold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-indigo-600 rounded-full animate-pulse"></span>
              Security Commitment
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed mb-6">
              "User data is handled responsibly, with transparent policies on collection and retention.
              Sensitive permissions are only accessed with explicit consent."
            </p>
            <ul className="space-y-3 text-sm border-t border-slate-200 pt-6">
              <li className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
                End-to-end encrypted sessions
              </li>
              <li className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
                Revocable location permissions
              </li>
              <li className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
                GDPR & Data Privacy compliant
              </li>
            </ul>
          </aside>
        </div>
      </div>

      {/* Navigation Footer */}
      <footer className="pt-12 border-t border-slate-200">
        <a
          href="/installation"
          className="group flex flex-col items-end space-y-2 no-underline"
        >
          <span className="text-sm text-slate-500">Next Step</span>
          <span className="flex items-center gap-2 text-xl font-bold text-indigo-600 group-hover:text-indigo-700 transition-colors">
            Installation Guide
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </span>
        </a>
      </footer>
    </div>
  );
}