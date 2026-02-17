import { CheckCircle } from 'lucide-react';
import Image from 'next/image';

export default function About() {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-[var(--secondary)] text-white py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About TorBat</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Bridging the gap between complex technology and business growth.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold text-[var(--secondary)] mb-6">Our Mission</h2>
            <div className="prose prose-lg text-gray-600">
              <p className="mb-6 leading-relaxed">
                At TorBat Custom Tech Solutions, our mission is to empower small and medium-sized enterprises with the same level of technological sophistication as Fortune 500 companies.
              </p>
              <p className="mb-6 leading-relaxed">
                We believe that intelligent software—whether it&apos;s an AI-driven CRM or a complex logistics network—should be accessible, scalable, and intuitive. We don&apos;t just write code; we solve business problems.
              </p>
            </div>

            <div className="space-y-4 mt-8">
              <div className="flex items-center gap-3">
                <CheckCircle className="text-[var(--accent)] flex-shrink-0" size={24} />
                <span className="font-medium text-gray-800 text-lg">Client-Centric Approach</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="text-[var(--accent)] flex-shrink-0" size={24} />
                <span className="font-medium text-gray-800 text-lg">Innovation with Purpose</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="text-[var(--accent)] flex-shrink-0" size={24} />
                <span className="font-medium text-gray-800 text-lg">Long-Term Partnership</span>
              </div>
            </div>
          </div>
          <div className="w-full h-96 bg-gray-100 rounded-2xl flex items-center justify-center text-gray-400 shadow-inner">
             <div className="text-center p-8">
               <p className="font-medium text-lg">Team Collaboration</p>
               <p className="text-sm mt-2">(Placeholder for Office/Team Photo)</p>
             </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-gray-50 py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[var(--secondary)] mb-4">Core Values</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">The principles that guide every line of code we write.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 text-[var(--primary)] font-bold text-2xl">1</div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Integrity</h3>
              <p className="text-gray-600 leading-relaxed">We operate with transparency and honesty. No hidden costs, no technical jargon designed to confuse.</p>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 text-[var(--primary)] font-bold text-2xl">2</div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Excellence</h3>
              <p className="text-gray-600 leading-relaxed">We hold ourselves to the highest standards of code quality, security, and performance.</p>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 text-[var(--primary)] font-bold text-2xl">3</div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Adaptability</h3>
              <p className="text-gray-600 leading-relaxed">Technology changes fast. We build systems that are flexible and ready for the future.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
