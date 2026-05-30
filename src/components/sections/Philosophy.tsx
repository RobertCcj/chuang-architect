import React from 'react';
import { PHILOSOPHIES } from '../../constants/data';
import { VerticalTitle } from '../common/VerticalTitle';

export const Philosophy: React.FC = () => {
  return (
    <section className="relative py-24 px-6 md:px-12 bg-jp-bg overflow-hidden border-b border-jp-border/40">
      
      {/* Grid line overlay */}
      <div className="absolute inset-0 grid-lines opacity-100 pointer-events-none" />
      
      {/* Aesthetic Vertical Navigation Sub title */}
      <VerticalTitle title="設計の信条" subTitle="philosophies" align="right" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <div className="max-w-2xl mb-16 md:mb-20 sm:pl-8 lg:pl-16">
          <span className="text-[10px] text-jp-gold tracking-[0.3em] uppercase block mb-3 font-sans">
            OUR CORE VALUES
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl tracking-widest text-jp-dark mb-6 font-medium leading-relaxed">
            以人為本的情感容器，<br className="sm:hidden" />融於自然的歲月靜好
          </h2>
          <div className="w-12 h-1px bg-jp-gold mb-6" />
          <p className="font-sans font-light text-[14px] leading-relaxed text-jp-stone">
            生活不需過多繁雜的裝飾，建築亦然。我們相信，「簡約」絕非虛無，而是在深思熟慮後，將雜訊過濾，使空間還原至純粹。讓流動的空氣、斜灑的陽光，與天然材質的紋理，在此處編織出溫暖的生活詩篇。
          </p>
        </div>

        {/* Master Architect Quote with Side Photo Callout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20 sm:pl-8 lg:pl-16">
          
          {/* Accent vertical aesthetic text */}
          <div className="lg:col-span-4 border-l-2 border-jp-gold pl-6 py-2">
            <span className="font-serif italic text-lg text-jp-sand font-light block mb-2">
              "Less but Better"
            </span>
            <p className="font-serif text-jp-dark text-base font-medium leading-relaxed tracking-wider">
              「減去不必要的束縛，才能聽見風穿過玄關的呼吸聲、看見白粉牆上落葉的斜影。」
            </p>
            <span className="text-[11px] text-jp-sand block mt-3 font-sans tracking-wide">
              — 主持設計師 莊建東 (Chuan-Dong Chuang)
            </span>
          </div>

          {/* High-quality narrow frame landscape or portrait */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="aspect-[4/3] overflow-hidden border border-jp-border/70 relative">
                <img 
                  src="https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1000&q=80" 
                  alt="Minimal wood tatami details" 
                  className="w-full h-full object-cover grayscale-[20%] hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 bg-white/95 border border-jp-border py-1 px-3 text-[10px] text-jp-sand font-serif">
                  和寂工法 ∙ 榻榻米間
                </div>
              </div>
              <div className="aspect-[4/3] overflow-hidden border border-jp-border/70 relative">
                <img 
                  src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80" 
                  alt="Modernist courtyard" 
                  className="w-full h-full object-cover grayscale-[20%] hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 bg-white/95 border border-jp-border py-1 px-3 text-[10px] text-jp-sand font-serif">
                  庭院借景 ∙ 楓葉之庭
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Core Philosophies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 sm:pl-8 lg:pl-16">
          {PHILOSOPHIES.map((item) => (
            <div 
              key={item.id} 
              className="p-8 bg-[#faf8f5]/40 border border-jp-border/60 hover:bg-white hover:border-jp-gold/50 transition-all duration-300 relative group flex flex-col justify-between"
            >
              <div>
                {/* Index marker */}
                <div className="text-[24px] font-light text-jp-border group-hover:text-jp-gold transition-colors duration-300 font-sans tracking-widest mb-6">
                  {`0${item.id}`}
                </div>
                
                {/* Title */}
                <h3 className="font-serif text-lg font-medium text-jp-dark mb-1 tracking-widest flex items-baseline gap-2">
                  {item.title}
                </h3>
                <span className="text-[11px] text-jp-sand font-serif tracking-widest block mb-4">
                  {item.jpTitle}
                </span>
                
                {/* Accent designator */}
                <span className="text-[9px] text-jp-gold font-sans font-semibold tracking-wider block mb-4 uppercase">
                  {item.englishSub}
                </span>

                <p className="font-sans font-light text-[13px] leading-relaxed text-jp-stone">
                  {item.description}
                </p>
              </div>

              {/* Minimal hover corner detail */}
              <div className="absolute top-0 right-0 w-3 h-3 border-r border-t border-transparent group-hover:border-jp-gold transition-all duration-300" />
              <div className="absolute bottom-0 left-0 w-3 h-3 border-l border-b border-transparent group-hover:border-jp-gold transition-all duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
