import React, { useState } from 'react';
import { Bot, RefreshCw, AlertCircle, CheckCircle } from 'lucide-react';
import { analyzeMarket } from '../services/geminiService';
import { StockData, AIAnalysisResult, AssetType } from '../types';

interface AIAnalystProps {
  data: StockData[];
  assetType: AssetType;
}

export const AIAnalyst: React.FC<AIAnalystProps> = ({ data, assetType }) => {
  const [analysis, setAnalysis] = useState<AIAnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    setLoading(true);
    try {
      // Analyze current visible data
      const result = await analyzeMarket(data, assetType);
      setAnalysis(result);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 flex flex-col gap-4 h-full">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2 text-purple-400">
          <Bot size={24} />
          <h2 className="text-lg font-bold">AI 智能投顧</h2>
        </div>
        <button
          onClick={handleAnalyze}
          disabled={loading || data.length < 20}
          className="flex items-center gap-2 px-3 py-1.5 bg-purple-600 hover:bg-purple-500 text-white rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? <RefreshCw className="animate-spin" size={16} /> : '診斷盤勢'}
        </button>
      </div>

      {!analysis && !loading && (
        <div className="flex-1 flex flex-col items-center justify-center text-gray-500 text-sm text-center p-8 border border-dashed border-gray-800 rounded-lg">
          <Bot size={48} className="mb-4 opacity-20" />
          <p>點擊「診斷盤勢」進行分析。</p>
          <p className="text-xs mt-2 text-gray-600">(需至少累積 30 根 K 線數據)</p>
        </div>
      )}

      {loading && (
        <div className="flex-1 flex flex-col items-center justify-center space-y-4">
          <div className="w-12 h-12 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin"></div>
          <p className="text-purple-400 text-sm animate-pulse">AI 正在計算籌碼與均線乖離...</p>
        </div>
      )}

      {analysis && !loading && (
        <div className="flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500 overflow-y-auto pr-2">
          {/* Score Card */}
          <div className="flex items-center justify-between bg-gray-800/50 p-4 rounded-lg border border-gray-700">
            <div>
              <p className="text-gray-400 text-xs uppercase tracking-wide">多方氣勢</p>
              <div className="text-3xl font-bold text-white mt-1">{analysis.score}<span className="text-sm text-gray-500">/100</span></div>
            </div>
            <div className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider
              ${analysis.trend.includes('BULLISH') || analysis.trend.includes('看漲') ? 'bg-red-900/50 text-red-400 border border-red-900' : 
                analysis.trend.includes('BEARISH') || analysis.trend.includes('看跌') ? 'bg-green-900/50 text-green-400 border border-green-900' : 'bg-gray-700 text-gray-300'}`}>
              {analysis.trend}
            </div>
          </div>

          {/* Reasoning */}
          <div className="space-y-2">
            <h3 className="text-gray-300 text-sm font-semibold">分析報告</h3>
            <p className="text-gray-400 text-sm leading-relaxed bg-gray-800/30 p-3 rounded-lg border border-gray-800/50">
              {analysis.reasoning}
            </p>
          </div>

          {/* Signals */}
          <div className="space-y-2">
            <h3 className="text-gray-300 text-sm font-semibold">技術訊號</h3>
            <div className="grid grid-cols-1 gap-2">
              {analysis.signals.map((signal, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-gray-300 bg-gray-800 p-2 rounded border border-gray-700">
                  <CheckCircle size={14} className="text-purple-500" />
                  {signal}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};