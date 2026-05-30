import React, { useState } from 'react';
import { PROJECTS } from '../../constants/data';
import type { Project, ProjectCategory } from '../../types';
import { VerticalTitle } from '../common/VerticalTitle';
import { WorkDetailModal } from './WorkDetailModal';
import { Plus } from 'lucide-react';

export const Works: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory | 'all'>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories: { id: ProjectCategory | 'all'; label: string; jpLabel: string }[] = [
    { id: 'all', label: '全部作品', jpLabel: 'すべて' },
    { id: 'residential', label: '私人住宅', jpLabel: '住宅' },
    { id: 'commercial', label: '商業空間', jpLabel: '店舗' },
    { id: 'renovation', label: '老屋再生', jpLabel: 'リノベーション' },
    { id: 'landscape', label: '生態庭園', jpLabel: '庭園' },
  ];

  const filteredProjects = selectedCategory === 'all'
    ? PROJECTS
    : PROJECTS.filter(project => project.category === selectedCategory);

  return (
    <section className="relative py-24 px-6 md:px-12 bg-jp-cream overflow-hidden border-b border-jp-border/40">
      
      {/* Shoji screen horizontal gridlines */}
      <div className="absolute inset-0 grid-lines opacity-100 pointer-events-none" />
      
      {/* Aesthetic Vertical Navigation Sub title */}
      <VerticalTitle title="作品の集成" subTitle="selected works" align="left" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 sm:pl-8 lg:pl-16">
          <div>
            <span className="text-[10px] text-jp-gold tracking-[0.3em] uppercase block mb-3 font-sans">
              PORTFOLIO ARCHIVE
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl tracking-widest text-jp-dark font-medium">
              精選竣工作品
            </h2>
            <div className="w-12 h-1px bg-jp-gold mt-4" />
          </div>

          {/* Desktop Filter Navigation */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] font-medium tracking-wider">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`py-1 bg-transparent border-none cursor-pointer relative group flex items-baseline gap-1 select-none transition-colors duration-300 outline-none ${
                  selectedCategory === cat.id ? 'text-jp-gold' : 'text-jp-stone hover:text-jp-dark'
                }`}
              >
                <span>{cat.label}</span>
                <span className="text-[9px] text-jp-sand/70 font-light font-serif">/{cat.jpLabel}</span>
                <span className={`absolute bottom-0 left-0 h-[1.2px] bg-jp-gold transition-all duration-300 ${
                  selectedCategory === cat.id ? 'w-full' : 'w-0 group-hover:w-full'
                }`} />
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 sm:pl-8 lg:pl-16">
          {filteredProjects.map((project) => (
            <div 
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="bg-white border border-jp-border/70 hover:border-jp-gold/50 cursor-pointer group shadow-sm hover:shadow-md transition-all duration-500 relative flex flex-col justify-between"
            >
              <div>
                {/* Thumbnail image */}
                <div className="w-full aspect-[4/3] bg-jp-cream overflow-hidden border-b border-jp-border/50 relative">
                  
                  {/* Subtle black overlay on hover */}
                  <div className="absolute inset-0 bg-jp-dark/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
                  
                  <img 
                    src={project.imageUrl}  
                    alt={project.title}
                    className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-[1.03] transition-all duration-700 ease-out"
                  />
                  
                  {/* Hover icon button */}
                  <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm border border-jp-border flex items-center justify-center text-jp-stone opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 z-15">
                    <Plus size={14} className="text-jp-gold" strokeWidth={2.5} />
                  </div>

                  {/* Absolute subtle watermark label */}
                  <span className="absolute bottom-3 left-4 text-[9px] tracking-widest text-[#faf8f5] bg-jp-dark/45 font-light py-0.5 px-2 z-15 backdrop-blur-[2px]">
                    {project.details.location}
                  </span>
                </div>

                {/* Info summary */}
                <div className="p-6">
                  <span className="text-[10px] text-jp-gold uppercase tracking-wider block font-sans mb-1 font-semibold">
                    {project.category}
                  </span>
                  
                  <h3 className="font-serif text-base font-semibold tracking-widest text-jp-dark mb-1 group-hover:text-jp-gold transition-colors duration-300">
                    {project.title}
                  </h3>
                  
                  {project.jpTitle && (
                    <span className="text-[11px] text-jp-sand font-serif block mb-3 leading-none">
                      {project.jpTitle}
                    </span>
                  )}

                  <p className="font-sans font-light text-[12.5px] leading-relaxed text-jp-stone line-clamp-2 mt-2">
                    {project.description}
                  </p>
                </div>
              </div>

              {/* Card Footer detail */}
              <div className="px-6 pb-6 pt-3 border-t border-jp-border/30 flex items-center justify-between text-[11px] text-jp-sand font-light">
                <span>{project.details.year} 年完工</span>
                <span className="hover-line text-jp-gold font-medium tracking-wide">
                  詳細資訊 // VIEW DETAIL
                </span>
              </div>
            </div>
          ))}

          {/* Empty state callback */}
          {filteredProjects.length === 0 && (
            <div className="col-span-full py-16 text-center border border-dashed border-jp-border/70 bg-white/30">
              <span className="text-jp-sand tracking-widest text-[13px] font-serif block">尚無此分類竣工合影</span>
              <span className="text-[10px] text-jp-sand/70 block mt-2 font-sans font-light">案件編輯中，敬請期待</span>
            </div>
          )}
        </div>
      </div>

      {/* Render Single Responsibility project details drawer modal */}
      <WorkDetailModal 
        project={selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />
    </section>
  );
};
