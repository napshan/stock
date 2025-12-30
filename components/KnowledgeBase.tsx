import React, { useState } from 'react';
import { 
  Book, Crosshair, BarChart2, TrendingUp, Anchor, 
  PieChart, Users, ArrowRight, Shield, Target, 
  TrendingDown, Activity, Smile, GraduationCap, ChevronRight,
  FileText, Globe, DollarSign, BrainCircuit, Layers
} from 'lucide-react';
import { Language } from '../types';

interface KnowledgeBaseProps {
  language: Language;
}

export const KnowledgeBase: React.FC<KnowledgeBaseProps> = ({ language }) => {
  const isZH = language === 'ZH';
  const [activeStage, setActiveStage] = useState(0);
  const [activeLesson, setActiveLesson] = useState(0);

  // Curriculum Data Structure
  const curriculum = [
    {
      stage: 1,
      title: isZH ? '第一階段：市場結構與參與者' : 'Stage 1: Market & Participants',
      icon: <Users className="text-blue-400" />,
      desc: isZH ? '了解賭場規則與你的對手是誰' : 'Know the rules and your opponents',
      lessons: [
        {
          title: isZH ? '什麼是股票與股東？' : 'Stocks & Shareholders',
          metaphor: isZH ? '合夥做生意' : 'Business Partnership',
          content: isZH 
            ? '股票就是一張「出資證明」。\n假設你朋友開了一間飲料店，需要 100 萬，分成 100 等份，每一份就是一股。\n你買了一股，你就是這家店的「股東」。\n店賺錢了會分紅給你（股利），店變得更有價值了，你手上的證明也更值錢（股價上漲）。' 
            : 'A stock is proof of ownership.\nIf a friend opens a shop and splits ownership into 100 parts, buying one part makes you a Shareholder.\nYou profit from dividends (shared profit) or price appreciation (shop value goes up).',
          visual: 'PIZZA'
        },
        {
          title: isZH ? '誰在市場裡？(三大法人)' : 'Market Participants (Big Players)',
          metaphor: isZH ? '洋巨人、教練與賭徒' : 'Giants, Coaches, and Gamblers',
          content: isZH
            ? '1. 外資 (Foreign Investors)：來自國外的洋巨人，錢最多，通常看長線，他們買股票像是在進貨，趨勢通常跟著他們走。\n2. 投信 (Investment Trusts)：國內的基金經理人，也是專家，喜歡追求績效，常會有季底作帳行情。\n3. 自營商 (Dealers)：券商自己的錢，喜歡做短線價差。\n4. 散戶 (Retail)：像你我一樣的小螞蟻，通常消息最慢，容易追高殺低。'
            : '1. Foreign Investors: The Giants. Trend setters with deep pockets.\n2. Investment Trusts: Local fund managers. Performance driven.\n3. Dealers: Brokerages trading their own money. Short-term focused.\n4. Retail: Small investors (Ants). Often late to the party.',
          visual: 'CHIPS'
        }
      ]
    },
    {
      stage: 2,
      title: isZH ? '第二階段：基本面 (體質)' : 'Stage 2: Fundamentals',
      icon: <FileText className="text-green-400" />,
      desc: isZH ? '判斷這家公司值不值得買' : 'Is this company worth buying?',
      lessons: [
        {
          title: isZH ? 'EPS (每股盈餘)' : 'EPS (Earnings Per Share)',
          metaphor: isZH ? '學生的期末考分數' : 'Student Grade / Salary',
          content: isZH
            ? 'EPS = 公司賺的錢 / 總股數。\n這代表公司幫每一股賺了多少錢。\n就像學生的成績單，分數 (EPS) 越高，代表表現越好。\n如果一家公司股價很高，但 EPS 是負的，那就像是一個成績不及格卻吹噓自己是資優生的學生。'
            : 'EPS = Net Income / Total Shares.\nIt shows how much profit is allocated to each share.\nHigher EPS means the company is making more money for you.',
          visual: 'EPS_STAIRS'
        },
        {
          title: isZH ? 'PE Ratio (本益比)' : 'PE Ratio',
          metaphor: isZH ? '回本需要的年數' : 'Years to Break Even',
          content: isZH
            ? '本益比 = 股價 / EPS。\n假設台積電股價 1000 元，EPS 是 50 元，本益比就是 20 倍。\n意思是你花 1000 元買它，假設獲利不變，需要 20 年才能回本。\n通常本益比越低越便宜，但要注意是不是公司衰退了。'
            : 'PE = Price / EPS.\nIf Price is $100 and EPS is $5, PE is 20.\nIt roughly means it takes 20 years to earn back your investment via earnings. Lower is usually cheaper.',
          visual: 'PE_SCALE'
        },
        {
          title: isZH ? 'ROE (股東權益報酬率)' : 'ROE (Return on Equity)',
          metaphor: isZH ? '廚師運用食材的效率' : 'Chef\'s Efficiency',
          content: isZH
            ? 'ROE 代表公司拿股東的錢去賺錢的效率。\n給你 100 元，你能賺回 20 元，ROE 就是 20%。\n巴菲特最愛看這個指標！通常長期維持在 15% 以上的公司都是好公司。'
            : 'ROE measures how effectively management uses investors\' money.\nIf you give them $100 and they make $20 profit, ROE is 20%. Buffett loves high ROE.',
          visual: 'ROE_CHEF'
        }
      ]
    },
    {
      stage: 3,
      title: isZH ? '第三階段：K 線心理學' : 'Stage 3: Candle Psychology',
      icon: <BrainCircuit className="text-red-400" />,
      desc: isZH ? '解讀市場情緒與當日戰況' : 'Reading Market Emotions',
      lessons: [
        {
          title: isZH ? '開高走低 vs 開低走高' : 'Intraday Emotions',
          metaphor: isZH ? '失望 vs 驚喜' : 'Disappointment vs Surprise',
          content: isZH
            ? '1. 開高走低 (黑K)：早上大家很興奮買進 (開高)，結果越晚越沒力，收盤跌下來。代表「主力在倒貨」或是「失望賣壓」，通常是壞兆頭。\n2. 開低走高 (紅K)：早上大家恐慌拋售 (開低)，結果有神秘力量把價格買上去。代表「有人在低接」，是好兆頭。'
            : '1. Open High, Close Low (Black/Green): Excitement turned into disappointment. Sellers dominated. Bearish.\n2. Open Low, Close High (Red): Panic turned into confidence. Buyers stepped in at the bottom. Bullish.',
          visual: 'CANDLE_EMOTION'
        },
        {
          title: isZH ? '十字線 (Doji)' : 'Doji Star',
          metaphor: isZH ? '拔河比賽的平手' : 'Tug-of-War Tie',
          content: isZH
            ? '開盤價幾乎等於收盤價，留上下影線。\n代表多方 (買) 和空方 (賣) 打了一整天，最後平手。\n這通常是「變盤」的前兆。如果出現在高檔，可能要反轉向下；出現在低檔，可能要反轉向上。'
            : 'Open equals Close. Buyers and Sellers fought all day but ended in a tie.\nIt signifies indecision and a potential trend reversal.',
          visual: 'DOJI_TIE'
        }
      ]
    },
    {
      stage: 4,
      title: isZH ? '第四階段：價量解碼' : 'Stage 4: Price & Volume',
      icon: <BarChart2 className="text-yellow-400" />,
      desc: isZH ? '價格是謊言，成交量是真理' : 'Price is a liar, Volume is truth',
      lessons: [
        {
          title: isZH ? '價漲量增 (多頭歌)' : 'Price Up, Vol Up',
          metaphor: isZH ? '全軍衝鋒' : 'Full Charge',
          content: isZH
            ? '價格上漲，且成交量比平常大。\n代表大家不僅看好，還拿真金白銀進去買。\n這是最健康的漲勢，就像全軍帶著糧草衝鋒，行情通常能走得遠。'
            : 'Price rises with increasing volume.\nIt means strong participation. This is a healthy trend, like an army charging with full supplies.',
          visual: 'VOL_UP_UP'
        },
        {
          title: isZH ? '價跌量縮 (惜售)' : 'Price Down, Vol Down',
          metaphor: isZH ? '沒人想賣' : 'No one wants to sell',
          content: isZH
            ? '價格下跌，但成交量變得很小。\n代表雖然跌了，但持有股票的人覺得「太便宜了我不賣」，所以市場上沒什麼量。\n這通常是多頭走勢中的「休息」或「洗盤」，不用太緊張。'
            : 'Price drops but volume is low.\nHolders are refusing to sell at low prices. Usually a temporary pullback or "washout" in a bull market.',
          visual: 'VOL_DOWN_DOWN'
        },
        {
          title: isZH ? '背離訊號 (警訊)' : 'Divergence',
          metaphor: isZH ? '油門踩到底車卻不動' : 'Gas pedal down but car implies slow',
          content: isZH
            ? '1. 價漲量縮：價格創新高，但量卻變少。代表買盤後繼無力，可能是「假突破」。\n2. 價跌量增：價格下跌，且量越來越大。代表恐慌性拋售，大家都在逃命，可能還沒跌完。'
            : '1. Price High, Vol Low: Buyers are exhausted. Potential fake breakout.\n2. Price Drop, Vol High: Panic selling. The bottom might not be here yet.',
          visual: 'DIVERGENCE'
        }
      ]
    },
    {
      stage: 5,
      title: isZH ? '第五階段：技術指標與策略' : 'Stage 5: Indicators & Strategy',
      icon: <Activity className="text-purple-400" />,
      desc: isZH ? '均線、支撐壓力與紀律' : 'MA, Support/Resistance, Discipline',
      lessons: [
        {
          title: isZH ? '移動平均線 (MA)' : 'Moving Averages',
          metaphor: isZH ? '防守線' : 'Defense Line',
          content: isZH
            ? '5MA (週線)：攻擊線，強勢股不會跌破這條。\n20MA (月線)：生命線，波段操作的守護神。\n60MA (季線)：景氣線，大型法人看的多空分界。\n當股價站上所有均線，稱為「均線多頭排列」，是漲勢最強的時候。'
            : '5MA: Attack line. Strong stocks stay above this.\n20MA: Life line. Key for swing trading.\n60MA: Season line. Used by big institutions.\nWhen price > all MAs, it\'s a strong bull trend.',
          visual: 'MA_LINES'
        },
        {
          title: isZH ? '支撐與壓力' : 'Support & Resistance',
          metaphor: isZH ? '地板與天花板' : 'Floor & Ceiling',
          content: isZH
            ? '支撐 (Support)：股價跌到某個價位就跌不下去（像地板），因為有人覺得便宜在買。\n壓力 (Resistance)：股價漲到某個價位就漲不上去（像天花板），因為有人急著解套賣出。\n注意：地板破了會變成天花板（跌破支撐變壓力）！'
            : 'Support: Price floor where buyers step in.\nResistance: Price ceiling where sellers step in.\nNote: Once a floor breaks, it becomes a ceiling!',
          visual: 'SUPPORT_RESIST'
        },
        {
          title: isZH ? '停損的藝術' : 'Art of Stop Loss',
          metaphor: isZH ? '壁虎斷尾求生' : 'Lizard losing tail',
          content: isZH
            ? '投資最重要的一課：保本。\n看錯方向時，要像壁虎一樣果斷切斷尾巴（小賠出場），才能保住性命（本金）。\n不要抱著「總有一天會漲回來」的幻想，那通常是賠大錢的開始。'
            : 'Rule #1: Protect your capital.\nWhen wrong, cut losses fast like a lizard cuts its tail to survive.\nDon\'t hope. Hope is not a strategy.',
          visual: 'STOP_LOSS'
        }
      ]
    }
  ];

  // Visual Render Helper
  const renderVisual = (type: string) => {
    switch (type) {
      case 'PIZZA':
        return (
          <div className="w-32 h-32 relative mx-auto my-4">
             <div className="w-full h-full rounded-full bg-yellow-600 border-4 border-yellow-700 flex items-center justify-center overflow-hidden">
                <div className="absolute w-full h-0.5 bg-yellow-800 rotate-0"></div>
                <div className="absolute w-full h-0.5 bg-yellow-800 rotate-45"></div>
                <div className="absolute w-full h-0.5 bg-yellow-800 rotate-90"></div>
                <div className="absolute w-full h-0.5 bg-yellow-800 rotate-135"></div>
                <div className="z-10 bg-red-500 w-3 h-3 rounded-full absolute top-6 left-10"></div>
                <div className="z-10 bg-red-500 w-3 h-3 rounded-full absolute bottom-8 right-6"></div>
                <div className="z-10 bg-red-500 w-3 h-3 rounded-full absolute top-10 right-10"></div>
             </div>
             <div className="absolute -bottom-2 -right-2 bg-blue-600 text-white text-xs px-2 py-1 rounded-full">1 Stock</div>
          </div>
        );
      case 'CHIPS':
        return (
          <div className="flex flex-col gap-2 w-full px-4">
             <div className="flex items-center gap-2">
                <Globe size={20} className="text-blue-400" />
                <div className="flex-1 h-4 bg-gray-700 rounded-full overflow-hidden">
                   <div className="h-full bg-blue-500 w-[45%]"></div>
                </div>
                <span className="text-xs text-blue-400">外資 45%</span>
             </div>
             <div className="flex items-center gap-2">
                <Briefcase size={20} className="text-green-400" />
                <div className="flex-1 h-4 bg-gray-700 rounded-full overflow-hidden">
                   <div className="h-full bg-green-500 w-[15%]"></div>
                </div>
                <span className="text-xs text-green-400">投信 15%</span>
             </div>
             <div className="flex items-center gap-2">
                <Users size={20} className="text-yellow-400" />
                <div className="flex-1 h-4 bg-gray-700 rounded-full overflow-hidden">
                   <div className="h-full bg-yellow-500 w-[40%]"></div>
                </div>
                <span className="text-xs text-yellow-400">散戶 40%</span>
             </div>
          </div>
        );
      case 'EPS_STAIRS':
        return (
          <div className="flex items-end justify-center gap-2 h-32 pb-2 border-b border-gray-600 w-full">
             <div className="w-8 h-12 bg-gray-700 rounded-t flex items-center justify-center text-xs text-gray-400">Q1</div>
             <div className="w-8 h-16 bg-gray-600 rounded-t flex items-center justify-center text-xs text-gray-300">Q2</div>
             <div className="w-8 h-24 bg-green-600 rounded-t flex items-center justify-center text-xs font-bold text-white relative">
                Q3
                <ArrowRight size={12} className="absolute -top-4 text-green-400 -rotate-45" />
             </div>
             <div className="w-8 h-20 bg-gray-600 rounded-t flex items-center justify-center text-xs text-gray-300">Q4</div>
          </div>
        );
      case 'PE_SCALE':
        return (
           <div className="relative h-32 w-full flex items-center justify-center">
              <div className="w-32 h-1 bg-gray-500 absolute top-1/2"></div>
              <div className="w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-b-[20px] border-b-gray-400 absolute top-1/2 left-1/2 -translate-x-1/2"></div>
              
              <div className="absolute top-1/3 left-10 flex flex-col items-center">
                 <div className="w-12 h-12 rounded-full border-2 border-red-500 flex items-center justify-center text-xs font-bold text-red-400">Price</div>
              </div>
              
              <div className="absolute top-1/3 right-10 flex flex-col items-center">
                 <div className="w-8 h-8 rounded bg-green-900 border border-green-500 flex items-center justify-center text-xs font-bold text-green-400">EPS</div>
              </div>
              <span className="absolute bottom-4 text-xs text-gray-400">High Price + Low EPS = High PE (Heavy)</span>
           </div>
        );
      case 'CANDLE_EMOTION':
         return (
            <div className="flex justify-around w-full h-32 items-center">
               <div className="flex flex-col items-center">
                  <div className="relative h-20 w-6">
                     <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0.5 h-full bg-green-500"></div>
                     <div className="absolute top-0 left-0 w-full h-8 bg-green-500 border border-green-400"></div>
                  </div>
                  <span className="text-[10px] mt-2 text-green-400">開高走低(失望)</span>
               </div>
               <div className="flex flex-col items-center">
                  <div className="relative h-20 w-6">
                     <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0.5 h-full bg-red-500"></div>
                     <div className="absolute bottom-0 left-0 w-full h-12 bg-red-500 border border-red-400"></div>
                  </div>
                  <span className="text-[10px] mt-2 text-red-400">開低走高(驚喜)</span>
               </div>
            </div>
         );
      case 'VOL_UP_UP':
         return (
             <div className="w-full h-32 flex items-end justify-center gap-1 p-4">
                 <div className="w-4 h-10 bg-red-900/50 border border-red-500/30"></div>
                 <div className="w-4 h-14 bg-red-800/60 border border-red-500/50"></div>
                 <div className="w-4 h-20 bg-red-600 border border-red-400 animate-pulse"></div>
                 <div className="w-4 h-24 bg-red-500 border border-red-300"></div>
                 <TrendingUp size={40} className="absolute top-4 right-10 text-red-500" />
             </div>
         );
      case 'VOL_DOWN_DOWN':
          return (
             <div className="w-full h-32 flex items-end justify-center gap-1 p-4">
                 <div className="w-4 h-20 bg-green-900/50 border border-green-500/30"></div>
                 <div className="w-4 h-16 bg-green-800/60 border border-green-500/50"></div>
                 <div className="w-4 h-8 bg-green-600 border border-green-400"></div>
                 <div className="w-4 h-4 bg-green-500 border border-green-300 opacity-50"></div>
                 <span className="absolute top-10 text-xs text-gray-400">Volume Shrinking...</span>
             </div>
          );
      case 'DIVERGENCE':
          return (
              <div className="w-full h-32 relative p-4 flex flex-col justify-center">
                  <div className="flex items-end h-16 border-b border-gray-700 w-full relative">
                      <svg className="w-full h-full absolute" viewBox="0 0 100 50" preserveAspectRatio="none">
                          <path d="M0,50 L30,20 L60,30 L100,5" fill="none" stroke="#EF4444" strokeWidth="2" />
                      </svg>
                      <span className="text-[10px] text-red-400 absolute top-0 right-0">Price High</span>
                  </div>
                  <div className="flex items-end h-16 w-full gap-2 pt-2">
                       <div className="w-1/4 h-12 bg-gray-500"></div>
                       <div className="w-1/4 h-10 bg-gray-600"></div>
                       <div className="w-1/4 h-6 bg-gray-700"></div>
                       <div className="w-1/4 h-3 bg-gray-800"></div>
                       <span className="text-[10px] text-gray-400 absolute bottom-0 right-0">Vol Low</span>
                  </div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-red-900/80 px-2 py-1 text-xs text-white rounded border border-red-500">
                      危險! Divergence
                  </div>
              </div>
          );
      case 'TRAFFIC':
        return (
          <div className="flex gap-4 justify-center my-6">
            <div className="flex flex-col items-center p-2 bg-gray-800 rounded">
                <div className="w-8 h-8 rounded-full bg-red-500 animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.8)]"></div>
                <span className="text-red-500 font-bold mt-2 text-xs">TW: UP</span>
            </div>
            <div className="flex flex-col items-center p-2 bg-gray-800 rounded">
                <div className="w-8 h-8 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.8)]"></div>
                <span className="text-green-500 font-bold mt-2 text-xs">TW: DOWN</span>
            </div>
          </div>
        );
      case 'MW_PATTERN':
        return (
           <div className="h-32 w-full flex items-center justify-around">
              <div className="relative w-24 h-20 border-b border-gray-600">
                 <svg viewBox="0 0 100 80" className="stroke-green-500 stroke-2 fill-none overflow-visible">
                    <path d="M0,80 L20,20 L50,60 L80,20 L100,80" />
                 </svg>
                 <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs text-gray-400">M-Top (Bear)</span>
              </div>
              <div className="relative w-24 h-20 border-t border-gray-600">
                 <svg viewBox="0 0 100 80" className="stroke-red-500 stroke-2 fill-none overflow-visible">
                    <path d="M0,0 L20,60 L50,20 L80,60 L100,0" />
                 </svg>
                 <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs text-gray-400">W-Bottom (Bull)</span>
              </div>
           </div>
        );
      case 'CROSSES':
        return (
            <div className="h-32 w-full flex items-center justify-center relative bg-gray-900 rounded-lg overflow-hidden">
                {/* 20MA */}
                <div className="absolute w-full h-full">
                    <svg viewBox="0 0 200 100" className="w-full h-full stroke-pink-500 stroke-[3] fill-none">
                        <path d="M0,80 C50,75 150,70 200,65" />
                    </svg>
                </div>
                {/* 5MA Golden Cross */}
                <div className="absolute w-full h-full">
                    <svg viewBox="0 0 200 100" className="w-full h-full stroke-yellow-500 stroke-[2] fill-none">
                        <path d="M0,90 C40,90 80,40 200,20" />
                    </svg>
                </div>
                <div className="absolute left-1/3 top-1/2 -translate-y-1/2 text-yellow-400 text-xs font-bold bg-gray-900 px-1 border border-yellow-500 rounded">
                    Golden Cross
                </div>
            </div>
        );
      case 'SMILE_CURVE':
        return (
            <div className="h-32 w-full flex items-center justify-center">
                <Smile size={80} className="text-yellow-400" strokeWidth={1.5} />
            </div>
        );
      default:
        return <div className="h-24 flex items-center justify-center text-gray-600"><Book size={40}/></div>;
    }
  };

  const currentLesson = curriculum[activeStage].lessons[activeLesson];

  return (
    <div className="flex h-full bg-gray-950 text-gray-200">
      {/* Left Sidebar: Curriculum Map */}
      <div className="w-1/3 border-r border-gray-800 flex flex-col bg-gray-900/50">
        <div className="p-6 border-b border-gray-800">
          <h2 className="text-xl font-bold flex items-center gap-2 text-white">
            <GraduationCap className="text-blue-500" />
            {isZH ? '全方位投資學院' : 'Investment Academy'}
          </h2>
          <p className="text-xs text-gray-500 mt-1">{isZH ? '從零開始：基本面、籌碼與技術' : 'Zero to Hero: Fundamentals & Technicals'}</p>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
           {curriculum.map((stage, idx) => (
             <div key={idx} className={`relative pl-4 border-l-2 ${activeStage === idx ? 'border-blue-500' : 'border-gray-800'}`}>
                <button 
                  onClick={() => { setActiveStage(idx); setActiveLesson(0); }}
                  className={`flex items-start gap-3 w-full text-left group ${activeStage === idx ? 'opacity-100' : 'opacity-60 hover:opacity-100'}`}
                >
                    <div className={`mt-0.5 p-1.5 rounded-lg ${activeStage === idx ? 'bg-blue-900/50 text-blue-400' : 'bg-gray-800 text-gray-500'}`}>
                        {stage.icon}
                    </div>
                    <div>
                        <h3 className={`font-bold text-sm ${activeStage === idx ? 'text-blue-400' : 'text-gray-300'}`}>
                            {stage.title}
                        </h3>
                        <p className="text-xs text-gray-500">{stage.desc}</p>
                    </div>
                </button>
                {activeStage === idx && (
                    <div className="mt-3 space-y-1">
                        {stage.lessons.map((lesson, lIdx) => (
                            <button
                                key={lIdx}
                                onClick={() => setActiveLesson(lIdx)}
                                className={`w-full flex items-center justify-between text-xs py-2 px-3 rounded-md transition-colors ${activeLesson === lIdx ? 'bg-blue-900/20 text-blue-200' : 'text-gray-400 hover:bg-gray-800'}`}
                            >
                                <span>{lIdx + 1}. {lesson.title}</span>
                                {activeLesson === lIdx && <ChevronRight size={12} />}
                            </button>
                        ))}
                    </div>
                )}
             </div>
           ))}
        </div>
      </div>

      {/* Right Content Area */}
      <div className="w-2/3 flex flex-col relative overflow-hidden">
         {/* Top Banner */}
         <div className="h-32 bg-gradient-to-r from-gray-900 to-gray-800 border-b border-gray-800 p-8 flex items-center justify-between">
            <div>
                <div className="flex items-center gap-2 text-blue-400 mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider">{curriculum[activeStage].title}</span>
                    <span className="text-gray-600">/</span>
                    <span className="text-xs font-bold text-gray-400">Lesson {activeLesson + 1}</span>
                </div>
                <h1 className="text-3xl font-bold text-white">{currentLesson.title}</h1>
            </div>
            <div className="opacity-10 transform scale-150 text-white">
                {curriculum[activeStage].icon}
            </div>
         </div>

         {/* Content Scroll */}
         <div className="flex-1 overflow-y-auto p-8">
            {/* Metaphor Card */}
            <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-6 mb-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5">
                    <Shield size={100} />
                </div>
                <h3 className="text-yellow-500 font-bold text-sm uppercase mb-3 flex items-center gap-2">
                    <Target size={16} />
                    {isZH ? '白話文比喻' : 'Simple Analogy'}
                </h3>
                <p className="text-xl font-medium text-gray-200 leading-relaxed">
                    "{currentLesson.metaphor}"
                </p>
            </div>

            <div className="flex gap-8">
                {/* Text Content */}
                <div className="flex-1">
                    <h3 className="text-gray-400 font-bold text-xs uppercase mb-4">{isZH ? '詳細解說' : 'Explanation'}</h3>
                    <p className="text-gray-300 leading-8 whitespace-pre-line text-lg">
                        {currentLesson.content}
                    </p>
                </div>

                {/* Visual Aid */}
                <div className="w-64 shrink-0">
                    <h3 className="text-gray-400 font-bold text-xs uppercase mb-4 text-center">{isZH ? '圖解' : 'Visual'}</h3>
                    <div className="bg-gray-900 rounded-xl border border-gray-800 p-4 shadow-inner min-h-[160px] flex items-center justify-center">
                        {renderVisual(currentLesson.visual)}
                    </div>
                </div>
            </div>
         </div>

         {/* Footer Nav */}
         <div className="p-6 border-t border-gray-800 flex justify-end gap-4 bg-gray-900/80 backdrop-blur">
             <button 
                onClick={() => {
                   if (activeLesson < curriculum[activeStage].lessons.length - 1) {
                       setActiveLesson(prev => prev + 1);
                   } else if (activeStage < curriculum.length - 1) {
                       setActiveStage(prev => prev + 1);
                       setActiveLesson(0);
                   }
                }}
                className="flex items-center gap-2 text-gray-300 hover:text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors"
             >
                {isZH ? '下一課' : 'Next Lesson'}
                <ArrowRight size={16} />
             </button>
         </div>
      </div>
    </div>
  );
};

// Add missing icon import manually if simple auto-import isn't enough, 
// though lucide-react handles this well.
import { Briefcase } from 'lucide-react';