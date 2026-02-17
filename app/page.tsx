import Link from 'next/link';
import { ArrowRight, BarChart3, Database, Truck } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[var(--primary)] to-slate-900 text-white py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
            Intelligent Tech Solutions <br className="hidden md:block" />
            for <span className="text-[var(--accent)]">Modern Enterprises</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-10">
            TorBat delivers custom AI-driven CRM, ERP, and Logistics systems designed to scale with your revenue. Experience the future of business management.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/contact"
              className="bg-[var(--accent)] text-white px-8 py-4 rounded-full font-bold text-lg hover:opacity-90 transition-all shadow-lg hover:shadow-xl"
            >
              Request a Demo
            </Link>
            <Link
              href="/services"
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-all"
            >
              Explore Solutions
            </Link>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[var(--secondary)] mb-4">Our Core Expertise</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              We specialize in building robust, scalable systems that streamline operations and drive growth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1: CRM */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-gray-100">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <BarChart3 className="text-[var(--primary)]" size={24} />
              </div>
              <h3 className="text-xl font-bold text-[var(--secondary)] mb-3">AI-Driven CRM</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Predictive analytics and automated customer engagement to boost retention and sales.
              </p>
              <Link href="/services" className="text-[var(--primary)] font-semibold flex items-center gap-2 hover:gap-3 transition-all">
                Learn more <ArrowRight size={16} />
              </Link>
            </div>

            {/* Card 2: ERP */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-gray-100">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-6">
                <Database className="text-indigo-600" size={24} />
              </div>
              <h3 className="text-xl font-bold text-[var(--secondary)] mb-3">Enterprise ERP</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Unified platforms integrating finance, HR, and supply chain for seamless data flow.
              </p>
              <Link href="/services" className="text-[var(--primary)] font-semibold flex items-center gap-2 hover:gap-3 transition-all">
                Learn more <ArrowRight size={16} />
              </Link>
            </div>

            {/* Card 3: Logistics */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-gray-100">
              <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-6">
                <Truck className="text-teal-600" size={24} />
              </div>
              <h3 className="text-xl font-bold text-[var(--secondary)] mb-3">Smart Logistics</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Real-time tracking, route optimization, and inventory management powered by AI.
              </p>
              <Link href="/services" className="text-[var(--primary)] font-semibold flex items-center gap-2 hover:gap-3 transition-all">
                Learn more <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-[var(--secondary)] mb-6">Why Partner with TorBat?</h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-green-600 font-bold">✓</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-gray-900">Scalable Architecture</h4>
                    <p className="text-gray-600">Built to handle millions of transactions without compromising performance.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-green-600 font-bold">✓</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-gray-900">Data Security First</h4>
                    <p className="text-gray-600">Enterprise-grade encryption and compliance standards built-in.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-green-600 font-bold">✓</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-gray-900">Custom Development</h4>
                    <p className="text-gray-600">Tailored solutions that fit your unique business workflows perfectly.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gray-100 rounded-2xl h-96 flex items-center justify-center text-gray-400">
               <div className="text-center p-8">
                  <p className="font-medium text-lg">Visual Representation of Tech Stack</p>
                  <p className="text-sm mt-2">(Interactive Dashboard / Server Room)</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[var(--primary)] py-20 px-4">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Optimize Your Operations?</h2>
          <p className="text-lg text-gray-300 mb-8">
            Join the forward-thinking companies transforming their business with TorBat.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-[var(--primary)] px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors"
          >
            Schedule a Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}
