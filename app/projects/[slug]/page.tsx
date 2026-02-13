
'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound, useParams } from 'next/navigation';
import { projects } from '../../../data/projects';
import { ArrowLeft, Calendar, Tag, CheckCircle2, TrendingUp, ChevronRight } from 'lucide-react';

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find(p => p.slug === slug);

  if (!project) return notFound();

  return (
    <div className="pt-24">
      {/* Hero Header */}
      <section className="bg-slate-900 text-white pt-12 pb-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-teal-500 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/2"></div>
        </div>
        
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Link href="/projects" className="inline-flex items-center gap-2 text-teal-400 hover:text-teal-300 font-bold mb-8 transition-colors group">
            <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" /> Back to Case Studies
          </Link>
          
          <div className="flex flex-wrap gap-3 mb-6">
            <span className="bg-teal-500/20 text-teal-400 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest border border-teal-500/30">
              {project.category}
            </span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-black mb-8 leading-tight">{project.title}</h1>
          
          <div className="flex flex-wrap gap-8">
            <div className="flex flex-col">
              <span className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">Completion Date</span>
              <span className="text-lg font-bold flex items-center gap-2"><Calendar size={20} className="text-teal-500" /> {project.date}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">Impact Radius</span>
              <span className="text-lg font-bold flex items-center gap-2"><TrendingUp size={20} className="text-teal-500" /> Regional</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 pb-24">
        <div className="bg-white rounded-[40px] shadow-2xl overflow-hidden border border-slate-100 p-8 md:p-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            {/* Sidebar / Quick Info */}
            <div className="lg:col-span-4 order-2 lg:order-1">
              <div className="sticky top-32">
                <div className="bg-slate-50 rounded-3xl p-8 mb-8 border border-slate-100">
                  <h3 className="text-xl font-bold text-slate-900 mb-6">Key Metrics</h3>
                  <div className="space-y-6">
                    {project.metrics.map((m, i) => (
                      <div key={i} className="flex flex-col">
                        <span className="text-3xl font-black text-teal-600">{m.value}</span>
                        <span className="text-sm font-bold text-slate-500 uppercase">{m.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-slate-900 text-white rounded-3xl p-8">
                  <h3 className="text-xl font-bold mb-6">Technologies/Tools</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map(tag => (
                      <span key={tag} className="bg-white/10 text-white/80 px-4 py-1.5 rounded-lg text-sm font-medium border border-white/5">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Narrative Content */}
            <div className="lg:col-span-8 order-1 lg:order-2">
              <div className="relative aspect-video w-full rounded-3xl overflow-hidden mb-12 shadow-inner bg-slate-100">
                <Image 
                  src={project.image} 
                  alt={project.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="prose prose-slate max-w-none">
                <h2 className="text-3xl font-black text-slate-900 mb-6">Summary</h2>
                <p className="text-xl text-slate-600 leading-relaxed mb-12">
                  {project.summary}
                </p>

                <h2 className="text-3xl font-black text-slate-900 mb-6">Full Case Analysis</h2>
                <p className="text-slate-700 leading-relaxed whitespace-pre-line mb-12">
                  {project.content}
                </p>

                <h2 className="text-3xl font-black text-slate-900 mb-8">Outcomes & Key Results</h2>
                <div className="grid gap-4 mb-12">
                  {project.outcomes.map((outcome, idx) => (
                    <div key={idx} className="flex items-start gap-4 bg-teal-50/50 p-6 rounded-2xl border border-teal-100">
                      <div className="bg-teal-500 text-white p-1 rounded-full flex-shrink-0 mt-1">
                        <CheckCircle2 size={16} />
                      </div>
                      <p className="text-slate-800 font-semibold">{outcome}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Navigation */}
              <div className="border-t border-slate-100 pt-12 mt-12 flex justify-between">
                <button className="flex items-center gap-2 font-bold text-slate-400 cursor-not-allowed">
                  <ArrowLeft size={20} /> Previous
                </button>
                <Link href="/projects" className="flex items-center gap-2 font-bold text-slate-900 hover:text-teal-600 transition-colors">
                  Next Project <ChevronRight size={20} />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
