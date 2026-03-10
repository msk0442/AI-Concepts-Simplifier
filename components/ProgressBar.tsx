import React from 'react';
import { motion } from 'framer-motion';

interface ProgressBarProps {
  progress: number;
  message: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ progress, message }) => {
  return (
    <div className="w-full max-w-lg mx-auto py-4">
      <div className="flex justify-between items-end mb-4">
        <div className="text-left">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-400 block mb-1">Current Status</span>
          <span className="text-gray-300 font-bold text-lg">{message}</span>
        </div>
        <div className="text-right">
          <span className="text-indigo-400 font-black text-2xl">{Math.round(progress)}%</span>
        </div>
      </div>

      <div className="w-full bg-white/5 rounded-full h-3 overflow-hidden border border-white/5 p-0.5">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 h-full rounded-full shadow-[0_0_20px_rgba(99,102,241,0.4)]"
        />
      </div>

      <div className="mt-6 flex items-center justify-center gap-2">
        <div className="flex gap-1">
          {[0, 1, 2].map(i => (
            <motion.div
              key={i}
              animate={{ opacity: [0.2, 1, 0.2] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
              className="w-1 h-1 bg-indigo-500 rounded-full"
            />
          ))}
        </div>
        <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">SimplifAI Render Engine Active</p>
      </div>
    </div>
  );
};

