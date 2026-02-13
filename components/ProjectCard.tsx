
'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Calendar, Tag } from 'lucide-react';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <div className="group bg-white rounded-xl overflow-hidden border border-slate-100 hover:shadow-xl transition-all duration-300 flex flex-col h-full">
      <div className="relative h-56 overflow-hidden">
        <Image 
          src={project.image} 
          alt={project.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-slate-900/80 backdrop-blur-md text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
            {project.category}
          </span>
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center gap-4 text-xs text-slate-500 mb-3">
          <span className="flex items-center gap-1"><Calendar size={14} /> {project.date}</span>
          <span className="flex items-center gap-1"><Tag size={14} /> {project.tags[0]}</span>
        </div>
        
        <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-teal-600 transition-colors">
          {project.title}
        </h3>
        
        <p className="text-slate-600 text-sm line-clamp-2 mb-6 flex-grow">
          {project.summary}
        </p>

        <div className="flex gap-4 mb-6">
          {project.metrics.map((m, idx) => (
            <div key={idx} className="flex flex-col">
              <span className="text-teal-600 font-bold text-lg leading-none">{m.value}</span>
              <span className="text-[10px] text-slate-400 uppercase font-medium">{m.label}</span>
            </div>
          ))}
        </div>

        <Link 
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-2 text-sm font-bold text-slate-900 border-t border-slate-50 pt-4 group/link hover:text-teal-600 transition-colors"
        >
          View Full Case Study
          <ArrowRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
};

export default ProjectCard;
