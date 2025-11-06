'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Film, Sparkles, Loader2 } from 'lucide-react';
import VFXBreakdown from '@/components/VFXBreakdown';

export default function Home() {
  const [sceneInput, setSceneInput] = useState('');
  const [vfxData, setVfxData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const generateVFX = async () => {
    if (!sceneInput.trim()) return;

    setLoading(true);
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sceneInput }),
      });
      const data = await response.json();
      setVfxData(data);
    } catch (error) {
      console.error('Error generating VFX:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-purple-900">
      <div className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Film className="w-12 h-12 text-purple-400" />
            <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
              VFX Director AI
            </h1>
          </div>
          <p className="text-gray-400 text-lg">
            व्यावसायिक VFX पाइपलाइन आणि सिनेमॅटिक सीन जनरेटर
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Professional VFX Pipeline Supervisor & Cinematic Scene Generator
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-gray-700">
            <label className="block text-lg font-semibold mb-4 text-purple-300">
              सीनचे वर्णन करा / Describe Your Scene
            </label>
            <textarea
              value={sceneInput}
              onChange={(e) => setSceneInput(e.target.value)}
              placeholder="उदाहरण / Example: A mystical forest at twilight with glowing particles floating through ancient trees. A lone warrior stands at the center, surrounded by magical energy. Camera slowly orbits around the character with cinematic depth of field..."
              className="w-full h-48 bg-gray-900/70 text-white rounded-xl p-4 border border-gray-600 focus:border-purple-500 focus:outline-none resize-none"
            />

            <button
              onClick={generateVFX}
              disabled={loading || !sceneInput.trim()}
              className="mt-6 w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:from-gray-600 disabled:to-gray-700 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-300 flex items-center justify-center gap-3 shadow-lg hover:shadow-purple-500/50"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  व्युत्पन्न करत आहे / Generating...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  VFX ब्रेकडाउन तयार करा / Generate VFX Breakdown
                </>
              )}
            </button>
          </div>
        </motion.div>

        {vfxData && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mt-12"
          >
            <VFXBreakdown data={vfxData} />
          </motion.div>
        )}
      </div>
    </div>
  );
}
