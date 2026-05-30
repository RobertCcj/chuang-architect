import React, { useState, type FormEvent } from 'react';
import { ARCHITECT_PROFILE } from '../../constants/data';
import type { ContactData } from '../../types';
import { VerticalTitle } from '../common/VerticalTitle';
import { Mail, Phone, MapPin, Send, CheckCircle2, RotateCcw } from 'lucide-react';

export const Contact: React.FC = () => {
  // Input fields initial state conforming to types interface
  const initialFormState: ContactData = {
    name: '',
    email: '',
    phone: '',
    projectType: 'residential',
    budget: '500-1000',
    message: '',
  };

  const [formData, setFormData] = useState<ContactData>(initialFormState);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate clean API flight transaction delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData(initialFormState);
    }, 1200);
  };

  return (
    <section className="relative py-24 px-6 md:px-12 bg-jp-cream overflow-hidden">
      
      {/* Structural fine shoji grids */}
      <div className="absolute inset-0 grid-lines opacity-100 pointer-events-none" />
      
      {/* Aesthetic Vertical Navigation Sub title */}
      <VerticalTitle title="事務所の連絡" subTitle="contact us" align="left" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 sm:pl-8 lg:pl-16">
          
          {/* Left Column: Direct office contacts */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="text-[10px] text-jp-gold tracking-[0.3em] uppercase block mb-3 font-sans">
                TALK WITH THE ARCHITECT
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl tracking-widest text-jp-dark font-medium">
                開啟空間對話
              </h2>
              <div className="w-12 h-1px bg-jp-gold mt-4 mb-6" />
              <p className="font-sans font-light text-[13.5px] leading-relaxed text-jp-stone mb-10">
                無論是尋求一處溫潤和諧的木造家屋、或是打造令人留連的現代商務茶亭，我們都珍視每一次靈感與對話的激盪。歡迎留下需求，我們將在一個工作日內安排主持設計師為您回覆。
              </p>

              {/* Detail block */}
              <div className="flex flex-col gap-6 font-light text-[13.5px] text-jp-stone mb-10">
                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 bg-white border border-jp-border flex items-center justify-center text-jp-gold shrink-0">
                    <MapPin size={15} strokeWidth={1.5} />
                  </div>
                  <div>
                    <span className="text-[9px] text-jp-sand uppercase tracking-wider block font-sans mb-0.5 select-none">Address</span>
                    <span className="text-jp-dark font-medium font-serif">{ARCHITECT_PROFILE.address}</span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 bg-white border border-jp-border flex items-center justify-center text-jp-gold shrink-0">
                    <Phone size={15} strokeWidth={1.5} />
                  </div>
                  <div>
                    <span className="text-[9px] text-jp-sand uppercase tracking-wider block font-sans mb-0.5 select-none">Direct Phone</span>
                    <span className="text-jp-dark font-medium font-serif">{ARCHITECT_PROFILE.phone}</span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 bg-white border border-jp-border flex items-center justify-center text-jp-gold shrink-0">
                    <Mail size={15} strokeWidth={1.5} />
                  </div>
                  <div>
                    <span className="text-[9px] text-jp-sand uppercase tracking-wider block font-sans mb-0.5 select-none">E-mail</span>
                    <span className="text-jp-dark font-medium font-serif hover:text-jp-gold transition-colors duration-300">{ARCHITECT_PROFILE.email}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Minimalist interactive stylized map element */}
            <div className="hidden lg:block w-full h-[180px] border border-jp-border grayscale-[80%] brightness-[102%] relative overflow-hidden bg-white/60 p-4">
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 bg-jp-cream">
                <span className="font-serif text-[13px] text-jp-gold font-medium mb-1 tracking-widest">
                  台北市大安區青田街 
                </span>
                <span className="text-[10px] text-jp-sand font-serif font-light mb-4">
                  鄰近新生南路、大安森林公園
                </span>
                <a 
                  href={`https://maps.google.com/?q=${encodeURIComponent(ARCHITECT_PROFILE.address)}`} 
                  target="_blank" 
                  rel="noreferrer"
                  className="px-4 py-2 border border-jp-border hover:border-jp-gold text-jp-stone hover:text-jp-dark text-[11px] tracking-widest uppercase transition-all duration-300 no-underline bg-white"
                >
                  在 Google 地圖上開啟
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Clean validation submission form */}
          <div className="lg:col-span-7 bg-white border border-jp-border p-8 md:p-12 shadow-sm relative">
            
            {isSubmitted ? (
              /* Success prompt */
              <div className="h-full flex flex-col justify-center items-center text-center py-12 animate-fade-in">
                <div className="w-16 h-16 rounded-full border border-jp-border bg-jp-cream flex items-center justify-center text-jp-gold mb-6">
                  <CheckCircle2 size={32} strokeWidth={1.2} />
                </div>
                
                <h3 className="font-serif text-lg font-medium text-jp-dark tracking-widest mb-3">
                  預約表單提交成功
                </h3>
                
                <span className="text-[11px] text-jp-sand font-serif font-light block mb-4">
                  送信が完了いたしました
                </span>
                
                <p className="font-sans font-light text-[13px] text-jp-stone leading-relaxed max-w-sm mb-8">
                  感謝您的來信，我們已將諮詢存檔。事務所秘書將在下一個工作日內與您電話聯繫，安排與主持設計師的面談時間。
                </p>

                <button
                  type="button"
                  onClick={() => setIsSubmitted(false)}
                  className="px-5 py-2.5 border border-jp-border hover:border-jp-gold text-jp-stone hover:text-jp-dark text-[11px] tracking-widest transition-all duration-300 flex items-center gap-2 bg-transparent cursor-pointer"
                >
                  <RotateCcw size={11} />
                  重新填寫表單
                </button>
              </div>
            ) : (
              /* Core Form markup */
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <h3 className="font-serif text-base font-semibold tracking-widest text-jp-dark mb-2 uppercase border-b border-jp-border pb-4">
                  諮詢表單 <span className="text-[10px] text-jp-sans text-jp-sand font-light">/ ENQUIRY</span>
                </h3>

                {/* Grid Inputs row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="flex flex-col">
                    <label htmlFor="name" className="text-[10px] text-jp-sand uppercase tracking-wider mb-2 font-semibold">
                      委託姓名 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      placeholder="例：陳先生"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full bg-jp-cream border border-jp-border p-3 text-[13px] text-jp-dark placeholder-jp-sand/50 rounded-none focus:outline-none focus:border-jp-gold transition-colors duration-300"
                    />
                  </div>

                  {/* Phone */}
                  <div className="flex flex-col">
                    <label htmlFor="phone" className="text-[10px] text-jp-sand uppercase tracking-wider mb-2 font-semibold">
                      聯絡電話 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      placeholder="例：0912-345678"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full bg-jp-cream border border-jp-border p-3 text-[13px] text-jp-dark placeholder-jp-sand/50 rounded-none focus:outline-none focus:border-jp-gold transition-colors duration-300"
                    />
                  </div>
                </div>

                {/* Email input */}
                <div className="flex flex-col">
                  <label htmlFor="email" className="text-[10px] text-jp-sand uppercase tracking-wider mb-2 font-semibold">
                    電子信箱 <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    placeholder="example@gmail.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-jp-cream border border-jp-border p-3 text-[13px] text-jp-dark placeholder-jp-sand/50 rounded-none focus:outline-none focus:border-jp-gold transition-colors duration-300"
                  />
                </div>

                {/* Select space type & budget */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Space type enum */}
                  <div className="flex flex-col">
                    <label htmlFor="projectType" className="text-[10px] text-jp-sand uppercase tracking-wider mb-2 font-semibold">
                      空間範疇 <span className="text-jp-sand/70">/ CLASS</span>
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleChange}
                      className="w-full bg-jp-cream border border-jp-border p-3 text-[13px] text-jp-dark rounded-none focus:outline-none focus:border-jp-gold transition-colors duration-300 appearance-none text-left cursor-pointer"
                    >
                      <option value="residential">私人住宅 (Residential)</option>
                      <option value="commercial">商業空間 (Retail & Hotel)</option>
                      <option value="renovation">古民家再生 (Renovation)</option>
                      <option value="landscape">庭園景觀 (Eco Landscape)</option>
                    </select>
                  </div>

                  {/* Budget */}
                  <div className="flex flex-col">
                    <label htmlFor="budget" className="text-[10px] text-jp-sand uppercase tracking-wider mb-2 font-semibold">
                      預算範疇 <span className="text-jp-sand/70">/ BUDGET</span>
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full bg-jp-cream border border-jp-border p-3 text-[13px] text-jp-dark rounded-none focus:outline-none focus:border-jp-gold transition-colors duration-300 appearance-none text-left cursor-pointer"
                    >
                      <option value="under-200">200 萬元以下</option>
                      <option value="200-500">200 萬 - 500 萬元</option>
                      <option value="500-1000">500 萬 - 1000 萬元</option>
                      <option value="above-1000">1000 萬元以上</option>
                    </select>
                  </div>
                </div>

                {/* Enquiry comment textbox */}
                <div className="flex flex-col">
                  <label htmlFor="message" className="text-[10px] text-jp-sand uppercase tracking-wider mb-2 font-semibold">
                    委託概要或構想描述 <span className="text-jp-sand/70">/ MESSAGE</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="請簡短描述您的基地地點、坪數需求及生活構想..."
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full bg-jp-cream border border-jp-border p-3 text-[13px] text-jp-dark placeholder-jp-sand/50 rounded-none focus:outline-none focus:border-jp-gold transition-colors duration-300 resize-none font-sans leading-relaxed"
                  />
                </div>

                {/* Submitting button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-4 px-6 py-3.5 border border-jp-stone bg-jp-dark hover:bg-jp-stone text-[#faf8f5] text-[13px] font-medium tracking-widest transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer group"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-[#faf8f5]/30 border-t-[#faf8f5] rounded-full animate-spin" />
                      正在傳送諮詢資料...
                    </>
                  ) : (
                    <>
                      傳送委託諮詢 <span className="text-[10px] text-jp-wood/70">/ SEND</span>
                      <Send size={11} className="transform group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform duration-300" strokeWidth={2} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
