import { GoogleGenAI, Type } from "@google/genai";
import { StockData, AIAnalysisResult } from '../types';

export const analyzeMarket = async (data: StockData[], assetType: string): Promise<AIAnalysisResult> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY not set");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const recentData = data.slice(-30).map(d => ({
    t: d.time,
    o: d.open,
    h: d.high,
    l: d.low,
    c: d.close,
    v: d.volume,
    sma5: d.sma5,
    sma20: d.sma20,
    rsi: d.rsi,
    boll_up: d.upperBand,
    boll_low: d.lowerBand
  }));

  const prompt = `
    你是一位專業的台灣股市與基金量化分析師。請使用繁體中文 (Traditional Chinese) 回答。
    
    資產類型: ${assetType === 'STOCK' ? '股票 (Stock)' : 'ETF/基金 (Fund)'}
    
    請根據以下最近 30 根 K 線的技術數據 (OHLCV + SMA + RSI + 布林通道) 進行分析：
    
    1. 判斷趨勢：根據均線排列 (SMA5/20) 與價格型態。
    2. 動能分析：觀察 RSI 與成交量。
    3. 進出場建議：尋找背離、突破或支撐壓力。

    數據:
    ${JSON.stringify(recentData)}
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: { type: Type.NUMBER, description: "看漲評分 (0-100)" },
            trend: { type: Type.STRING, enum: ["看漲 (BULLISH)", "看跌 (BEARISH)", "盤整 (NEUTRAL)"] },
            reasoning: { type: Type.STRING, description: "一段簡潔的技術分析說明 (繁體中文)" },
            signals: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "偵測到的技術訊號列表 (例如：黃金交叉, RSI背離, 突破布林上軌)"
            }
          }
        }
      }
    });

    const result = response.text;
    if (!result) throw new Error("No response from AI");
    
    return JSON.parse(result) as AIAnalysisResult;

  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return {
      score: 50,
      trend: '盤整 (NEUTRAL)',
      reasoning: "AI 分析暫時無法使用，請檢查 API Key 或稍後再試。",
      signals: []
    };
  }
};