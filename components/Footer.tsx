import Link from 'next/link';
import Image from 'next/image';

const Footer = () => {
  return (
    <footer className="bg-[var(--secondary)] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="relative w-8 h-8">
                 <Image
                    src="/logo.png"
                    alt="TorBat"
                    fill
                    className="object-contain brightness-0 invert"
                 />
              </div>
              <span className="font-bold text-xl tracking-tight">TorBat</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Empowering businesses with AI-driven CRM, ERP, and Logistics solutions. Scalable technology for the modern enterprise.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Company</h3>
            <ul className="space-y-2">
              <li><Link href="/about" className="text-gray-400 hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/services" className="text-gray-400 hover:text-white transition-colors">Services</Link></li>
              <li><Link href="/contact" className="text-gray-400 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Solutions</h3>
            <ul className="space-y-2">
              <li><Link href="/services" className="text-gray-400 hover:text-white transition-colors">AI CRM</Link></li>
              <li><Link href="/services" className="text-gray-400 hover:text-white transition-colors">Enterprise ERP</Link></li>
              <li><Link href="/services" className="text-gray-400 hover:text-white transition-colors">Logistics Management</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact</h3>
            <ul className="space-y-2 text-gray-400">
              <li>123 Tech Boulevard</li>
              <li>Suite 500</li>
              <li>San Francisco, CA 94107</li>
              <li className="pt-2"><a href="mailto:contact@torbat.com" className="hover:text-white">contact@torbat.com</a></li>
              <li><a href="tel:+15551234567" className="hover:text-white">+1 (555) 123-4567</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm">© {new Date().getFullYear()} TorBat Custom Tech Solutions. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/privacy" className="text-gray-500 hover:text-white text-sm">Privacy Policy</Link>
            <Link href="/terms" className="text-gray-500 hover:text-white text-sm">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
