import React, { useState, useEffect, useRef } from 'react';
import { Sidebar } from './components/Sidebar';
import { StockChart } from './components/StockChart';
import { ControlPanel } from './components/ControlPanel';
import { AIAnalyst } from './components/AIAnalyst';
import { KnowledgeBase } from './components/KnowledgeBase';
import { QuizModule } from './components/QuizModule';
import { generateMockData } from './services/indicatorService';
import { StockData, IndicatorType, Trade, AppMode, AssetType, Language, MAConfig } from './types';
import { Search, Briefcase } from 'lucide-react';

const INITIAL_BALANCE = 1000000;
const DATA_LENGTH = 300; // Increased for better quiz history

function App() {
  const [fullData, setFullData] = useState<StockData[]>([]);
  const [visibleData, setVisibleData] = useState<StockData[]>([]);
  
  // App Config
  const [mode, setMode] = useState<AppMode>(AppMode.TUTORIAL);
  const [language, setLanguage] = useState<Language>('ZH');
  const [assetType, setAssetType] = useState<AssetType>(AssetType.STOCK);
  const [selectedIndicator, setSelectedIndicator] = useState<IndicatorType | null>(IndicatorType.VOLUME_PRICE);
  const [maConfig, setMaConfig] = useState<MAConfig>({ show5: true, show10: true, show20: true });
  
  // Simulation State
  const [tick, setTick] = useState<number>(50);
  const [isPlaying, setIsPlaying] = useState(false);
  const timerRef = useRef<number | null>(null);

  // Trading State
  const [balance, setBalance] = useState(INITIAL_BALANCE);
  const [position, setPosition] = useState<'LONG' | 'NONE'>('NONE');
  const [entryPrice, setEntryPrice] = useState<number | null>(null);
  const [trades, setTrades] = useState<Trade[]>([]);
  
  // Chart Hover State
  const [cursorData, setCursorData] = useState<StockData | null>(null);

  // Initialization
  useEffect(() => {
    resetData();
  }, [assetType]);

  const resetData = () => {
    const mock = generateMockData(DATA_LENGTH);
    setFullData(mock);
    if (mode === AppMode.TUTORIAL || mode === AppMode.KNOWLEDGE) {
      setVisibleData(mock);
    } else {
      setTick(50);
      setVisibleData(mock.slice(0, 50));
    }
    setIsPlaying(false);
    setPosition('NONE');
    setEntryPrice(null);
    setTrades([]);
    setBalance(INITIAL_BALANCE);
  };

  // Mode Switch Logic
  useEffect(() => {
    if (mode === AppMode.TUTORIAL || mode === AppMode.KNOWLEDGE) {
      setIsPlaying(false);
      setVisibleData(fullData);
    } else if (mode === AppMode.SIMULATION) {
      setTick(50);
      setVisibleData(fullData.slice(0, 50));
    }
    // Quiz handles its own data slicing
  }, [mode, fullData]);

  // Simulation Loop
  useEffect(() => {
    if (isPlaying && mode === AppMode.SIMULATION) {
      timerRef.current = window.setInterval(() => {
        setTick(prev => {
          if (prev >= fullData.length) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, 500);
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, mode, fullData.length]);

  // Update visible data when tick changes
  useEffect(() => {
    if (mode === AppMode.SIMULATION) {
      setVisibleData(fullData.slice(0, tick));
    }
  }, [tick, fullData, mode]);


  const currentPrice = visibleData.length > 0 ? visibleData[visibleData.length - 1].close : 0;
  const displayPrice = cursorData ? cursorData.close : currentPrice;
  const displayDate = cursorData ? cursorData.time : (visibleData.length > 0 ? visibleData[visibleData.length - 1].time : '');
  const priceChange = entryPrice ? displayPrice - entryPrice : 0;

  const handleBuy = () => {
    if (position === 'LONG') return;
    setPosition('LONG');
    setEntryPrice(currentPrice);
  };

  const handleSell = () => {
    if (position === 'NONE' || !entryPrice) return;
    const profitPercent = (currentPrice - entryPrice) / entryPrice;
    const profitAmount = balance * profitPercent; 
    setBalance(prev => prev + profitAmount);
    setTrades(prev => [...prev, {
      id: Date.now().toString(),
      type: 'SELL',
      price: currentPrice,
      time: displayDate,
      profit: profitAmount,
      assetType
    }]);
    setPosition('NONE');
    setEntryPrice(null);
  };

  return (
    <div className="flex h-screen w-screen bg-gray-950 text-gray-100 font-sans overflow-hidden">
      {/* Sidebar */}
      <Sidebar 
        mode={mode}
        setMode={setMode}
        selectedIndicator={selectedIndicator} 
        onSelectIndicator={setSelectedIndicator}
        language={language}
        setLanguage={setLanguage}
        maConfig={maConfig}
        setMaConfig={setMaConfig}
      />

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        {/* Header (Only show for modes that need context) */}
        <header className="h-16 border-b border-gray-800 bg-gray-900/80 backdrop-blur flex items-center justify-between px-8 z-10">
          <div className="flex items-center gap-6">
            <div className="flex bg-gray-800 rounded-lg p-1">
              <button onClick={() => setAssetType(AssetType.STOCK)}
                className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all ${assetType === AssetType.STOCK ? 'bg-gray-700 text-white shadow' : 'text-gray-400 hover:text-white'}`}>
                Stock
              </button>
              <button onClick={() => setAssetType(AssetType.FUND)}
                className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all ${assetType === AssetType.FUND ? 'bg-gray-700 text-white shadow' : 'text-gray-400 hover:text-white'}`}>
                ETF
              </button>
            </div>

            <div>
              <h2 className="text-white font-bold text-lg flex items-center gap-3">
                <span className="bg-gray-800 text-gray-300 px-2 py-1 rounded text-xs font-mono">
                  {assetType === AssetType.STOCK ? '2330 TSMC' : '0050 ETF'}
                </span>
                <span className={`text-2xl tracking-tight font-mono ${priceChange > 0 ? 'text-red-500' : priceChange < 0 ? 'text-green-500' : 'text-white'}`}>
                  ${displayPrice.toFixed(2)}
                </span>
              </h2>
            </div>
          </div>
        </header>

        {/* Workspace */}
        <div className="flex-1 overflow-hidden relative">
            
            {/* Knowledge Base Mode */}
            {mode === AppMode.KNOWLEDGE && (
                <KnowledgeBase language={language} />
            )}

            {/* Quiz Mode */}
            {mode === AppMode.QUIZ && (
                <QuizModule fullData={fullData} language={language} />
            )}

            {/* Simulation / Tutorial Mode */}
            {(mode === AppMode.SIMULATION || mode === AppMode.TUTORIAL) && (
                <div className="h-full p-4 grid grid-cols-12 gap-4">
                    <div className="col-span-9 flex flex-col gap-4 h-full">
                        <div className="flex-1 min-h-0 relative">
                             {/* Overlay Label */}
                            <div className="absolute top-4 left-4 z-10 pointer-events-none">
                                <span className={`px-3 py-1 rounded text-xs font-bold border ${mode === AppMode.TUTORIAL ? 'bg-blue-900/80 border-blue-500 text-blue-200' : 'bg-red-900/80 border-red-500 text-red-200'}`}>
                                    {mode === AppMode.TUTORIAL ? (language==='ZH'?'教學模式':'Tutorial') : (language==='ZH'?'模擬實戰':'Simulation')}
                                </span>
                            </div>
                            
                            <StockChart 
                                data={visibleData} 
                                indicator={selectedIndicator}
                                mode={mode}
                                isPaused={!isPlaying}
                                onCursorChange={setCursorData}
                                maConfig={maConfig}
                            />
                        </div>
                        <div className="h-48">
                            <AIAnalyst data={visibleData} assetType={assetType} />
                        </div>
                    </div>

                    <div className="col-span-3 flex flex-col gap-4 h-full">
                        <ControlPanel 
                            balance={balance}
                            currentPrice={currentPrice}
                            position={position}
                            entryPrice={entryPrice}
                            trades={trades}
                            isPlaying={isPlaying}
                            onPlayPause={() => setIsPlaying(!isPlaying)}
                            onReset={resetData}
                            onBuy={handleBuy}
                            onSell={handleSell}
                            assetType={assetType}
                        />
                         {/* Simple Log */}
                        <div className="flex-1 bg-gray-900 border border-gray-800 rounded-xl p-4 overflow-y-auto">
                           <h3 className="text-xs font-bold text-gray-500 uppercase mb-3">Trades</h3>
                           <div className="space-y-2">
                             {trades.slice().reverse().map(trade => (
                               <div key={trade.id} className="flex justify-between items-center p-2 bg-gray-800/50 rounded text-xs border border-gray-800">
                                 <span className={trade.type === 'SELL' && (trade.profit||0)>0 ? 'text-red-500' : 'text-green-500'}>{trade.type}</span>
                                 <span className="text-gray-400">${trade.price.toFixed(1)}</span>
                               </div>
                             ))}
                           </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
      </main>
    </div>
  );
}

export default App;