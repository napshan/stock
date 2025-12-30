import React from 'react';
import { Play, Pause, TrendingUp, TrendingDown, DollarSign, RotateCcw } from 'lucide-react';
import { Trade, AssetType } from '../types';

interface ControlPanelProps {
  balance: number;
  currentPrice: number;
  position: 'LONG' | 'NONE';
  entryPrice: number | null;
  trades: Trade[];
  isPlaying: boolean;
  onPlayPause: () => void;
  onReset: () => void;
  onBuy: () => void;
  onSell: () => void;
  assetType: AssetType;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({ 
  balance, currentPrice, position, entryPrice, trades, 
  isPlaying, onPlayPause, onReset, onBuy, onSell, assetType
}) => {
  const pnl = position === 'LONG' && entryPrice 
    ? (currentPrice - entryPrice) / entryPrice * 100 
    : 0;

  const winRate = trades.length > 0
    ? (trades.filter(t => (t.profit || 0) > 0).length / trades.length) * 100
    : 0;
  
  // Taiwan Logic: Profit is RED, Loss is GREEN
  const getPnlColor = (val: number) => {
    if (val > 0) return 'text-red-500';
    if (val < 0) return 'text-green-500';
    return 'text-gray-400';
  };

  const getBgColor = (val: number) => {
    if (val > 0) return 'bg-red-900/20 border-red-900';
    if (val < 0) return 'bg-green-900/20 border-green-900';
    return 'bg-gray-800/30 border-gray-800';
  };

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 h-full flex flex-col justify-between">
      <div>
        {/* Playback Controls */}
        <div className="flex items-center justify-between mb-6 pb-6 border-b border-gray-800">
           <div className="flex items-center gap-2 text-white">
             <h2 className="text-lg font-bold">操盤控制台</h2>
           </div>
           <div className="flex gap-2">
             <button onClick={onPlayPause} className="p-2 bg-gray-800 hover:bg-gray-700 rounded-full text-white transition-colors">
               {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}
             </button>
             <button onClick={onReset} className="p-2 bg-gray-800 hover:bg-gray-700 rounded-full text-gray-400 hover:text-white transition-colors" title="重置回測">
               <RotateCcw size={20} />
             </button>
           </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-gray-800 p-3 rounded-lg border border-gray-700">
            <p className="text-gray-500 text-xs uppercase mb-1">帳戶餘額 (TWD)</p>
            <div className="text-xl font-mono text-white flex items-center">
              <DollarSign size={16} className="text-gray-500 mr-1" />
              {balance.toLocaleString(undefined, { maximumFractionDigits: 0 })}
            </div>
          </div>
          <div className="bg-gray-800 p-3 rounded-lg border border-gray-700">
            <p className="text-gray-500 text-xs uppercase mb-1">勝率 (Win Rate)</p>
            <div className={`text-xl font-mono ${winRate >= 50 ? 'text-red-400' : 'text-gray-300'}`}>
              {winRate.toFixed(1)}%
            </div>
          </div>
        </div>

        {/* Live PnL */}
        <div className={`mb-6 p-4 rounded-lg border transition-colors ${getBgColor(pnl)}`}>
           <div className="flex justify-between items-center mb-1">
             <span className="text-gray-400 text-xs uppercase">未實現損益 (P&L)</span>
             <span className={`font-bold font-mono ${getPnlColor(pnl)}`}>
               {position === 'LONG' ? `${pnl > 0 ? '+' : ''}${pnl.toFixed(2)}%` : '--'}
             </span>
           </div>
           <div className="flex justify-between items-center text-xs text-gray-500">
              <span>成本: {entryPrice ? `$${entryPrice.toFixed(2)}` : '--'}</span>
              <span>市價: ${currentPrice.toFixed(2)}</span>
           </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={onBuy}
          disabled={position === 'LONG'}
          className="flex flex-col items-center justify-center p-4 bg-red-600 hover:bg-red-500 disabled:opacity-30 disabled:bg-gray-800 text-white rounded-lg transition-all active:scale-95 shadow-lg shadow-red-900/20"
        >
          <TrendingUp size={24} className="mb-1" />
          <span className="font-bold">融資買進 (做多)</span>
        </button>
        <button
          onClick={onSell}
          disabled={position === 'NONE'}
          className="flex flex-col items-center justify-center p-4 bg-green-600 hover:bg-green-500 disabled:opacity-30 disabled:bg-gray-800 text-white rounded-lg transition-all active:scale-95 shadow-lg shadow-green-900/20"
        >
          <TrendingDown size={24} className="mb-1" />
          <span className="font-bold">賣出平倉</span>
        </button>
      </div>
    </div>
  );
};