import React, { useState } from 'react';
import { SERVICE_STEPS } from '../../constants/data';
import { VerticalTitle } from '../common/VerticalTitle';
import { Check, ClipboardList, PenTool, ClipboardCheck, Compass, HelpCircle } from 'lucide-react';

export const Services: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(1);

  // Map icons to process steps cleanly
  const icons = [
    <HelpCircle size={22} className="text-jp-gold" strokeWidth={1.5} />,
    <Compass size={22} className="text-jp-gold" strokeWidth={1.5} />,
    <PenTool size={22} className="text-jp-gold" strokeWidth={1.5} />,
    <ClipboardCheck size={22} className="text-jp-gold" strokeWidth={1.5} />,
    <ClipboardList size={22} className="text-jp-gold" strokeWidth={1.5} />,
  ];

  return (
    <section className="relative py-24 px-6 md:px-12 bg-jp-bg overflow-hidden border-b border-jp-border/40">
      
      {/* Structural shoji grids */}
      <div className="absolute inset-0 grid-lines opacity-100 pointer-events-none" />
      
      {/* Aesthetic Vertical Navigation Sub title */}
      <VerticalTitle title="設計の流程" subTitle="our process" align="right" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <div className="max-w-xl mb-16 md:mb-20 sm:pl-8 lg:pl-16">
          <span className="text-[10px] text-jp-gold tracking-[0.3em] uppercase block mb-3 font-sans">
            WORKFLOW & DESIGN
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl tracking-widest text-jp-dark font-medium">
            安心細緻的營造流程
          </h2>
          <div className="w-12 h-1px bg-jp-gold mt-4 mb-5" />
          <p className="font-sans font-light text-[13.5px] leading-relaxed text-jp-stone">
            從起初的第一句對話，到最終交付鑰匙，我們將每一步都視為藝術創作與嚴謹工藝的結合。透過極透明的工段劃分及主持設計師監造，落實純粹、細膩、安全的世界。
          </p>
        </div>

        {/* Dynamic process layout with interactive selector tabs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch sm:pl-8 lg:pl-16">
          
          {/* Left selectors: Step List */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            {SERVICE_STEPS.map((step) => (
              <button
                key={step.id}
                onClick={() => setActiveStep(step.id)}
                className={`w-full text-left p-6 border transition-all duration-300 relative bg-white/40 cursor-pointer outline-none ${
                  activeStep === step.id
                    ? 'border-jp-gold shadow-sm bg-white'
                    : 'border-jp-border hover:border-jp-gold/40 hover:bg-white/80'
                }`}
              >
                <div className="flex items-center gap-4">
                  {/* Step index */}
                  <span className={`font-serif text-lg font-medium transition-colors duration-300 ${
                    activeStep === step.id ? 'text-jp-gold' : 'text-jp-border'
                  }`}>
                    {step.stepNumber}
                  </span>
                  
                  {/* Divider line */}
                  <span className="w-4 h-1px bg-jp-border" />
                  
                  {/* Title and Japanese tag */}
                  <div className="flex flex-col">
                    <span className={`text-[14px] font-serif font-semibold tracking-wide transition-colors ${
                      activeStep === step.id ? 'text-jp-dark' : 'text-jp-stone'
                    }`}>
                      {step.title}
                    </span>
                    <span className="text-[10px] text-jp-sand font-light leading-none mt-1 font-serif select-none">
                      {step.jpTitle}
                    </span>
                  </div>
                </div>

                {/* Left active colored line */}
                <div className={`absolute left-[-1px] top-0 bottom-0 w-[3px] bg-jp-gold transition-opacity duration-300 ${
                  activeStep === step.id ? 'opacity-100' : 'opacity-0'
                }`} />
              </button>
            ))}
          </div>

          {/* Right details: Main focused details displaying expanded step specs */}
          <div className="lg:col-span-8 bg-white border border-jp-border p-8 md:p-12 flex flex-col justify-between shadow-sm relative overflow-hidden animate-fade-in">
            {SERVICE_STEPS.map((step, index) => {
              if (step.id !== activeStep) return null;
              
              return (
                <div key={step.id} className="h-full flex flex-col justify-between">
                  <div>
                    {/* Top title bar */}
                    <div className="flex items-center justify-between border-b border-jp-border pb-6 mb-8">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-jp-cream rounded-full border border-jp-border flex items-center justify-center">
                          {icons[index]}
                        </div>
                        <div>
                          <span className="text-[10px] text-jp-gold tracking-widest font-sans font-semibold uppercase">
                            STAGE {step.stepNumber}
                          </span>
                          <h3 className="font-serif text-lg font-medium text-jp-dark tracking-widest mt-0.5">
                            {step.title}
                          </h3>
                        </div>
                      </div>
                      <span className="font-serif text-4xl text-jp-cream select-none leading-none">
                        {step.stepNumber}
                      </span>
                    </div>

                    {/* Step core description */}
                    <p className="font-sans font-light text-[14px] leading-relaxed text-jp-stone mb-8 whitespace-pre-line">
                      {step.description}
                    </p>

                    {/* Bullet checkpoints */}
                    <div>
                      <h4 className="font-serif text-xs font-medium text-jp-dark tracking-wider mb-4 uppercase">
                        階段核心工作項目 <span className="text-[9px] text-jp-sand font-sans font-normal">/ CHECKPOINTS</span>
                      </h4>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {step.points.map((point, pIdx) => (
                          <li key={pIdx} className="flex items-start gap-2.5 text-[12.5px] font-light text-jp-stone">
                            <span className="w-4 h-4 rounded-full bg-jp-cream border border-jp-border/70 flex items-center justify-center text-jp-gold mt-0.5 shrink-0 select-none">
                              <Check size={8} strokeWidth={3} />
                            </span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Flow footer helper statement */}
                  <div className="mt-12 pt-6 border-t border-jp-border/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] text-jp-sand">
                    <span>雙方簽署相應階段書面合約後始推進至下一段落，保障預算透明。</span>
                    <span className="border border-jp-border px-3 py-1 font-serif text-[10px] font-light bg-jp-[#faf8f5]/40 select-none">
                      工程造價透明化 ∙ 日本建築規約
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
