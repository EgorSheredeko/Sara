'use client'

import { motion } from 'framer-motion'
import AnimatedSection from "@/components/AnimatedSection"

export default function SaraPage() {
  return (
    <main className="relative w-full min-h-screen flex flex-col items-center">
      
      {/* ФОНОВАЯ СЕТКА */}
      <div className="fixed inset-0 opacity-[0.1] pointer-events-none -z-10" 
           style={{ 
             backgroundImage: `linear-gradient(#E8B4B4 1px, transparent 1px), linear-gradient(90deg, #E8B4B4 1px, transparent 1px)`, 
             backgroundSize: '80px 80px' 
           }} />

      <div className="relative z-10 max-w-3xl w-full px-6 pt-24 pb-32">
        
        {/* ВЕРХНЯЯ ПЛАШКА */}
        <AnimatedSection>
          <div className="flex flex-col items-center text-center mb-20">
            <div className="border border-gray-900 px-4 py-1 mb-6 bg-white shadow-[3px_3px_0px_0px_#F472B6]">
              <span className="text-[10px] uppercase tracking-[0.5em] font-black">Open_Letter_To_Sara</span>
            </div>
            <h1 className="text-[12vw] md:text-7xl font-serif tracking-tighter leading-none text-gray-900">
              Dear <span className="text-pink-400 italic">Sara</span>
            </h1>
          </div>
        </AnimatedSection>

        {/* ПЕРВЫЙ БЛОК: ПРОСЬБА */}
        <AnimatedSection>
          <div className="space-y-12">
            <p className="text-2xl md:text-4xl font-serif italic text-gray-800 leading-tight text-center">
              "Сара, мы конечно хорошо с тобой не знакомы, но прошу — позаботься об этом кудрявом балбесе."
            </p>

            {/* ЦИТАТА С ЛИНИЕЙ */}
            <div className="relative py-10 px-8 border-l-2 border-pink-400 bg-white/40 backdrop-blur-sm shadow-sm">
               <p className="text-lg md:text-2xl font-light text-stone-600 leading-relaxed italic">
                 Я его очень люблю, но понимаю, что если продолжу состоять с ним в отношениях, то испорчу с ним общение полностью...
               </p>
            </div>
          </div>
        </AnimatedSection>

        {/* ВТОРОЙ БЛОК: ОБЪЯСНЕНИЕ */}
        <AnimatedSection>
          <div className="mt-16 text-center">
            <p className="text-lg md:text-2xl font-light text-gray-700 leading-relaxed">
              Поэтому сейчас я выбираю <span className="font-bold border-b border-gray-900">расстаться на хорошей ноте</span>, чтобы сохранить то важное, что между нами было.
            </p>
          </div>
        </AnimatedSection>

        {/* ТРЕТИЙ БЛОК: ФИНАЛЬНАЯ ПРОСЬБА */}
        <AnimatedSection>
          <div className="mt-20 p-10 bg-gray-900 text-white shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-20 text-6xl">🌸</div>
            <h2 className="text-2xl md:text-4xl font-serif leading-tight relative z-10">
              Будь с ним везде и всегда, чтоб с ним все было хорошо.
            </h2>
            <p className="mt-6 text-[10px] uppercase tracking-[0.6em] text-pink-300 font-bold">
              Final request • 2026
            </p>
          </div>
        </AnimatedSection>

        {/* СИМВОЛИЧЕСКИЙ ФУТЕР */}
        <AnimatedSection>
          <div className="mt-32 flex flex-col items-center opacity-40">
            <motion.div 
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="text-3xl mb-4"
            >
              🕊️
            </motion.div>
            <div className="h-[40px] w-[1px] bg-gray-400 mb-4" />
            <span className="text-[9px] font-mono tracking-widest text-gray-500 uppercase">
              End of transmission
            </span>
          </div>
        </AnimatedSection>

      </div>

      {/* ФОНОВЫЙ ТЕКСТ ПО КРАЯМ (ТОЛЬКО ДЛЯ ПК) */}
      <div className="fixed bottom-10 left-10 text-[10vw] font-serif text-pink-50 opacity-40 select-none -z-20 pointer-events-none vertical-text hidden lg:block" style={{ writingMode: 'vertical-rl' }}>
        PROTECT
      </div>
      <div className="fixed top-10 right-10 text-[10vw] font-serif text-pink-50 opacity-40 select-none -z-20 pointer-events-none hidden lg:block">
        LOVE
      </div>
    </main>
  )
}