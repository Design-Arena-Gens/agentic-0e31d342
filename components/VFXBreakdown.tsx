'use client';

import { motion } from 'framer-motion';
import {
  Layout,
  Sparkles,
  Sun,
  Camera,
  User,
  Layers,
  Settings,
  FileDown,
  Lightbulb
} from 'lucide-react';

interface VFXBreakdownProps {
  data: any;
}

const iconMap: { [key: string]: any } = {
  '1': Layout,
  '2': Sparkles,
  '3': Sun,
  '4': Camera,
  '5': User,
  '6': Layers,
  '7': Settings,
  '8': FileDown,
};

export default function VFXBreakdown({ data }: VFXBreakdownProps) {
  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Scene Analysis Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-gradient-to-r from-purple-900/40 to-pink-900/40 backdrop-blur-lg rounded-2xl p-8 border border-purple-500/30"
      >
        <h2 className="text-3xl font-bold text-purple-300 mb-4">
          {data.sceneAnalysis.title}
        </h2>
        <p className="text-gray-300 mb-4">{data.sceneAnalysis.description}</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
          <div className="bg-black/30 rounded-lg p-4">
            <span className="text-purple-400 font-semibold">मूड / Mood:</span>
            <span className="text-gray-300 ml-2">{data.sceneAnalysis.mood}</span>
          </div>
          <div className="bg-black/30 rounded-lg p-4">
            <span className="text-purple-400 font-semibold">कॉम्प्लेक्सिटी / Complexity:</span>
            <span className="text-gray-300 ml-2">{data.sceneAnalysis.complexity}</span>
          </div>
        </div>
      </motion.div>

      {/* VFX Stages */}
      {data.stages.map((stage: any, stageIndex: number) => {
        const IconComponent = iconMap[stage.title.charAt(0)] || Layout;

        return (
          <motion.div
            key={stageIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: stageIndex * 0.1 }}
            className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-8 border border-gray-700 hover:border-purple-500/50 transition-all duration-300"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-purple-600/20 p-3 rounded-lg">
                <IconComponent className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-2xl font-bold text-white">{stage.title}</h3>
            </div>

            <div className="space-y-4">
              {stage.items.map((item: any, itemIndex: number) => (
                <motion.div
                  key={itemIndex}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: stageIndex * 0.1 + itemIndex * 0.05 }}
                  className="bg-gray-900/50 rounded-lg p-4 border border-gray-700/50"
                >
                  <div className="flex flex-col gap-2">
                    <div className="flex items-start justify-between gap-4">
                      <span className="text-purple-300 font-semibold text-sm uppercase tracking-wide min-w-fit">
                        {item.labelMr || item.label}
                      </span>
                      {item.labelEn && item.labelMr && (
                        <span className="text-gray-500 text-xs italic">
                          {item.labelEn}
                        </span>
                      )}
                    </div>
                    <p className="text-gray-300 leading-relaxed">
                      {item.value}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        );
      })}

      {/* Technical Notes */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: data.stages.length * 0.1 }}
        className="bg-gradient-to-r from-blue-900/40 to-cyan-900/40 backdrop-blur-lg rounded-2xl p-8 border border-blue-500/30"
      >
        <div className="flex items-center gap-3 mb-6">
          <Lightbulb className="w-6 h-6 text-blue-400" />
          <h3 className="text-2xl font-bold text-blue-300">
            {data.technicalNotes.title}
          </h3>
        </div>
        <ul className="space-y-3">
          {data.technicalNotes.notes.map((note: string, index: number) => (
            <li key={index} className="flex items-start gap-3 text-gray-300">
              <span className="text-blue-400 mt-1">•</span>
              <span>{note}</span>
            </li>
          ))}
        </ul>
      </motion.div>

      {/* Software Recommendations */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: (data.stages.length + 1) * 0.1 }}
        className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-8 border border-gray-700"
      >
        <h3 className="text-2xl font-bold text-purple-300 mb-6">
          सॉफ्टवेअर शिफारसी / Software Recommendations
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {data.softwareRecommendations.map((software: string, index: number) => (
            <div
              key={index}
              className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 rounded-lg p-4 border border-purple-500/20"
            >
              <p className="text-gray-300 font-medium">{software}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Export Button */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: (data.stages.length + 2) * 0.1 }}
        className="flex justify-center"
      >
        <button
          onClick={() => {
            const exportData = JSON.stringify(data, null, 2);
            const blob = new Blob([exportData], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'vfx-breakdown.json';
            a.click();
            URL.revokeObjectURL(url);
          }}
          className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold py-3 px-8 rounded-xl transition-all duration-300 flex items-center gap-3 shadow-lg hover:shadow-purple-500/50"
        >
          <FileDown className="w-5 h-5" />
          ब्रेकडाउन डाउनलोड करा / Download Breakdown
        </button>
      </motion.div>
    </div>
  );
}
