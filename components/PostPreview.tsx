import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Check, Share2, MessageSquare, ThumbsUp, Repeat } from 'lucide-react';
import { Button } from './Button';

interface PostPreviewProps {
  content: string;
}

export const PostPreview: React.FC<PostPreviewProps> = ({ content }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="glass-card rounded-[32px] overflow-hidden border border-white/10 shadow-3xl">
        <div className="p-8 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center font-bold text-lg ring-4 ring-indigo-500/10">
              AI
            </div>
            <div>
              <h4 className="font-bold text-white">SimplifAI Ghostwriter</h4>
              <p className="text-xs text-gray-500 font-medium">Viral Content Strategist • 1m ago</p>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleCopy}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm transition-all ${copied ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 hover:bg-indigo-500/20'
              }`}
          >
            <AnimatePresence mode="wait">
              {copied ? (
                <motion.div key="check" initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex items-center gap-2">
                  <Check size={16} /> Copied!
                </motion.div>
              ) : (
                <motion.div key="copy" initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex items-center gap-2">
                  <Copy size={16} /> Copy Post
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>

        <div className="p-8">
          <div className="text-gray-300 whitespace-pre-wrap leading-relaxed text-lg font-medium selection:bg-indigo-500/30">
            {content}
          </div>
        </div>

        <div className="px-8 py-6 border-t border-white/5 bg-white/[0.01] flex items-center justify-between">
          <div className="flex items-center gap-6 text-gray-500">
            <div className="flex items-center gap-2 hover:text-indigo-400 cursor-pointer transition-colors">
              <ThumbsUp size={18} />
              <span className="text-xs font-bold">Like</span>
            </div>
            <div className="flex items-center gap-2 hover:text-indigo-400 cursor-pointer transition-colors">
              <MessageSquare size={18} />
              <span className="text-xs font-bold">Comment</span>
            </div>
            <div className="flex items-center gap-2 hover:text-indigo-400 cursor-pointer transition-colors">
              <Repeat size={18} />
              <span className="text-xs font-bold">Repost</span>
            </div>
          </div>
          <div className="text-gray-500 hover:text-white cursor-pointer transition-colors">
            <Share2 size={18} />
          </div>
        </div>
      </div>

      <p className="text-center text-gray-500 text-sm mt-8 font-medium">
        Pro tip: Carousels perform 3.4x better when posted with a strong caption.
      </p>
    </div>
  );
};