import { StockData } from '../types';

export interface TechnicalScore {
  bullishProb: number; // 0-100
  signal: string;
  reason: string;
  suggestion: string;
  factors: string[]; // New: List of technical bases
}

export const calculateTechnicalScore = (data: StockData[], currentIndex: number): TechnicalScore => {
  if (currentIndex < 20) {
    return { bullishProb: 50, signal: '觀察中', reason: '數據不足，無法判讀', suggestion: '暫時觀望', factors: [] };
  }

  const current = data[currentIndex];
  const prev = data[currentIndex - 1];
  
  // Basic Stats
  const isRed = current.close > current.open; // TW: Red is Up
  const bodySize = Math.abs(current.close - current.open);
  const upperWick = current.high - Math.max(current.open, current.close);
  const lowerWick = Math.min(current.open, current.close) - current.low;
  
  // MA Stats
  const ma5 = current.sma5 || 0;
  const ma10 = current.sma10 || 0;
  const ma20 = current.sma20 || 0;
  const prevMa5 = prev.sma5 || 0;
  const prevMa20 = prev.sma20 || 0;

  // Volume Stats
  const volSlice = data.slice(currentIndex - 5, currentIndex);
  const volMA = volSlice.reduce((a, b) => a + b.volume, 0) / 5;
  const isHighVol = current.volume > volMA * 1.5;

  let score = 50; // Base score
  let factors: string[] = [];

  // --- 1. Trend Analysis (MA) ---
  if (current.close > ma20) {
    score += 10;
    factors.push('站上生命線(20MA)');
  } else {
    score -= 10;
    factors.push('跌破生命線(20MA)');
  }

  // Golden Cross / Death Cross check (using slope approximation or crossover)
  if (ma5 > ma20 && prevMa5 <= prevMa20) {
    score += 15;
    factors.push('黃金交叉(起漲)');
  } else if (ma5 < ma20 && prevMa5 >= prevMa20) {
    score -= 15;
    factors.push('死亡交叉(轉弱)');
  }

  // MA Arrangement
  if (ma5 > ma10 && ma10 > ma20) {
    score += 5;
    factors.push('均線多頭排列');
  }

  // --- 2. Volume Analysis ---
  if (isHighVol) {
    if (isRed) {
      score += 10;
      factors.push('爆量長紅(買氣強)');
    } else {
      score -= 15; // High volume drop is very bad
      factors.push('爆量長黑(主力出貨)');
    }
  } else if (current.volume < volMA * 0.6 && Math.abs(current.close - prev.close) / prev.close < 0.01) {
    // Low volume consolidation usually favors existing trend, or is a pause
    factors.push('量縮整理');
  }

  // --- 3. Candlestick Analysis (Price Action) ---
  if (lowerWick > bodySize * 2 && lowerWick > (current.open * 0.005)) {
    score += 10;
    factors.push('長下影線(低檔支撐)');
  }
  if (upperWick > bodySize * 2 && upperWick > (current.open * 0.005)) {
    score -= 10;
    factors.push('長上影線(高檔賣壓)');
  }
  
  // Engulfing (Bullish)
  if (isRed && prev.close < prev.open && current.close > prev.open && current.open < prev.close) {
      score += 10;
      factors.push('多頭吞噬(反轉)');
  }
  // Engulfing (Bearish)
  if (!isRed && prev.close > prev.open && current.close < prev.open && current.open > prev.close) {
      score -= 10;
      factors.push('空頭吞噬(崩跌)');
  }

  // Normalize Score (5 ~ 95)
  score = Math.min(95, Math.max(5, score));

  // --- Determine Output Text ---
  let signal = '';
  let reason = '';
  let suggestion = '';

  if (score >= 75) {
    signal = '強力買進';
    reason = `多方控盤，${factors[0] || '趨勢向上'}且動能強勁。`;
    suggestion = '順勢進場，目標前高。';
  } else if (score >= 55) {
    signal = '偏多看待';
    reason = `多方略佔優勢，主要依據：${factors[0] || '站穩均線'}。`;
    suggestion = '可少量佈局，跌破 5MA 停損。';
  } else if (score <= 25) {
    signal = '強力賣出';
    reason = `空方摜壓，${factors[0] || '趨勢向下'}且賣壓沈重。`;
    suggestion = '反彈皆是空點，盡快離場。';
  } else if (score <= 45) {
    signal = '偏空看待';
    reason = `結構轉弱，${factors[0] || '均線蓋頭'}。`;
    suggestion = '多看少做，現金為王。';
  } else {
    signal = '多空僵持';
    reason = '買賣力道勢均力敵，等待方向表態。';
    suggestion = '區間操作或觀望。';
  }

  return {
    bullishProb: score,
    signal,
    reason,
    suggestion,
    factors
  };
};