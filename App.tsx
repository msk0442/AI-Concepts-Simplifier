import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { generateStoryScript, generateSlideImage, generateLinkedInPost } from './services/gemini';
import { generatePDF } from './utils/pdfGenerator';
import { Slide, GenerationStatus } from './types';
import { Button } from './components/Button';
import { ProgressBar } from './components/ProgressBar';
import { SlideCard } from './components/SlideCard';
import { PostPreview } from './components/PostPreview';
import {
  Sparkles,
  Zap,
  Download,
  RefreshCw,
  AlertCircle,
  ArrowRight,
  Github,
  Linkedin,
  Rocket,
  Layers,
  Share2
} from 'lucide-react';

const App: React.FC = () => {
  const [concept, setConcept] = useState('');
  const [slides, setSlides] = useState<Slide[]>([]);
  const [postContent, setPostContent] = useState<string>('');
  const [status, setStatus] = useState<GenerationStatus>({ step: 'idle', message: '', progress: 0 });
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!concept.trim()) return;

    setSlides([]);
    setPostContent('');
    setStatus({ step: 'scripting', message: 'Analyzing concept & crafting hooks...', progress: 10 });

    try {
      // 1. Generate Script
      const scriptSlides = await generateStoryScript(concept);
      setSlides(scriptSlides);
      setStatus({ step: 'imaging', message: 'Script locked. Igniting render engine...', progress: 25 });

      // 2. Start Post Generation (in parallel)
      generateLinkedInPost(concept, scriptSlides).then(content => {
        setPostContent(content);
      });

      // 3. Generate Images Sequentially
      const totalSlides = scriptSlides.length;
      const updatedSlides = [...scriptSlides];

      for (let i = 0; i < totalSlides; i++) {
        setStatus({
          step: 'imaging',
          message: `Rendering 3D Masterpiece ${i + 1}/${totalSlides}...`,
          progress: 25 + ((i / totalSlides) * 70)
        });

        const imageData = await generateSlideImage(updatedSlides[i]);

        updatedSlides[i] = {
          ...updatedSlides[i],
          imageData: imageData,
          isLoadingImage: false
        };

        setSlides([...updatedSlides]);

        if (i > 0 && scrollRef.current) {
          scrollRef.current.scrollLeft = scrollRef.current.scrollWidth;
        }
      }

      setStatus({ step: 'complete', message: 'Generation Complete.', progress: 100 });

    } catch (error) {
      console.error(error);
      setStatus({ step: 'error', message: 'Generation failed. Check your API key or try again.', progress: 0 });
    }
  };

  const handleDownloadPDF = () => {
    if (slides.length > 0) {
      generatePDF(concept, slides);
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white selection:bg-indigo-500/30">
      {/* Premium Background */}
      <div className="mesh-gradient"></div>
      <div className="mesh-blob w-[600px] h-[600px] bg-indigo-600/20 top-[-10%] left-[-10%]"></div>
      <div className="mesh-blob w-[500px] h-[500px] bg-pink-600/10 bottom-[-10%] right-[-10%]" style={{ animationDelay: '-10s' }}></div>
      <div className="mesh-blob w-[400px] h-[400px] bg-cyan-600/10 top-[40%] left-[20%]" style={{ animationDelay: '-5s' }}></div>

      {/* Floating Navbar */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] w-[90%] max-w-5xl">
        <div className="glass px-6 py-4 rounded-2xl flex items-center justify-between border border-white/10 shadow-2xl">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-2 rounded-lg">
              <Zap size={20} className="text-white ring-4 ring-indigo-500/20" fill="currentColor" />
            </div>
            <span className="text-xl font-bold tracking-tight">SimplifAI</span>
          </motion.div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Features</a>
            <a href="#" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Showcase</a>
            <a href="#" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Pricing</a>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="https://github.com/msk0442/AI-Concepts-Simplifier"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-gray-400 hover:text-white transition-colors"
            >
              <Github size={20} />
            </a>
            <Button variant="glass" className="!py-2 !px-4 text-sm">
              Login
            </Button>
          </div>
        </div>
      </nav>

      <main className="relative z-10 pt-40 pb-20 px-6 max-w-7xl mx-auto">

        {/* Hero Section */}
        <AnimatePresence mode="wait">
          {slides.length === 0 && (
            <motion.div
              key="hero"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.8, ease: "circOut" }}
              className="text-center max-w-4xl mx-auto mb-20"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold uppercase tracking-widest mb-8"
              >
                <Rocket size={14} />
                Next Generation Visual Storytelling
              </motion.div>

              <h1 className="text-6xl md:text-8xl font-black mb-8 leading-[0.95] tracking-tighter">
                Explain Anything <br />
                <span className="text-gradient-primary">With 3D Magic.</span>
              </h1>

              <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed font-medium">
                Turn complex concepts into world-class LinkedIn carousels in seconds.
                Our AI crafts the story, renders the 3D art, and writes the viral post.
              </p>

              <form onSubmit={handleGenerate} className="relative max-w-2xl mx-auto group">
                <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl blur opacity-25 group-focus-within:opacity-100 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative glass-card rounded-2xl flex items-center p-2 shadow-2xl overflow-hidden">
                  <input
                    type="text"
                    value={concept}
                    onChange={(e) => setConcept(e.target.value)}
                    placeholder="e.g., Quantum Computing, How a VC Works..."
                    className="w-full pl-6 pr-4 py-5 bg-transparent border-none focus:ring-0 text-xl text-white outline-none placeholder:text-gray-600 font-semibold"
                    disabled={status.step !== 'idle' && status.step !== 'error' && status.step !== 'complete'}
                  />
                  <Button
                    type="submit"
                    disabled={!concept || (status.step !== 'idle' && status.step !== 'error' && status.step !== 'complete')}
                    isLoading={status.step === 'scripting' || status.step === 'imaging'}
                    className="!rounded-xl !px-10 !py-5 text-lg shadow-xl shadow-indigo-600/20"
                  >
                    Ignite <Sparkles size={18} />
                  </Button>
                </div>
              </form>

              <div className="mt-12 flex items-center justify-center gap-8 text-gray-500">
                <div className="flex items-center gap-2">
                  <Layers size={16} />
                  <span className="text-sm font-medium">5-Slide Stories</span>
                </div>
                <div className="flex items-center gap-2">
                  <Share2 size={16} />
                  <span className="text-sm font-medium">LinkedIn Ready</span>
                </div>
                <div className="flex items-center gap-2">
                  <Download size={16} />
                  <span className="text-sm font-medium">Instant PDF</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Loading / Status Section */}
        {(status.step === 'scripting' || status.step === 'imaging') && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl mx-auto mt-12 bg-indigo-500/5 border border-white/5 rounded-3xl p-8 backdrop-blur-xl"
          >
            <ProgressBar progress={status.progress} message={status.message} />
          </motion.div>
        )}

        {status.step === 'error' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-8 p-6 bg-red-500/10 border border-red-500/20 text-red-400 rounded-2xl flex items-center justify-center gap-3 max-w-2xl mx-auto"
          >
            <AlertCircle size={24} />
            <div className="font-semibold">{status.message}</div>
          </motion.div>
        )}

        {/* Results Area */}
        {slides.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-12 space-y-20"
          >
            <div className="flex flex-col md:flex-row items-end justify-between gap-6 border-b border-white/5 pb-12">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-[10px] font-bold uppercase tracking-widest mb-4">
                  Successfully Generated
                </div>
                <h3 className="text-4xl font-bold text-white tracking-tight">
                  "{concept}" Simplified.
                </h3>
                <p className="text-gray-400 mt-2 text-lg">Your viral 3D visual story is ready for the world.</p>
              </div>

              {status.step === 'complete' && (
                <div className="flex gap-4">
                  <Button
                    variant="glass"
                    onClick={() => { setSlides([]); setPostContent(''); setConcept(''); setStatus({ step: 'idle', message: '', progress: 0 }) }}
                    className="!px-6 !py-4"
                  >
                    <RefreshCw size={18} />
                    Start Over
                  </Button>
                  <Button
                    variant="primary"
                    onClick={handleDownloadPDF}
                    className="!px-8 !py-4 shadow-2xl shadow-indigo-600/40"
                  >
                    <Download size={18} />
                    Download PDF
                  </Button>
                </div>
              )}
            </div>

            {/* Carousel Section */}
            <div>
              <div
                ref={scrollRef}
                className="flex gap-10 overflow-x-auto pb-16 pt-4 px-4 -mx-4 scrollbar-hide snap-x snap-mandatory"
                style={{ scrollBehavior: 'smooth' }}
              >
                {slides.map((slide, index) => (
                  <motion.div
                    key={slide.id}
                    className="snap-center"
                    initial={{ opacity: 0, x: 50, rotateY: 15 }}
                    animate={{ opacity: 1, x: 0, rotateY: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.8, type: "spring" }}
                  >
                    <SlideCard
                      slide={slide}
                      index={index}
                      total={slides.length}
                    />
                  </motion.div>
                ))}

                {/* Final CTA Card */}
                {status.step === 'complete' && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="snap-center flex-shrink-0 w-full md:w-[420px] h-[600px] bg-gradient-to-br from-indigo-600 via-purple-700 to-pink-700 rounded-[40px] shadow-2xl flex flex-col items-center justify-center p-12 text-center relative overflow-hidden group"
                  >
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
                    <motion.div
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 3, repeat: Infinity }}
                      className="bg-white/20 p-8 rounded-full mb-10 backdrop-blur-xl relative z-10"
                    >
                      <Download size={64} className="text-white" />
                    </motion.div>
                    <h4 className="text-4xl font-extrabold text-white mb-6 relative z-10 tracking-tight">Boom! <br />You're Done.</h4>
                    <p className="text-indigo-100 mb-10 text-xl font-medium relative z-10 leading-relaxed">
                      The carousel is rendered. Get the PDF and blast it on LinkedIn.
                    </p>
                    <Button variant="secondary" onClick={handleDownloadPDF} className="w-full !py-5 !text-xl !rounded-[24px] !bg-white !text-indigo-600 hover:!bg-gray-100 transition-all shadow-xl relative z-10">
                      Download PDF
                    </Button>
                  </motion.div>
                )}
              </div>
            </div>

            {/* LinkedIn Post Preview */}
            <AnimatePresence>
              {postContent && (
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <div className="flex items-center gap-3 mb-8">
                    <Linkedin className="text-indigo-400" />
                    <h4 className="text-2xl font-bold">Viral LinkedIn Creator</h4>
                  </div>
                  <PostPreview content={postContent} />
                </motion.div>
              )}
            </AnimatePresence>

          </motion.div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-3">
            <div className="bg-white/5 p-2 rounded-lg">
              <Zap size={18} className="text-gray-400" />
            </div>
            <span className="font-bold text-gray-400">SimplifAI</span>
          </div>
          <div className="text-gray-500 text-sm">
            © 2026 SimplifAI. Open source. Built for the creators of tomorrow.
          </div>
          <div className="flex items-center gap-6">
            <a href="https://github.com/msk0442" className="text-gray-500 hover:text-white transition-colors">Github</a>
            <a href="https://www.linkedin.com/in/muhammadschees/" className="text-gray-500 hover:text-white transition-colors">LinkedIn</a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors">Twitter</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;