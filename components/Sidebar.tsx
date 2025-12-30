import React from 'react';
import { BookOpen, Activity, TrendingUp, Shield, PlayCircle, GraduationCap, Zap, Target, Book, BrainCircuit, Globe } from 'lucide-react';
import { IndicatorType, AppMode, Language, MAConfig } from '../types';

interface SidebarProps {
  mode: AppMode;
  setMode: (m: AppMode) => void;
  selectedIndicator: IndicatorType | null;
  onSelectIndicator: (i: IndicatorType) => void;
  language: Language;
  setLanguage: (l: Language) => void;
  maConfig: MAConfig;
  setMaConfig: (config: MAConfig) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  mode, setMode, selectedIndicator, onSelectIndicator, 
  language, setLanguage, maConfig, setMaConfig 
}) => {
  const isZH = language === 'ZH';

  const tutorials = [
    { 
      id: IndicatorType.VOLUME_PRICE, 
      label: isZH ? '量價關係：看懂誰在買' : 'Volume-Price: Who is buying?', 
      icon: <Zap size={20} />,
      desc: isZH ? '成交量就是「人氣」。紅柱很高代表很多人搶著買；綠柱很高代表大家都在逃命。' : 'Volume is popularity. High Red bars mean strong buying; Green means selling.',
      level: isZH ? '新手入門' : 'Beginner'
    },
    { 
      id: IndicatorType.SMA, 
      label: isZH ? '均線：大家的平均成本' : 'SMA: Average Cost', 
      icon: <Activity size={20} />,
      desc: isZH ? '那條線就是大家的平均價格。股價站上去代表大家賺錢（強勢）。' : 'The line represents average price. Above line = Bullish.',
      level: isZH ? '基礎觀念' : 'Basic'
    }
  ];

  return (
    <div className="w-80 bg-gray-900 border-r border-gray-800 flex flex-col h-screen">
      {/* Header & Language */}
      <div className="p-6 border-b border-gray-800">
        <div className="flex justify-between items-start mb-4">
            <div className="flex items-center gap-2 text-red-500">
                <GraduationCap size={28} />
                <h1 className="text-xl font-bold tracking-wider text-white">Trading Academy</h1>
            </div>
            <button 
                onClick={() => setLanguage(isZH ? 'EN' : 'ZH')}
                className="flex items-center gap-1 text-[10px] bg-gray-800 hover:bg-gray-700 px-2 py-1 rounded border border-gray-700 transition-colors text-gray-300"
            >
                <Globe size={12} />
                {isZH ? 'EN' : '中文'}
            </button>
        </div>
        <p className="text-xs text-gray-500">
            {isZH ? '白話文教學 | 擬真 K 線 | 智能分析' : 'Simple Education | Realistic Chart | AI Analysis'}
        </p>
      </div>

      {/* Mode Switcher Grid */}
      <div className="p-4 grid grid-cols-2 gap-2">
        <button onClick={() => setMode(AppMode.TUTORIAL)} className={`mode-btn ${mode === AppMode.TUTORIAL ? 'active' : ''}`}>
          <BookOpen size={20} className="mb-1" />
          <span className="text-xs font-bold">{isZH ? '圖解教學' : 'Tutorials'}</span>
        </button>
        <button onClick={() => setMode(AppMode.SIMULATION)} className={`mode-btn ${mode === AppMode.SIMULATION ? 'active' : ''}`}>
          <PlayCircle size={20} className="mb-1" />
          <span className="text-xs font-bold">{isZH ? '模擬操盤' : 'Simulation'}</span>
        </button>
        <button onClick={() => setMode(AppMode.KNOWLEDGE)} className={`mode-btn ${mode === AppMode.KNOWLEDGE ? 'active' : ''}`}>
          <Book size={20} className="mb-1" />
          <span className="text-xs font-bold">{isZH ? '知識庫' : 'Library'}</span>
        </button>
        <button onClick={() => setMode(AppMode.QUIZ)} className={`mode-btn ${mode === AppMode.QUIZ ? 'active' : ''}`}>
          <BrainCircuit size={20} className="mb-1" />
          <span className="text-xs font-bold">{isZH ? '互動測驗' : 'Quiz'}</span>
        </button>
      </div>

      <style>{`
        .mode-btn {
            display: flex; flex-direction: column; align-items: center; padding: 0.75rem;
            border-radius: 0.5rem; border: 1px solid #374151; background-color: #1f2937;
            color: #9ca3af; transition: all 0.2s;
        }
        .mode-btn:hover { background-color: #374151; }
        .mode-btn.active { background-color: rgba(30, 58, 138, 0.3); border-color: #3b82f6; color: #60a5fa; }
      `}</style>

      {/* Content based on Mode */}
      <div className="flex-1 overflow-y-auto p-4">
          
          {/* Tutorial List */}
          {mode === AppMode.TUTORIAL && (
              <div className="space-y-3">
                  <h2 className="text-gray-500 text-xs font-bold mb-2 uppercase">{isZH ? '課程列表' : 'Courses'}</h2>
                  {tutorials.map((tool) => (
                      <button key={tool.id} onClick={() => onSelectIndicator(tool.id)}
                        className={`w-full text-left p-3 rounded-lg border transition-all ${selectedIndicator === tool.id ? 'bg-gray-800 border-blue-500' : 'bg-gray-800/50 border-gray-800'}`}>
                          <div className="flex items-center gap-2 mb-1">
                              <span className={selectedIndicator === tool.id ? 'text-blue-400' : 'text-gray-400'}>{tool.icon}</span>
                              <span className="text-sm font-bold text-gray-200">{tool.label}</span>
                          </div>
                      </button>
                  ))}
              </div>
          )}

          {/* Simulation/Quiz MA Controls */}
          {(mode === AppMode.SIMULATION || mode === AppMode.QUIZ) && (
              <div>
                  <h2 className="text-gray-500 text-xs font-bold mb-3 uppercase flex items-center gap-2">
                    <Activity size={14} />
                    {isZH ? '指標設定 (均線)' : 'Indicators (MA)'}
                  </h2>
                  <div className="space-y-2">
                      <label className="flex items-center justify-between p-2 bg-gray-800 rounded border border-gray-700 cursor-pointer hover:bg-gray-750">
                          <span className="text-sm text-yellow-500 font-bold">MA 5 (週線)</span>
                          <input type="checkbox" checked={maConfig.show5} onChange={e => setMaConfig({...maConfig, show5: e.target.checked})} className="accent-yellow-500" />
                      </label>
                      <label className="flex items-center justify-between p-2 bg-gray-800 rounded border border-gray-700 cursor-pointer hover:bg-gray-750">
                          <span className="text-sm text-blue-500 font-bold">MA 10 (波段)</span>
                          <input type="checkbox" checked={maConfig.show10} onChange={e => setMaConfig({...maConfig, show10: e.target.checked})} className="accent-blue-500" />
                      </label>
                      <label className="flex items-center justify-between p-2 bg-gray-800 rounded border border-gray-700 cursor-pointer hover:bg-gray-750">
                          <span className="text-sm text-pink-500 font-bold">MA 20 (生命線)</span>
                          <input type="checkbox" checked={maConfig.show20} onChange={e => setMaConfig({...maConfig, show20: e.target.checked})} className="accent-pink-500" />
                      </label>
                  </div>
              </div>
          )}
      </div>

      {/* Footer Info */}
      <div className="p-4 border-t border-gray-800 bg-gray-900/50">
        <div className="bg-blue-900/10 border border-blue-900/30 rounded p-3">
          <p className="text-blue-400 text-xs font-medium mb-1">{isZH ? '小知識' : 'Tip'}</p>
          <p className="text-gray-500 text-xs">
            {isZH ? '切換到「知識庫」查看各種專有名詞的白話解釋。' : 'Switch to "Library" mode to see simple explanations of terms.'}
          </p>
        </div>
      </div>
    </div>
  );
};