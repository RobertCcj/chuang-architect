import React from 'react';
import { ARCHITECT_PROFILE } from '../../constants/data';
import { VerticalTitle } from '../common/VerticalTitle';
import { ArrowRight } from 'lucide-react';

interface MainHeroProps {
  onSectionChange: (sectionId: string) => void;
}

export const MainHero: React.FC<MainHeroProps> = ({ onSectionChange }) => {
  return (
    <section className="relative min-h-[calc(100vh-80px)] flex flex-col justify-between pt-10 pb-16 px-6 md:px-12 bg-jp-cream overflow-hidden">
      
      {/* Structural layout overlay - vertical lines resembling Japanese shoji screen borders */}
      <div className="absolute inset-0 grid-lines opacity-100" />
      
      {/* Vertical Title Indicator */}
      <VerticalTitle title="間・餘白の共鳴" subTitle="space and lines" align="left" />

      {/* Main Grid Content */}
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 relative z-10 flex-grow flex items-center">
        
        {/* Text Area */}
        <div className="lg:col-span-5 flex flex-col justify-center items-start lg:pl-16 z-20">
          <span className="text-[11px] font-sans font-normal tracking-[0.3em] text-jp-gold uppercase mb-3 block">
            {ARCHITECT_PROFILE.jpName}
          </span>
          
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] leading-[1.3] text-jp-dark tracking-[0.12em] font-medium mb-5">
            構築光影的 <br />
            <span className="text-jp-gold font-serif">精神居所</span>
          </h2>
          
          <p className="font-sans font-light text-[14.5px] leading-[1.8] text-jp-stone max-w-sm mb-8">
            {ARCHITECT_PROFILE.concept}
          </p>

          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => onSectionChange('works')}
              className="px-6 py-3 border border-jp-stone text-jp-dark hover:text-white hover:bg-jp-stone text-[13px] font-medium tracking-widest transition-all duration-300 flex items-center gap-2 group cursor-pointer"
            >
              瀏覽精選作品
              <ArrowRight size={13} className="transform group-hover:translate-x-1.5 transition-transform duration-300" strokeWidth={2} />
            </button>
            <button
              onClick={() => onSectionChange('contact')}
              className="px-6 py-3 border border-transparent bg-jp-gold/15 hover:bg-jp-gold/25 text-jp-dark text-[13px] font-medium tracking-widest transition-all duration-300 cursor-pointer"
            >
              預約初步諮詢
            </button>
          </div>
        </div>

        {/* Image Area - Asymmetric high-end layout */}
        <div className="lg:col-span-7 relative flex items-center justify-center">
          
          {/* Main Hero Frame with soft border shadows */}
          <div className="relative w-full aspect-[4/3] md:aspect-[16/10] lg:aspect-[1.3] bg-jp-border/30 overflow-hidden border border-jp-border max-w-3xl">
            <img 
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80" 
              alt="Chuang Architect Main Interior" 
              className="w-full h-full object-cover grayscale-[30%] contrast-[95%] hover:scale-105 transition-transform duration-1000 ease-out"
            />
            {/* Visual subtle vignette overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-jp-dark/15 to-transparent pointer-events-none" />
            
            {/* Overlay Stamp Badge */}
            <div className="absolute bottom-5 right-5 bg-white/90 backdrop-blur-sm border border-jp-border py-4 px-6 text-right shadow-sm hidden md:block">
              <span className="text-[10px] text-jp-sand uppercase tracking-widest block font-light">Featured Project</span>
              <span className="font-serif text-sm text-jp-dark tracking-wide font-medium mt-1 block">暖光與木格柵底邸 (2024)</span>
            </div>
          </div>
          
          {/* Floating Japanese poetry text vertically on the right - exquisite aesthetic */}
          <div className="absolute right-[-10px] top-[15%] hidden xl:block vertical-text bg-transparent select-none z-15 pointer-events-none">
            <span className="font-serif text-jp-sand/40 text-[12px] tracking-[0.4em] font-light leading-relaxed">
              自然の光を招き入れ 空間に静寂を宿す
            </span>
            <span className="font-serif text-jp-gold/60 text-[11px] tracking-[0.4em] font-light leading-relaxed mt-4">
              以光與影，喚醒空間靈魂
            </span>
          </div>
        </div>
      </div>

      {/* Hero bottom information bar */}
      <div className="max-w-7xl mx-auto w-full border-t border-jp-border pt-10 grid grid-cols-2 md:grid-cols-4 gap-6 relative z-10">
        <div className="flex flex-col">
          <span className="text-[10px] text-jp-sand tracking-widest uppercase mb-1 font-light">Established</span>
          <span className="font-serif text-[17px] text-jp-dark font-medium">{ARCHITECT_PROFILE.foundingYear} 年創立 </span>
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] text-jp-sand tracking-widest uppercase mb-1 font-light">Philosophy</span>
          <span className="font-serif text-[17px] text-jp-dark font-medium">余白 ∙ 融於環境</span>
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] text-jp-sand tracking-widest uppercase mb-1 font-light">Design Team</span>
          <span className="font-serif text-[17px] text-jp-dark font-medium">12 位專業匠人 </span>
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] text-jp-sand tracking-widest uppercase mb-1 font-light">Awards</span>
          <span className="font-serif text-[17px] text-jp-dark font-medium">多次榮獲 TID 及 DFA 大獎</span>
        </div>
      </div>
    </section>
  );
};
