import React from 'react';
import { ARCHITECT_PROFILE } from '../../constants/data';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';

interface FooterProps {
  onSectionChange: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSectionChange }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-jp-dark text-jp-wood border-t border-jp-stone/20 pt-16 pb-12 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 pb-12 border-b border-jp-stone/30">
          
          {/* Brand Col */}
          <div className="md:col-span-4 flex flex-col items-start gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 border border-jp-gold flex items-center justify-center relative bg-jp-dark">
                <span className="font-serif text-[15px] text-jp-gold font-semibold">莊</span>
              </div>
              <div>
                <h3 className="font-serif text-base font-semibold tracking-widest text-[#faf8f5]">
                  {ARCHITECT_PROFILE.name}
                </h3>
                <span className="text-[8px] font-light tracking-[0.25em] text-jp-sand uppercase block">
                  {ARCHITECT_PROFILE.enName}
                </span>
              </div>
            </div>
            <p className="text-[12px] font-serif font-light leading-relaxed text-jp-wood/70 max-w-xs mt-3">
              「余白、光影、純粹的呼吸。」 
              <br />
              致力於打造能與風影共生、融於環境的當代日系簡約建築。
            </p>
          </div>

          {/* Quick Links Col */}
          <div className="md:col-span-3">
            <h4 className="font-serif text-[13px] font-medium tracking-widest text-jp-gold mb-5 uppercase">
              快速連結 <span className="text-[9px] font-light font-sans text-jp-sand">/ LINKS</span>
            </h4>
            <ul className="flex flex-col gap-3 font-light text-[13px]">
              <li>
                <button
                  onClick={() => { onSectionChange('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="text-jp-wood/70 hover:text-jp-gold transition-colors duration-300 bg-transparent border-none p-0 cursor-pointer"
                >
                  首頁 ∙ Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => { onSectionChange('philosophy'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="text-jp-wood/70 hover:text-jp-gold transition-colors duration-300 bg-transparent border-none p-0 cursor-pointer"
                >
                  設計理念 ∙ Philosophy
                </button>
              </li>
              <li>
                <button
                  onClick={() => { onSectionChange('works'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="text-jp-wood/70 hover:text-jp-gold transition-colors duration-300 bg-transparent border-none p-0 cursor-pointer"
                >
                  建築作品 ∙ Works
                </button>
              </li>
              <li>
                <button
                  onClick={() => { onSectionChange('services'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="text-jp-wood/70 hover:text-jp-gold transition-colors duration-300 bg-transparent border-none p-0 cursor-pointer"
                >
                  服務流程 ∙ Process
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Col */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <h4 className="font-serif text-[13px] font-medium tracking-widest text-jp-gold mb-1 uppercase">
              事務所資訊 <span className="text-[9px] font-light font-sans text-jp-sand">/ OFFICE</span>
            </h4>
            
            <div className="flex flex-col gap-2.5 font-light text-[12.5px] text-jp-wood/80 mt-1">
              <div className="flex items-center gap-2.5">
                <MapPin size={14} className="text-jp-gold shrink-0" strokeWidth={1.5} />
                <span>{ARCHITECT_PROFILE.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone size={14} className="text-jp-gold shrink-0" strokeWidth={1.5} />
                <span>{ARCHITECT_PROFILE.phone}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail size={14} className="text-jp-gold shrink-0" strokeWidth={1.5} />
                <span className="hover:text-jp-gold transition-colors duration-300">{ARCHITECT_PROFILE.email}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock size={14} className="text-jp-gold shrink-0" strokeWidth={1.5} />
                <span>{ARCHITECT_PROFILE.workingHours}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Fine Line & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-[11px] font-light text-jp-stone tracking-wide text-center sm:text-left">
            © {currentYear} {ARCHITECT_PROFILE.enName}. All Rights Reserved.
          </div>
          <div className="text-[10px] font-light text-jp-stone tracking-wider font-serif">
            靜謐 ∙ 極簡 ∙ 永續 | 設計起自內心的寧靜
          </div>
        </div>
      </div>
    </footer>
  );
};
