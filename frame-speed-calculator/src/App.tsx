/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Calculator, Clock, Film, Zap, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [currentFrame, setCurrentFrame] = useState<string>('60');
  const [speedPercentage, setSpeedPercentage] = useState<string>('50');
  const [newFrame, setNewFrame] = useState<number | null>(null);

  useEffect(() => {
    const frame = parseFloat(currentFrame);
    const speed = parseFloat(speedPercentage);

    if (!isNaN(frame) && !isNaN(speed) && speed !== 0) {
      // Formula: Novo Frame = Frame Atual / (Porcentagem de Velocidade / 100)
      // If user enters 50 for 50%, we divide by 0.5
      const result = frame / (speed / 100);
      setNewFrame(result);
    } else {
      setNewFrame(null);
    }
  }, [currentFrame, speedPercentage]);

  return (
    <div className="min-h-screen bg-[#f5f5f5] text-[#1a1a1a] font-sans selection:bg-black/10">
      <div className="max-w-md mx-auto px-6 py-12 md:py-20">
        
        {/* Header */}
        <header className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center border border-black/5">
              <Film className="w-5 h-5 text-black/70" />
            </div>
            <h1 className="text-xl font-semibold tracking-tight text-black/90">FrameCalc</h1>
          </div>
          <p className="text-gray-500 leading-relaxed">
            Calculate the new frame count for your animation by adjusting the speed percentage.
          </p>
        </header>

        {/* Calculator Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl shadow-sm border border-black/5 overflow-hidden"
        >
          <div className="p-8 space-y-8">
            
            {/* Input Group: Current Frame */}
            <div className="space-y-3">
              <label htmlFor="currentFrame" className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-gray-400">
                <Clock className="w-3 h-3" />
                Current Frames
              </label>
              <div className="relative group">
                <input
                  type="number"
                  id="currentFrame"
                  value={currentFrame}
                  onChange={(e) => setCurrentFrame(e.target.value)}
                  className="w-full bg-[#f8f8f8] text-3xl font-light py-4 px-5 rounded-2xl outline-none transition-all border border-transparent focus:bg-white focus:border-black/10 focus:shadow-sm placeholder:text-gray-300"
                  placeholder="0"
                />
                <div className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 text-sm font-medium pointer-events-none">
                  fr
                </div>
              </div>
            </div>

            {/* Input Group: Speed Percentage */}
            <div className="space-y-3">
              <label htmlFor="speedPercentage" className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-gray-400">
                <Zap className="w-3 h-3" />
                Speed Percentage
              </label>
              <div className="relative group">
                <input
                  type="number"
                  id="speedPercentage"
                  value={speedPercentage}
                  onChange={(e) => setSpeedPercentage(e.target.value)}
                  className="w-full bg-[#f8f8f8] text-3xl font-light py-4 px-5 rounded-2xl outline-none transition-all border border-transparent focus:bg-white focus:border-black/10 focus:shadow-sm placeholder:text-gray-300"
                  placeholder="100"
                />
                <div className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 text-sm font-medium pointer-events-none">
                  %
                </div>
              </div>
              
              {/* Quick Select Pills */}
              <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                {[25, 50, 75, 100, 150, 200].map((speed) => (
                  <button
                    key={speed}
                    onClick={() => setSpeedPercentage(speed.toString())}
                    className={`
                      px-3 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap
                      ${speedPercentage === speed.toString() 
                        ? 'bg-black text-white' 
                        : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}
                    `}
                  >
                    {speed}%
                  </button>
                ))}
              </div>
            </div>

            {/* Divider */}
            <div className="h-px bg-gray-100 w-full" />

            {/* Result Display */}
            <div className="space-y-3">
              <span className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-gray-400">
                <RefreshCw className="w-3 h-3" />
                New Frame Count
              </span>
              <div className="flex items-baseline gap-2">
                <AnimatePresence mode="wait">
                  <motion.span 
                    key={newFrame}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="text-6xl font-light tracking-tight text-black"
                  >
                    {newFrame !== null ? Math.round(newFrame * 100) / 100 : '---'}
                  </motion.span>
                </AnimatePresence>
                <span className="text-xl text-gray-400 font-light">frames</span>
              </div>
              {newFrame !== null && (
                <p className="text-sm text-gray-400">
                  {parseFloat(speedPercentage) < 100 ? 'Slower' : parseFloat(speedPercentage) > 100 ? 'Faster' : 'Same speed'} than original
                </p>
              )}
            </div>

          </div>
          
          {/* Formula Footer */}
          <div className="bg-[#fafafa] px-8 py-6 border-t border-black/5">
            <p className="text-xs text-gray-400 font-mono text-center">
              New Frame = Current Frame / (Speed % / 100)
            </p>
          </div>
        </motion.div>

      </div>
    </div>
  );
}

