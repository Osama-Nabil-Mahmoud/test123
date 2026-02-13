
import React from 'react';
import Link from 'next/link';
import { Mail, Linkedin, Twitter, Globe, HeartPulse } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-slate-800 pb-12 mb-8">
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center gap-2 mb-6">
            <HeartPulse className="text-teal-400" size={28} />
            <span className="font-bold text-2xl text-white tracking-tight">Dr.Portfolio</span>
          </div>
          <p className="text-sm leading-relaxed mb-6">
            Providing evidence-based clinical care and research in the Kingdom of Saudi Arabia. Committed to excellence and patient safety.
          </p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-teal-400 transition-colors"><Linkedin size={20} /></Link>
            <Link href="#" className="hover:text-teal-400 transition-colors"><Twitter size={20} /></Link>
            <Link href="#" className="hover:text-teal-400 transition-colors"><Mail size={20} /></Link>
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-6">Navigation</h4>
          <ul className="space-y-4 text-sm">
            <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
            <li><Link href="/projects" className="hover:text-white transition-colors">Case Studies</Link></li>
            <li><Link href="/#about" className="hover:text-white transition-colors">Professional Background</Link></li>
            <li><Link href="/#contact" className="hover:text-white transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-6">Credentials</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-teal-400"></div>
              KSA Licensed Practitioner
            </li>
            <li className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-teal-400"></div>
              SDLE Board Certified
            </li>
            <li className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-teal-400"></div>
              DataFlow Verified
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-6">Connect</h4>
          <p className="text-sm mb-4">Interested in collaboration or consulting?</p>
          <button className="bg-white/10 hover:bg-white/20 text-white w-full py-3 rounded-md transition-colors text-sm font-medium">
            Send a Message
          </button>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-xs text-slate-500">
        <p>&copy; {new Date().getFullYear()} Dr. Portfolio. All rights reserved. Professional portfolio purposes only.</p>
      </div>
    </footer>
  );
};

export default Footer;
