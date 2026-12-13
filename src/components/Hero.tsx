import React, { useState } from 'react';
import { motion } from 'motion/react';
import Typewriter from 'typewriter-effect';
import { personalInfo } from '../data';
import { Mail, ArrowRight } from 'lucide-react';
import heroItExecutive from '../assets/images/hero_it_executive_user_1797153725249.jpg';
import heroErpSpecialist from '../assets/images/hero_erp_specialist_user_1797153726232.jpg';
import heroHardwareEngineer from '../assets/images/hero_hardware_engineer_user_1797153727575.jpg';
import heroGraphicDesigner from '../assets/images/hero_graphic_designer_user_1797153727043.jpg';

const DESIGNATIONS = [
  {
    title: 'Executive (IT & ERP)',
    image: heroItExecutive,
    alt: 'Enterprise IT infrastructure and server operations environment',
  },
  {
    title: 'ERP Solution Specialist',
    image: heroErpSpecialist,
    alt: 'Enterprise resource planning and supply chain analytics workspace',
  },
  {
    title: 'Computer Hardware Engineer',
    image: heroHardwareEngineer,
    alt: 'Computer hardware engineer working on motherboard and CPU hardware',
  },
  {
    title: 'Professional Graphic Designer',
    image: heroGraphicDesigner,
    alt: 'Graphic design studio workstation and vector branding display',
  },
];

const TYPEWRITER_OPTIONS = {
  loop: true,
  delay: 75,
  deleteSpeed: 40,
};

export default function Hero() {
  const [activeRoleIndex, setActiveRoleIndex] = useState(0);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-6 pt-20 pb-12 relative overflow-hidden bg-slate-950">
      {/* Dynamic role-matched background photography */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {DESIGNATIONS.map((role, index) => {
          const isActive = index === activeRoleIndex;
          return (
            <motion.img
              key={role.title}
              src={role.image}
              alt={role.alt}
              referrerPolicy="no-referrer"
              initial={false}
              animate={{
                opacity: isActive ? 0.88 : 0,
                scale: isActive ? 1 : 1.03,
              }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
          );
        })}
        {/* Light contrast scrims keeping photos vivid while protecting text legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-slate-950/30" />
      </div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12 relative z-10 w-full">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full md:w-3/5 drop-shadow-[0_2px_16px_rgba(2,6,23,0.9)]"
        >
          <span className="text-sky-400 font-mono text-sm tracking-widest uppercase mb-4 block">
            {personalInfo.role}
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold mb-4 text-white leading-tight">
            Sajjad Hosain Tutol
          </h1>
          
          <div className="text-xl md:text-3xl font-bold text-sky-400 mb-6">
            <Typewriter
<<<<<<< HEAD
              options={{
                strings: [
                  'Executive IT',
                  'ERP Solution Specialist',
                  'Hardware Engineer',
                  'Professional Graphic Designer'
                ],
                autoStart: true,
                loop: true,
                delay: 75,
=======
              options={TYPEWRITER_OPTIONS}
              onInit={(typewriter) => {
                DESIGNATIONS.forEach((role, idx) => {
                  typewriter
                    .callFunction(() => setActiveRoleIndex(idx))
                    .typeString(role.title)
                    .pauseFor(1800)
                    .deleteAll();
                });
                typewriter.start();
>>>>>>> cd87e32 (Update)
              }}
            />
          </div>

<<<<<<< HEAD
          <p className="max-w-xl text-slate-400 text-lg md:text-xl mb-10 leading-relaxed">
=======
          <p className="max-w-xl text-slate-100 text-lg md:text-xl mb-10 leading-relaxed">
>>>>>>> cd87e32 (Update)
            I am currently working as a Executive at SIM GROUP. I specialize in enterprise solutions, IT infrastructure management, and modern graphic design.
          </p>

          <div className="flex flex-wrap gap-4">
            <a href="#portfolio" className="bg-sky-500 hover:bg-sky-600 text-white px-8 py-4 rounded-xl font-semibold transition-all shadow-lg shadow-sky-500/25 flex items-center gap-2">
              View Projects <ArrowRight className="w-5 h-5" />
            </a>
            <a href="#contact" className="bg-white/5 border border-white/10 hover:bg-white/10 text-white px-8 py-4 rounded-xl font-semibold transition-all flex items-center gap-2">
              <Mail className="w-5 h-5" /> Contact Me
            </a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full md:w-2/5 flex justify-center md:justify-end"
        >
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-sky-400 to-emerald-400 rounded-[2rem] blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            {/* Load user uploaded profile image or fallback */}
            <div className="relative aspect-[3/4] w-72 md:w-80 rounded-[2rem] overflow-hidden border-4 border-slate-800/50 shadow-2xl">
              <img 
                src="/profile.jpg" 
                alt={personalInfo.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800";
                }}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
