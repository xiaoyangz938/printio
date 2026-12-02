import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen overflow-hidden font-sans bg-[linear-gradient(135deg,#8e919c_0%,#a7a9b2_45%,#bcbec5_100%)] text-white">
      {/* Blurred product shot on the left, fading into the gray backdrop */}
      <motion.img
        src="/media/images/uploaded/home/hero-blaster.jpg"
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="pointer-events-none absolute inset-y-0 left-0 h-full w-auto max-w-none object-cover blur-[3px] [mask-image:linear-gradient(to_right,black_55%,transparent_100%)]"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-black/5" />

      <main className="relative z-10 flex min-h-screen items-center px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
          className="ml-auto w-full max-w-2xl pb-24 md:mr-[4vw] md:pb-0"
        >
          <h1 className="mb-4 font-serif text-[5rem] leading-none tracking-tight text-white drop-shadow-lg md:text-[8rem] lg:text-[10rem]">
            PrintIO
          </h1>
          <p
            className="mb-12 text-xl font-normal leading-relaxed text-white drop-shadow-md md:text-2xl lg:text-3xl"
            style={{ fontFamily: '"Times New Roman", Times, serif' }}
          >
            One-step 3D-Printed Mechanical Transmission for Bridging Physical Input and Visual Output
          </p>
          <button
            onClick={() => navigate('/printio')}
            className="px-12 py-4 bg-[#3a3a3a]/90 backdrop-blur-sm text-white rounded-full text-2xl font-normal hover:bg-[#4a4a4a] transition-all hover:scale-105 active:scale-95 border border-white/40 shadow-lg"
          >
            Start Now
          </button>
        </motion.div>
      </main>
    </div>
  );
}
