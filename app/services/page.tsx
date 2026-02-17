'use client';

import Link from 'next/link';
import { BarChart3, Database, Truck, Code, ShieldCheck, Cloud, ArrowRight } from 'lucide-react';

export default function Services() {
  const services = [
    {
      id: 'crm',
      title: 'AI-Driven CRM',
      description: 'Our custom CRM solutions leverage machine learning to predict customer behavior, automate follow-ups, and provide actionable insights for your sales team. We build systems that learn from your data to improve customer retention.',
      features: ['Lead Scoring', 'Automated Workflows', 'Sentiment Analysis', 'Omnichannel Integration'],
      icon: <BarChart3 className="text-white" size={28} />,
      color: 'bg-blue-600'
    },
    {
      id: 'erp',
      title: 'Enterprise ERP',
      description: 'Centralize your business data with a robust ERP system. We integrate finance, HR, inventory, and procurement into a single source of truth, enabling real-time decision making across your entire organization.',
      features: ['Real-time Reporting', 'Inventory Management', 'Financial Forecasting', 'Supply Chain Visibility'],
      icon: <Database className="text-white" size={28} />,
      color: 'bg-indigo-600'
    },
    {
      id: 'logistics',
      title: 'Smart Logistics',
      description: 'Optimize your fleet and delivery networks with smart logistics software. Reduce costs and improve delivery times with AI-powered routing, load balancing, and predictive maintenance scheduling.',
      features: ['Route Optimization', 'Fleet Tracking', 'Warehouse Management', 'Last-Mile Delivery'],
      icon: <Truck className="text-white" size={28} />,
      color: 'bg-teal-600'
    },
    {
      id: 'custom-dev',
      title: 'Custom Development',
      description: 'Need something unique? We build bespoke applications tailored to your specific operational needs, from internal tools to customer-facing portals. We handle the full lifecycle from design to deployment.',
      features: ['Web & Mobile Apps', 'API Development', 'Legacy Modernization', 'Microservices'],
      icon: <Code className="text-white" size={28} />,
      color: 'bg-purple-600'
    },
    {
      id: 'security',
      title: 'Cybersecurity',
      description: 'Protect your digital assets with enterprise-grade security protocols. We ensure your systems meet industry standards like SOC2, HIPAA, and GDPR, safeguarding your data against evolving threats.',
      features: ['Vulnerability Assessment', 'Data Encryption', 'Access Control', 'Compliance Audits'],
      icon: <ShieldCheck className="text-white" size={28} />,
      color: 'bg-red-600'
    },
    {
      id: 'cloud',
      title: 'Cloud Infrastructure',
      description: 'Scale effortlessly with cloud-native architectures. We help you migrate, manage, and optimize your infrastructure on AWS, Azure, or Google Cloud for maximum performance and cost-efficiency.',
      features: ['Cloud Migration', 'DevOps Automation', 'Serverless Architecture', 'Cost Optimization'],
      icon: <Cloud className="text-white" size={28} />,
      color: 'bg-sky-600'
    }
  ];

  return (
    <div className="bg-white pb-24">
      {/* Header */}
      <section className="bg-[var(--secondary)] text-white py-20 px-4 mb-16">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Services</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Comprehensive technology solutions designed to propel your business forward.
          </p>
        </div>
      </section>

      {/* Services List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div key={service.id} className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all border border-gray-100 flex flex-col group">
              <div className={`w-14 h-14 ${service.color} rounded-xl flex items-center justify-center mb-6 shadow-md group-hover:scale-110 transition-transform`}>
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
              <p className="text-gray-600 mb-6 flex-grow leading-relaxed">
                {service.description}
              </p>

              <div className="border-t border-gray-100 pt-6 mt-auto">
                <h4 className="text-sm font-semibold text-gray-900 mb-3 uppercase tracking-wider">Key Features</h4>
                <ul className="space-y-2 mb-8">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-600">
                      <span className="w-1.5 h-1.5 bg-[var(--accent)] rounded-full mr-2"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className="inline-flex items-center text-[var(--primary)] font-bold hover:text-[var(--accent)] transition-colors group-hover:translate-x-1 duration-300"
                >
                  Discuss Project <ArrowRight size={16} className="ml-2" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <section className="mt-24 bg-gray-50 py-20 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-[var(--secondary)] mb-6">Not sure what you need?</h2>
          <p className="text-lg text-gray-600 mb-8">
            Our consultants can analyze your business processes and recommend the perfect technology stack.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-[var(--primary)] text-white px-8 py-4 rounded-full font-bold text-lg hover:opacity-90 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
          >
            Book a Free Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}
