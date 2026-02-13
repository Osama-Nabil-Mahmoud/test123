
'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ShieldCheck, GraduationCap, FileCheck, ArrowRight, Stethoscope, CheckCircle, FileText, Award } from 'lucide-react';
import { stats, projects } from '../data/projects';
import ProjectCard from '../components/ProjectCard';

const StatIcon = ({ icon, className }: { icon: string, className?: string }) => {
  switch (icon) {
    case 'Stethoscope': return <Stethoscope className={className} />;
    case 'CheckCircle': return <CheckCircle className={className} />;
    case 'FileText': return <FileText className={className} />;
    case 'Award': return <Award className={className} />;
    default: return null;
  }
};

export default function Home() {
  const featuredProjects = projects.slice(0, 6);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-teal-50 -z-10 rounded-l-[100px] opacity-50 hidden lg:block"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 bg-teal-100 text-teal-800 px-4 py-1.5 rounded-full text-sm font-bold mb-6">
                <ShieldCheck size={18} /> Available for Consultations
              </div>
              <h1 className="text-5xl lg:text-6xl font-black text-slate-900 leading-[1.1] mb-6">
                Clinical Excellence & <span className="text-teal-500">Evidence-Based</span> Care.
              </h1>
              <p className="text-lg text-slate-600 mb-10 leading-relaxed max-w-xl">
                Dedicated healthcare professional licensed by the Saudi Commission for Health Specialties (SCFHS). Bridging clinical expertise with innovative medical solutions.
              </p>
              
              <div className="flex flex-wrap gap-4 mb-10">
                <Link href="/projects" className="bg-slate-900 text-white px-8 py-4 rounded-xl font-bold shadow-xl hover:shadow-2xl hover:translate-y-[-2px] transition-all flex items-center gap-2">
                  View Case Studies <ArrowRight size={20} />
                </Link>
                <Link href="#contact" className="bg-white border-2 border-slate-100 text-slate-900 px-8 py-4 rounded-xl font-bold hover:bg-slate-50 transition-all">
                  Get in Touch
                </Link>
              </div>

              {/* Trust Badges */}
              <div className="flex flex-wrap gap-6 items-center">
                <div className="flex items-center gap-2 text-slate-500 font-semibold text-sm">
                  <div className="bg-white p-2 rounded-lg shadow-sm border border-slate-100"><ShieldCheck className="text-teal-500" size={20} /></div>
                  KSA Licensed
                </div>
                <div className="flex items-center gap-2 text-slate-500 font-semibold text-sm">
                  <div className="bg-white p-2 rounded-lg shadow-sm border border-slate-100"><GraduationCap className="text-teal-500" size={20} /></div>
                  SDLE Passed
                </div>
                <div className="flex items-center gap-2 text-slate-500 font-semibold text-sm">
                  <div className="bg-white p-2 rounded-lg shadow-sm border border-slate-100"><FileCheck className="text-teal-500" size={20} /></div>
                  DataFlow Verified
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2 relative">
              <div className="relative w-full aspect-square max-w-[500px] mx-auto">
                <div className="absolute inset-0 bg-teal-200 rounded-3xl rotate-6 -z-10 translate-x-4"></div>
                <div className="absolute inset-0 bg-slate-900 rounded-3xl -z-10 -rotate-3 translate-y-4"></div>
                <Image 
                  src="/images/profile.jpg" 
                  alt="Dr. Profile" 
                  fill
                  className="object-cover rounded-3xl shadow-2xl bg-slate-100"
                  priority
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = "https://picsum.photos/seed/doctor/600/600";
                  }}
                />
                
                {/* Floating Experience Card */}
                <div className="absolute bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-2xl hidden md:block border border-slate-50">
                  <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">Experience</p>
                  <p className="text-2xl font-black text-slate-900">8+ Years</p>
                  <div className="flex gap-1 mt-2">
                    {[1,2,3,4,5].map(i => <div key={i} className="w-1.5 h-1.5 rounded-full bg-teal-400"></div>)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-16 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <div key={idx} className="flex flex-col items-center text-center p-4 hover:translate-y-[-4px] transition-transform">
                <div className="bg-slate-50 text-teal-600 p-4 rounded-2xl mb-4">
                  <StatIcon icon={stat.icon} className="w-8 h-8" />
                </div>
                <h3 className="text-3xl font-black text-slate-900 mb-1">{stat.value}</h3>
                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-24 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">Featured Case Studies</h2>
              <p className="text-slate-600 text-lg leading-relaxed">
                A selection of clinical projects and research initiatives demonstrating specialized skills and measurable patient outcomes.
              </p>
            </div>
            <Link href="/projects" className="group flex items-center gap-2 font-bold text-slate-900 hover:text-teal-600 transition-colors whitespace-nowrap">
              Explore All Projects <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section id="contact" className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-[40px] p-8 md:p-16 border border-white/5 relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-teal-500/10 rounded-full blur-[100px]"></div>
            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-blue-500/10 rounded-full blur-[100px]"></div>
            
            <div className="max-w-3xl mx-auto text-center relative z-10">
              <h2 className="text-4xl md:text-5xl font-black mb-8 leading-tight">Ready to collaborate on clinical research or healthcare innovation?</h2>
              <p className="text-slate-400 text-lg mb-12">
                Whether you're looking for clinical consultation or institutional research partnership, I'm open to discussing how we can advance patient care together.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-teal-500 text-white px-10 py-4 rounded-2xl font-bold hover:bg-teal-400 transition-all text-lg shadow-lg shadow-teal-500/20">
                  Email Me Directly
                </button>
                <Link href="#" className="bg-white/10 text-white border border-white/10 px-10 py-4 rounded-2xl font-bold hover:bg-white/20 transition-all text-lg">
                  View LinkedIn
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
