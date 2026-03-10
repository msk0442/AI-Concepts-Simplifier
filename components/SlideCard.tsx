import React from 'react';
import { motion } from 'framer-motion';
import { Slide } from '../types';
import { Download, Sparkles, Image as ImageIcon } from 'lucide-react';

interface SlideCardProps {
  slide: Slide;
  index: number;
  total: number;
}

export const SlideCard: React.FC<SlideCardProps> = ({ slide, index, total }) => {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="group relative flex-shrink-0 w-full md:w-[420px] bg-[#1e293b] rounded-[40px] overflow-hidden flex flex-col h-[600px] transition-all duration-500 shadow-2xl ring-1 ring-white/10"
    >
      {/* Header: Progress Dots */}
      <div className="absolute top-0 left-0 right-0 p-8 flex justify-center items-center z-20">
        <div className="flex gap-2.5 p-2 bg-black/20 backdrop-blur-xl rounded-full border border-white/10">
          {Array.from({ length: total }).map((_, i) => (
            <motion.div
              key={i}
              animate={{
                width: i === index ? 24 : 8,
                backgroundColor: i === index ? '#6366f1' : 'rgba(255,255,255,0.2)'
              }}
              className="h-2 rounded-full transition-all duration-300"
            />
          ))}
        </div>
      </div>

      {/* Top Half: Typography */}
      <div className="h-[45%] p-10 pt-20 flex flex-col justify-center items-center text-center bg-gradient-to-b from-[#1e293b] to-[#1e293b]/50 relative z-10">
        <h2 className="text-white text-2xl md:text-3xl font-extrabold leading-[1.2] font-sans tracking-tight">
          {slide.text}
        </h2>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 48 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-8 h-1.5 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full"
        />
      </div>

      {/* Bottom Half: Image */}
      <div className="h-[55%] relative bg-[#0f172a] overflow-hidden">
        {slide.isLoadingImage ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0f172a]">
            <div className="relative">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="w-16 h-16 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <Sparkles size={20} className="text-indigo-400 animate-pulse" />
              </div>
            </div>
            <span className="text-[10px] font-black uppercase tracking-[0.2em] mt-6 text-indigo-400/60">Rendering Magic...</span>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full h-full"
          >
            <img
              src={slide.imageData}
              alt={slide.text}
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
            />
            {/* Glossy Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none"></div>

            <motion.a
              href={slide.imageData}
              download={`slide-${index + 1}.png`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="absolute bottom-6 right-6 bg-white/10 hover:bg-white/20 backdrop-blur-2xl p-4 rounded-2xl text-white transition-all border border-white/10 shadow-2xl"
              title="Download Image"
            >
              <Download size={20} />
            </motion.a>

            <div className="absolute bottom-6 left-6 flex items-center gap-2 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/5">
              <ImageIcon size={14} className="text-gray-400" />
              <span className="text-[10px] font-bold text-gray-300 uppercase tracking-wider">Slide {index + 1}</span>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};