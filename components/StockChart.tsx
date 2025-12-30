import React, { useEffect, useRef, useState } from 'react';
import { createChart, ColorType, CrosshairMode, IChartApi, ISeriesApi } from 'lightweight-charts';
import { StockData, IndicatorType, AppMode, MAConfig } from '../types';
import { calculateTechnicalScore, TechnicalScore } from '../services/analysisEngine';
import { Zap, TrendingUp, TrendingDown, BarChart2 } from 'lucide-react';

interface StockChartProps {
  data: StockData[];
  indicator: IndicatorType | null;
  mode: AppMode;
  isPaused: boolean;
  onCursorChange?: (data: StockData | null) => void;
  maConfig?: MAConfig; // New prop for MA control
}

// TWSE Colors
const COLOR_UP = '#EF4444';   // Red
const COLOR_DOWN = '#22C55E'; // Green
const COLOR_BG = '#111827';
const COLOR_TEXT = '#9CA3AF';

// MA Colors
const COLOR_MA5 = '#F59E0B';  // Yellow (Week)
const COLOR_MA10 = '#3B82F6'; // Blue (Bi-Week)
const COLOR_MA20 = '#EC4899'; // Pink (Month/Life Line)

export const StockChart: React.FC<StockChartProps> = ({ 
    data, indicator, mode, isPaused, onCursorChange, 
    maConfig = { show5: true, show10: true, show20: true } // Default
}) => {
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const candleSeriesRef = useRef<ISeriesApi<"Candlestick"> | null>(null);
  const volumeSeriesRef = useRef<ISeriesApi<"Histogram"> | null>(null);
  
  // MA Series Refs
  const ma5SeriesRef = useRef<ISeriesApi<"Line"> | null>(null);
  const ma10SeriesRef = useRef<ISeriesApi<"Line"> | null>(null);
  const ma20SeriesRef = useRef<ISeriesApi<"Line"> | null>(null);

  const [analysis, setAnalysis] = useState<TechnicalScore | null>(null);
  const [tooltipPos, setTooltipPos] = useState<{x: number, y: number} | null>(null);

  // Initialize Chart
  useEffect(() => {
    if (!chartContainerRef.current) return;

    const chart = createChart(chartContainerRef.current, {
      layout: {
        background: { type: ColorType.Solid, color: COLOR_BG },
        textColor: COLOR_TEXT,
      },
      grid: {
        vertLines: { color: '#1F2937' },
        horzLines: { color: '#1F2937' },
      },
      width: chartContainerRef.current.clientWidth,
      height: chartContainerRef.current.clientHeight,
      crosshair: {
        mode: CrosshairMode.Normal,
      },
      timeScale: {
        borderColor: '#374151',
        timeVisible: true,
      },
      rightPriceScale: {
        borderColor: '#374151',
      },
    });

    // Candlestick Series (Main Pane)
    const candleSeries = chart.addCandlestickSeries({
      upColor: COLOR_UP,
      downColor: COLOR_DOWN,
      borderVisible: false,
      wickUpColor: COLOR_UP,
      wickDownColor: COLOR_DOWN,
    });

    // Add MA Lines
    const ma5Series = chart.addLineSeries({ color: COLOR_MA5, lineWidth: 1, title: 'MA5' });
    const ma10Series = chart.addLineSeries({ color: COLOR_MA10, lineWidth: 1, title: 'MA10' });
    const ma20Series = chart.addLineSeries({ color: COLOR_MA20, lineWidth: 2, title: 'MA20' });

    // Volume Series (Separate Pane below)
    const volumeSeries = chart.addHistogramSeries({
      priceFormat: { type: 'volume' },
      priceScaleId: '', 
    });
    
    volumeSeries.priceScale().applyOptions({
      scaleMargins: { top: 0.8, bottom: 0 },
    });

    chartRef.current = chart;
    candleSeriesRef.current = candleSeries;
    volumeSeriesRef.current = volumeSeries;
    ma5SeriesRef.current = ma5Series;
    ma10SeriesRef.current = ma10Series;
    ma20SeriesRef.current = ma20Series;

    // Handle Resize
    const handleResize = () => {
      if (chartContainerRef.current) {
        chart.applyOptions({ width: chartContainerRef.current.clientWidth, height: chartContainerRef.current.clientHeight });
      }
    };
    window.addEventListener('resize', handleResize);

    // Crosshair Move Handler
    chart.subscribeCrosshairMove((param) => {
      if (
        param.point === undefined ||
        !param.time ||
        param.point.x < 0 ||
        param.point.x > chartContainerRef.current!.clientWidth ||
        param.point.y < 0 ||
        param.point.y > chartContainerRef.current!.clientHeight
      ) {
        onCursorChange && onCursorChange(null);
        setAnalysis(null);
        setTooltipPos(null);
      } else {
        const dateStr = param.time as string;
        const item = data.find(d => d.time === dateStr);
        if (item) {
          onCursorChange && onCursorChange(item);

          // Trigger AI Analysis if Paused
          if (mode === AppMode.SIMULATION && isPaused) {
             const idx = data.findIndex(d => d.time === dateStr);
             const score = calculateTechnicalScore(data, idx);
             setAnalysis(score);
             setTooltipPos({ x: param.point.x, y: param.point.y });
          } else {
             setAnalysis(null);
             setTooltipPos(null);
          }
        }
      }
    });

    return () => {
      window.removeEventListener('resize', handleResize);
      chart.remove();
    };
  }, [mode]); // Re-init if mode changes

  // Update Data & Visibility
  useEffect(() => {
    if (!chartRef.current || !candleSeriesRef.current) return;

    const candleData = data.map(d => ({
      time: d.time,
      open: d.open, high: d.high, low: d.low, close: d.close,
    }));

    const volumeData = data.map(d => ({
      time: d.time,
      value: d.volume,
      color: d.close >= d.open ? COLOR_UP : COLOR_DOWN,
    }));

    candleSeriesRef.current.setData(candleData);
    volumeSeriesRef.current?.setData(volumeData);
    
    // Set MA Data
    if (ma5SeriesRef.current) ma5SeriesRef.current.setData(data.map(d => ({ time: d.time, value: d.sma5 || NaN })));
    if (ma10SeriesRef.current) ma10SeriesRef.current.setData(data.map(d => ({ time: d.time, value: d.sma10 || NaN })));
    if (ma20SeriesRef.current) ma20SeriesRef.current.setData(data.map(d => ({ time: d.time, value: d.sma20 || NaN })));

    // Handle Visibility Logic
    ma5SeriesRef.current?.applyOptions({ visible: maConfig.show5 });
    ma10SeriesRef.current?.applyOptions({ visible: maConfig.show10 });
    ma20SeriesRef.current?.applyOptions({ visible: maConfig.show20 });

  }, [data, indicator, mode, maConfig]);

  return (
    <div className="w-full h-full relative group">
      <div ref={chartContainerRef} className="w-full h-full rounded-lg overflow-hidden border border-gray-800" />
      
      {/* Smart Analysis Tooltip (Only in Sim Paused) */}
      {analysis && tooltipPos && (
        <div 
            style={{ 
                left: Math.min(tooltipPos.x + 20, (chartContainerRef.current?.clientWidth || 500) - 280), 
                top: Math.min(tooltipPos.y + 20, (chartContainerRef.current?.clientHeight || 400) - 250) 
            }}
            className="absolute z-50 w-72 bg-gray-900/95 backdrop-blur-md border border-gray-600 rounded-xl p-4 shadow-2xl animate-in fade-in zoom-in-95 pointer-events-none"
        >
            <div className="flex items-center gap-2 mb-3 pb-2 border-b border-gray-700">
                <Zap className="text-yellow-400" size={16} />
                <span className="font-bold text-yellow-400">AI 戰術分析</span>
                <span className={`ml-auto text-xs font-bold px-2 py-0.5 rounded ${analysis.bullishProb > 50 ? 'bg-red-900 text-red-200' : 'bg-green-900 text-green-200'}`}>
                    {analysis.signal}
                </span>
            </div>
            
            <div className="space-y-3">
                {/* Probability Bar */}
                <div>
                    <div className="flex justify-between items-center mb-1">
                        <span className="text-gray-400 text-xs flex items-center gap-1">
                            {analysis.bullishProb > 50 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                            上漲機率
                        </span>
                        <span className={`text-sm font-bold font-mono ${analysis.bullishProb > 50 ? 'text-red-400' : 'text-green-400'}`}>
                            {analysis.bullishProb}%
                        </span>
                    </div>
                    <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden flex">
                        <div 
                            className="h-full transition-all duration-500 bg-red-500"
                            style={{ width: `${analysis.bullishProb}%` }} 
                        />
                         <div 
                            className="h-full transition-all duration-500 bg-green-500"
                            style={{ width: `${100 - analysis.bullishProb}%` }} 
                        />
                    </div>
                </div>

                {/* Factors (Evidence) */}
                <div>
                    <span className="text-gray-400 text-xs font-bold mb-1 block flex items-center gap-1">
                        <BarChart2 size={12} />
                        判斷依據
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                        {analysis.factors && analysis.factors.length > 0 ? (
                            analysis.factors.map((factor, i) => (
                                <span key={i} className="text-[10px] bg-gray-800 text-gray-300 px-2 py-1 rounded border border-gray-700 shadow-sm">
                                    {factor}
                                </span>
                            ))
                        ) : (
                           <span className="text-[10px] text-gray-500 italic">無明顯訊號</span>
                        )}
                    </div>
                </div>

                {/* Suggestion Box */}
                <div className="bg-gray-800/50 p-2 rounded border border-gray-700 mt-2">
                    <p className="text-xs text-gray-300 leading-relaxed">
                        <span className="text-blue-400 font-bold">建議：</span>{analysis.suggestion}
                    </p>
                </div>
            </div>
        </div>
      )}
      
      {/* Pause Indicator Overlay */}
      {mode === AppMode.SIMULATION && isPaused && !analysis && (
          <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-yellow-900/80 text-yellow-200 px-4 py-1.5 rounded-full text-xs font-bold backdrop-blur border border-yellow-700 animate-pulse pointer-events-none">
             ⏸ 已暫停 - 移動滑鼠至 K 線查看 AI 分析
          </div>
      )}
    </div>
  );
};