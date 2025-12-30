import React, { useState, useEffect } from 'react';
import { StockData, Language } from '../types';
import { StockChart } from './StockChart';
import { ArrowUpCircle, ArrowDownCircle, AlertCircle, CheckCircle2, XCircle } from 'lucide-react';
import { AppMode } from '../types';

interface QuizModuleProps {
  fullData: StockData[];
  language: Language;
}

export const QuizModule: React.FC<QuizModuleProps> = ({ fullData, language }) => {
  const [quizData, setQuizData] = useState<StockData[]>([]);
  const [hiddenFuture, setHiddenFuture] = useState<StockData[]>([]);
  const [answered, setAnswered] = useState<'NONE' | 'CORRECT' | 'WRONG'>('NONE');
  const [userChoice, setUserChoice] = useState<'UP' | 'DOWN' | null>(null);
  const [explanation, setExplanation] = useState<string>('');

  const isZH = language === 'ZH';

  const startNewQuiz = () => {
    // Pick a random start point (ensure enough history and enough future)
    const minIdx = 50;
    const maxIdx = fullData.length - 20;
    const randIdx = Math.floor(Math.random() * (maxIdx - minIdx + 1)) + minIdx;

    const visible = fullData.slice(0, randIdx);
    const future = fullData.slice(randIdx, randIdx + 10); // Look 10 candles ahead

    setQuizData(visible);
    setHiddenFuture(future);
    setAnswered('NONE');
    setUserChoice(null);
    setExplanation('');
  };

  useEffect(() => {
    startNewQuiz();
  }, [fullData]);

  const handleGuess = (guess: 'UP' | 'DOWN') => {
    setUserChoice(guess);
    
    // Simple logic: Is price higher 5 days later?
    const currentPrice = quizData[quizData.length - 1].close;
    const futurePrice = hiddenFuture[4].close; // Check 5 days later
    const actuallyUp = futurePrice > currentPrice;
    
    const isCorrect = (guess === 'UP' && actuallyUp) || (guess === 'DOWN' && !actuallyUp);
    
    setAnswered(isCorrect ? 'CORRECT' : 'WRONG');
    
    // Analyze specific reasons for feedback
    const lastCandle = quizData[quizData.length - 1];
    const sma20 = lastCandle.sma20 || 0;
    const sma5 = lastCandle.sma5 || 0;
    
    let reason = '';
    if (guess === 'UP') {
        if (actuallyUp) reason = isZH ? '太棒了！股價站穩在 20MA (粉紅線) 之上，且趨勢向上，這是多頭訊號。' : 'Great! Price held above the 20MA (Pink line) and trend is up.';
        else reason = isZH ? '可惜！雖然看起來不錯，但上方壓力太大，隨後回檔了。' : 'Too bad! Resistance was too strong overhead.';
    } else {
        if (!actuallyUp) reason = isZH ? '正確！股價跌破 5MA (黃線) 且無力反彈，短期轉弱。' : 'Correct! Price broke below 5MA (Yellow) and looked weak.';
        else reason = isZH ? '哎呀！雖然回檔，但下方有強力支撐，後來又漲上去了。' : 'Oops! There was strong support below and it bounced back up.';
    }
    setExplanation(reason);
  };

  return (
    <div className="flex h-full gap-4 p-4">
      {/* Chart Area */}
      <div className="flex-1 bg-gray-900 rounded-xl border border-gray-800 overflow-hidden flex flex-col">
        <div className="p-4 border-b border-gray-800 flex justify-between items-center">
            <h2 className="font-bold text-yellow-400 flex items-center gap-2">
                <AlertCircle size={20} />
                {isZH ? '隨機測驗：接下來會漲還是跌？' : 'Quiz: Will it go UP or DOWN?'}
            </h2>
            <button 
                onClick={startNewQuiz}
                className="text-xs px-3 py-1 bg-gray-800 hover:bg-gray-700 rounded border border-gray-700 transition-colors"
            >
                {isZH ? '下一題' : 'Next Question'}
            </button>
        </div>
        <div className="flex-1 relative">
            <StockChart 
                data={answered !== 'NONE' ? [...quizData, ...hiddenFuture] : quizData} 
                indicator={null} 
                mode={AppMode.QUIZ} // Reusing logic but cleaner chart
                isPaused={false}
                maConfig={{ show5: true, show10: true, show20: true }} // Always show hints
            />
            {/* Reveal Overlay */}
            {answered !== 'NONE' && (
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gray-950/90 p-6 rounded-2xl border border-gray-600 shadow-2xl text-center backdrop-blur-md animate-in zoom-in-95">
                    {answered === 'CORRECT' ? (
                        <CheckCircle2 size={64} className="text-green-500 mx-auto mb-4" />
                    ) : (
                        <XCircle size={64} className="text-red-500 mx-auto mb-4" />
                    )}
                    <h3 className={`text-2xl font-bold mb-2 ${answered === 'CORRECT' ? 'text-green-400' : 'text-red-400'}`}>
                        {answered === 'CORRECT' ? (isZH ? '答對了！' : 'Correct!') : (isZH ? '答錯囉！' : 'Wrong!')}
                    </h3>
                    <p className="text-gray-300 mb-6 max-w-xs mx-auto">
                        {explanation}
                    </p>
                    <button 
                        onClick={startNewQuiz}
                        className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2 rounded-full font-bold transition-all shadow-lg shadow-blue-900/50"
                    >
                        {isZH ? '挑戰下一題' : 'Next Challenge'}
                    </button>
                </div>
            )}
        </div>
      </div>

      {/* Control Area */}
      <div className="w-64 flex flex-col gap-4 justify-center">
         <button 
            onClick={() => handleGuess('UP')}
            disabled={answered !== 'NONE'}
            className="flex-1 bg-gradient-to-br from-red-900/50 to-red-800/20 border border-red-500/50 hover:border-red-400 rounded-xl p-6 flex flex-col items-center justify-center gap-4 transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:grayscale"
         >
            <ArrowUpCircle size={48} className="text-red-500" />
            <span className="text-xl font-bold text-red-100">{isZH ? '我覺得會漲' : 'Bullish'}</span>
         </button>
         
         <button 
            onClick={() => handleGuess('DOWN')}
            disabled={answered !== 'NONE'}
            className="flex-1 bg-gradient-to-br from-green-900/50 to-green-800/20 border border-green-500/50 hover:border-green-400 rounded-xl p-6 flex flex-col items-center justify-center gap-4 transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:grayscale"
         >
            <ArrowDownCircle size={48} className="text-green-500" />
            <span className="text-xl font-bold text-green-100">{isZH ? '我覺得會跌' : 'Bearish'}</span>
         </button>
      </div>
    </div>
  );
};