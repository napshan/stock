import { StockData } from '../types';

export const calculateSMA = (data: StockData[], period: number): StockData[] => {
  return data.map((item, index, arr) => {
    if (index < period - 1) return item;
    const slice = arr.slice(index - period + 1, index + 1);
    const sum = slice.reduce((acc, curr) => acc + curr.close, 0);
    return { ...item, [`sma${period}`]: sum / period };
  });
};

export const calculateRSI = (data: StockData[], period: number = 14): StockData[] => {
  let gains = 0;
  let losses = 0;

  for (let i = 1; i <= period; i++) {
    const change = data[i].close - data[i - 1].close;
    if (change > 0) gains += change;
    else losses += Math.abs(change);
  }

  let avgGain = gains / period;
  let avgLoss = losses / period;

  const newData = [...data];

  for (let i = period + 1; i < data.length; i++) {
    const change = data[i].close - data[i - 1].close;
    const gain = change > 0 ? change : 0;
    const loss = change < 0 ? Math.abs(change) : 0;

    avgGain = (avgGain * (period - 1) + gain) / period;
    avgLoss = (avgLoss * (period - 1) + loss) / period;

    const rs = avgGain / avgLoss;
    const rsi = 100 - (100 / (1 + rs));
    
    newData[i] = { ...newData[i], rsi };
  }
  return newData;
};

export const calculateBollinger = (data: StockData[], period: number = 20, multiplier: number = 2): StockData[] => {
  return data.map((item, index, arr) => {
    if (index < period - 1) return item;
    const slice = arr.slice(index - period + 1, index + 1);
    const sum = slice.reduce((acc, curr) => acc + curr.close, 0);
    const mean = sum / period;
    
    const squaredDiffs = slice.map(d => Math.pow(d.close - mean, 2));
    const variance = squaredDiffs.reduce((acc, curr) => acc + curr, 0) / period;
    const stdDev = Math.sqrt(variance);

    return { 
      ...item, 
      upperBand: mean + (multiplier * stdDev), 
      lowerBand: mean - (multiplier * stdDev) 
    };
  });
};

// Simplified MACD (12, 26, 9)
export const calculateMACD = (data: StockData[]): StockData[] => {
  // Helper for EMA
  const calculateEMA = (values: number[], period: number) => {
    const k = 2 / (period + 1);
    const emaArray = [values[0]];
    for (let i = 1; i < values.length; i++) {
      emaArray.push(values[i] * k + emaArray[i - 1] * (1 - k));
    }
    return emaArray;
  };

  const closes = data.map(d => d.close);
  const ema12 = calculateEMA(closes, 12);
  const ema26 = calculateEMA(closes, 26);

  const macdLine = ema12.map((v, i) => v - ema26[i]);
  const signalLine = calculateEMA(macdLine, 9);
  
  return data.map((item, i) => ({
    ...item,
    macLine: macdLine[i],
    signalLine: signalLine[i],
    histogram: macdLine[i] - signalLine[i]
  }));
};

export const generateMockData = (count: number): StockData[] => {
  const data: StockData[] = [];
  let currentPrice = 100; // Fund/Stock base price
  let date = new Date('2023-01-01');

  for (let i = 0; i < count; i++) {
    const volatility = currentPrice * 0.02; 
    const change = (Math.random() - 0.5) * volatility * 2;
    const open = currentPrice;
    const close = currentPrice + change;
    const high = Math.max(open, close) + Math.random() * volatility * 0.5;
    const low = Math.min(open, close) - Math.random() * volatility * 0.5;
    const volume = Math.floor(Math.random() * 5000) + 500;

    data.push({
      time: date.toISOString().split('T')[0],
      open: parseFloat(open.toFixed(2)),
      high: parseFloat(high.toFixed(2)),
      low: parseFloat(low.toFixed(2)),
      close: parseFloat(close.toFixed(2)),
      volume,
    });

    currentPrice = close;
    date.setDate(date.getDate() + 1);
  }

  // Chain calculations
  let calculated = calculateSMA(data, 5);
  calculated = calculateSMA(calculated, 10); // Added SMA 10
  calculated = calculateSMA(calculated, 20);
  calculated = calculateRSI(calculated, 14);
  calculated = calculateBollinger(calculated, 20, 2);
  calculated = calculateMACD(calculated);

  return calculated;
};