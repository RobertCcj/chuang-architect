import React, { useEffect } from 'react';
import type { Project } from '../../types';
import { X, Calendar, MapPin, Minimize, Layers } from 'lucide-react';

interface WorkDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

export const WorkDetailModal: React.FC<WorkDetailModalProps> = ({ project, onClose }) => {
  // Prevent background scroll when modal is open - Clean UX
  useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [project]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 overflow-y-auto">
      {/* Dark backdrop overlay */}
      <div 
        onClick={onClose} 
        className="fixed inset-0 bg-jp-dark/65 backdrop-blur-sm transition-opacity duration-300" 
      />

      {/* Modal Container */}
      <div className="bg-jp-cream border border-jp-border max-w-5xl w-full max-h-[90vh] md:max-h-[85vh] overflow-y-auto shadow-2xl relative z-10 animate-fade-in flex flex-col">
        
        {/* Header - Close Button */}
        <div className="sticky top-0 bg-[#faf8f5]/90 backdrop-blur-sm z-30 border-b border-jp-border/50 px-6 py-4 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-[10px] text-jp-gold font-sans tracking-[0.25em] uppercase font-light">Project Details</span>
            <h3 className="font-serif text-base text-jp-dark tracking-widest mt-0.5">{project.title}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-jp-stone hover:text-jp-dark hover:bg-jp-border/40 border border-jp-border rounded transition-all duration-300 outline-none"
            aria-label="Close modal"
          >
            <X size={18} strokeWidth={1.5} />
          </button>
        </div>

        {/* Modal body */}
        <div className="p-6 md:p-10 flex-grow">
          
          {/* Main big display photo */}
          <div className="w-full aspect-[16/9] bg-jp-border/20 overflow-hidden border border-jp-border mb-8">
            <img 
              src={project.imageUrl} 
              alt={project.title} 
              className="w-full h-full object-cover grayscale-[10%]"
            />
          </div>

          {/* Grid: 2 columns on large screen */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-10">
            
            {/* Left Column: Concept description */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-jp-gold" />
                <h4 className="font-serif text-sm font-medium text-jp-dark tracking-widest">
                  設計概念 <span className="text-[10px] text-jp-sand font-serif leading-none font-light italic">/ コンセプト</span>
                </h4>
              </div>
              <p className="font-sans font-light text-[13.5px] leading-relaxed text-jp-stone mb-6 whitespace-pre-line">
                {project.details.concept}
              </p>
              
              <div className="flex items-center gap-2 mb-4 mt-8">
                <span className="w-1.5 h-1.5 rounded-full bg-jp-gold" />
                <h4 className="font-serif text-sm font-medium text-jp-dark tracking-widest">
                  空間特色描述 <span className="text-[10px] text-jp-sand font-serif leading-none font-light italic">/ 特徴</span>
                </h4>
              </div>
              <p className="font-sans font-light text-[13.5px] leading-relaxed text-jp-stone block">
                {project.description} 項目在規劃中著重於結構力學極簡化與傳統日系美學的交相重合、去除隔牆後的動線透視感，使陽光不偏不倚地照落在匠人毛刷批土壁面上。
              </p>
            </div>

            {/* Right Column: Key Specifications */}
            <div className="lg:col-span-5 bg-white/50 border border-jp-border/80 p-6 md:p-8 flex flex-col gap-6 justify-between self-start">
              <h4 className="font-serif text-sm font-medium text-jp-dark tracking-widest border-b border-jp-border pb-3 uppercase">
                專案規格 <span className="text-[10px] text-jp-sans text-jp-sand font-light">/ DETAILS</span>
              </h4>

              {/* Specs items */}
              <div className="flex flex-col gap-4 font-light text-[13px]">
                <div className="flex items-start gap-3">
                  <MapPin size={15} className="text-jp-gold mt-0.5 shrink-0" strokeWidth={1.5} />
                  <div>
                    <span className="text-[10px] text-jp-sand uppercase tracking-wider block leading-none mb-1 font-sans">Location</span>
                    <span className="text-jp-dark font-medium font-serif">{project.details.location}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Calendar size={15} className="text-jp-gold mt-0.5 shrink-0" strokeWidth={1.5} />
                  <div>
                    <span className="text-[10px] text-jp-sand uppercase tracking-wider block leading-none mb-1 font-sans">Completed Year</span>
                    <span className="text-jp-dark font-medium font-serif">{project.details.year} 年</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Minimize size={15} className="text-jp-gold mt-0.5 shrink-0" strokeWidth={1.5} />
                  <div>
                    <span className="text-[10px] text-jp-sand uppercase tracking-wider block leading-none mb-1 font-sans">Floorage / Area</span>
                    <span className="text-jp-dark font-medium font-serif">{project.details.area}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Layers size={15} className="text-jp-gold mt-0.5 shrink-0" strokeWidth={1.5} />
                  <div>
                    <span className="text-[10px] text-jp-sand uppercase tracking-wider block leading-none mb-1 font-sans">Method / Structure</span>
                    <span className="text-jp-dark font-medium font-serif">{project.details.structure}</span>
                  </div>
                </div>
              </div>

              {/* Signature badge */}
              <div className="border-t border-jp-border/50 pt-5 mt-6 flex justify-between items-center text-[11px] text-jp-sand">
                <span>莊・建築設計事務所</span>
                <span className="border border-jp-gold px-2 py-0.5 text-[9px] text-jp-gold tracking-widest font-serif font-semibold select-none">
                  檢驗合格
                </span>
              </div>
            </div>
          </div>

          {/* Sub photos Gallery - dynamic mapping */}
          {project.images && project.images.length > 0 && (
            <div className="mt-12">
              <h4 className="font-serif text-sm font-medium text-jp-dark tracking-widest mb-6 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-jp-gold" />
                細節紀實 <span className="text-[10px] text-jp-sand font-serif font-light italic">/ ディテール</span>
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {project.images.map((imgUrl, idx) => (
                  <div key={idx} className="aspect-[4/3] overflow-hidden border border-jp-border">
                    <img 
                      src={imgUrl} 
                      alt={`${project.title} detail ${idx + 1}`} 
                      className="w-full h-full object-cover grayscale-[15%] hover:scale-102 transition-transform duration-500"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
