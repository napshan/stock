export interface StockData {
  time: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  sma5?: number;
  sma10?: number; // Added SMA10
  sma20?: number;
  rsi?: number;
  macLine?: number;
  signalLine?: number;
  histogram?: number;
  upperBand?: number;
  lowerBand?: number;
  [key: string]: string | number | undefined;
}

export enum AppMode {
  TUTORIAL = 'TUTORIAL',
  SIMULATION = 'SIMULATION',
  KNOWLEDGE = 'KNOWLEDGE', // 知識庫
  QUIZ = 'QUIZ' // 測驗
}

export enum AssetType {
  STOCK = 'STOCK',
  FUND = 'FUND'
}

export enum IndicatorType {
  SMA = 'SMA', // 均線
  RSI = 'RSI', // 相對強弱
  BOLLINGER = 'BOLLINGER', // 布林通道
  MACD = 'MACD', // MACD
  VOLUME_PRICE = 'VOLUME_PRICE' // 量價關係
}

export interface Trade {
  id: string;
  type: 'BUY' | 'SELL';
  price: number;
  time: string;
  profit?: number;
  assetType: AssetType;
}

export interface AIAnalysisResult {
  score: number;
  trend: string;
  reasoning: string;
  signals: string[];
}

export type Language = 'ZH' | 'EN';

export interface MAConfig {
  show5: boolean;
  show10: boolean;
  show20: boolean;
}