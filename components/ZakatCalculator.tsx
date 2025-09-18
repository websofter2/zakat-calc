import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { ZakatType } from '../types';
import { GOLD_NISAB_GRAMS, SILVER_NISAB_GRAMS } from '../constants';
import MoneyZakat from './MoneyZakat';
import PreciousMetalsZakat from './PreciousMetalsZakat';
import TradeGoodsZakat from './TradeGoodsZakat';
import AgricultureZakat from './AgricultureZakat';
import InfoTooltip from './shared/InfoTooltip';
import { GoogleGenAI, Type } from '@google/genai';

const RefreshIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 ${className}`} viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 110 2H4a1 1 0 01-1-1V4a1 1 0 011-1zm10 8a1 1 0 011-1h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 111.885-.666A5.002 5.002 0 0014.001 13H11a1 1 0 01-1-1z" clipRule="evenodd" />
    </svg>
);


const ZakatCalculator: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ZakatType>(ZakatType.Money);
  const [goldPricePerGram, setGoldPricePerGram] = useState(4000);
  const [silverPricePerGram, setSilverPricePerGram] = useState(50);
  const [nisabBasis, setNisabBasis] = useState<'gold' | 'silver'>('gold');

  const [isLoadingPrices, setIsLoadingPrices] = useState(false);
  const [priceError, setPriceError] = useState<string | null>(null);

  const fetchMetalPrices = useCallback(async () => {
    setIsLoadingPrices(true);
    setPriceError(null);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: "ما هو سعر السوق الحالي لجرام واحد من الذهب عيار 24 وجرام واحد من الفضة النقية بالجنيه المصري؟ قدم الإجابة بصيغة JSON تحتوي على goldPrice و silverPrice كأرقام.",
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              goldPrice: { type: Type.NUMBER, description: "Current market price for 1 gram of 24k gold in EGP." },
              silverPrice: { type: Type.NUMBER, description: "Current market price for 1 gram of pure silver in EGP." },
            },
            required: ["goldPrice", "silverPrice"],
          },
        },
      });

      const jsonStr = response.text.trim();
      const prices = JSON.parse(jsonStr);

      if (prices.goldPrice && typeof prices.goldPrice === 'number') {
        setGoldPricePerGram(Math.round(prices.goldPrice));
      }
      if (prices.silverPrice && typeof prices.silverPrice === 'number') {
        setSilverPricePerGram(Math.round(prices.silverPrice));
      }
    } catch (error) {
      console.error("Error fetching metal prices:", error);
      setPriceError("فشل في جلب الأسعار. يمكنك إدخالها يدوياً.");
    } finally {
      setIsLoadingPrices(false);
    }
  }, []);

  useEffect(() => {
    fetchMetalPrices();
  }, [fetchMetalPrices]);


  const goldNisabValue = goldPricePerGram * GOLD_NISAB_GRAMS;
  const silverNisabValue = silverPricePerGram * SILVER_NISAB_GRAMS;

  const nisab = useMemo(() => {
    if (nisabBasis === 'silver') {
      return silverNisabValue;
    }
    return goldNisabValue;
  }, [goldNisabValue, silverNisabValue, nisabBasis]);

  const renderCalculator = () => {
    switch (activeTab) {
      case ZakatType.Money:
        return <MoneyZakat nisab={nisab} />;
      case ZakatType.PreciousMetals:
        return <PreciousMetalsZakat goldPricePerGram={goldPricePerGram} silverPricePerGram={silverPricePerGram} />;
      case ZakatType.TradeGoods:
        return <TradeGoodsZakat nisab={nisab} />;
      case ZakatType.Agriculture:
        return <AgricultureZakat />;
      default:
        return null;
    }
  };
  
  const TabButton: React.FC<{ type: ZakatType; label: string }> = ({ type, label }) => (
    <button
      onClick={() => setActiveTab(type)}
      className={`-mb-px flex-1 border-b-2 py-3 px-2 text-center font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 ${
        activeTab === type
          ? 'border-teal-600 text-teal-700'
          : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="bg-white rounded-xl shadow-2xl shadow-gray-200">
        <div className="p-6 bg-teal-700 text-white rounded-t-xl">
             <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold">إعدادات النصاب والأسعار</h2>
                <button 
                    onClick={fetchMetalPrices} 
                    disabled={isLoadingPrices} 
                    className="flex items-center space-x-2 space-x-reverse px-4 py-2 bg-teal-600 hover:bg-teal-500 rounded-lg transition-colors disabled:bg-teal-800 disabled:cursor-not-allowed"
                >
                    <RefreshIcon className={isLoadingPrices ? 'animate-spin' : ''} />
                    <span>{isLoadingPrices ? 'جاري التحديث...' : 'تحديث الأسعار'}</span>
                </button>
            </div>
            {priceError && <p className="text-red-300 bg-red-900/50 text-center p-2 rounded-lg mb-4">{priceError}</p>}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div>
                    <label className="block text-lg font-medium mb-2">
                        سعر جرام الذهب (عيار 24)
                    </label>
                    <div className="relative">
                        <input
                            type="number"
                            value={goldPricePerGram === 0 ? '' : goldPricePerGram}
                            onChange={(e) => setGoldPricePerGram(parseFloat(e.target.value) || 0)}
                            placeholder="4000"
                            disabled={isLoadingPrices}
                            className={`w-full pl-16 pr-4 py-3 bg-teal-600 border-2 border-teal-500 focus:bg-teal-500 focus:border-teal-300 focus:ring-0 rounded-lg transition-colors placeholder-teal-300 disabled:opacity-70 ${isLoadingPrices ? 'animate-pulse' : ''}`}
                        />
                        <div className="absolute inset-y-0 left-0 flex items-center px-4 bg-teal-800 text-teal-200 rounded-l-lg">جنيه</div>
                    </div>
                </div>
                <div>
                    <label className="block text-lg font-medium mb-2">
                        سعر جرام الفضة (نقية 999)
                    </label>
                    <div className="relative">
                        <input
                            type="number"
                            value={silverPricePerGram === 0 ? '' : silverPricePerGram}
                            onChange={(e) => setSilverPricePerGram(parseFloat(e.target.value) || 0)}
                            placeholder="50"
                             disabled={isLoadingPrices}
                            className={`w-full pl-16 pr-4 py-3 bg-teal-600 border-2 border-teal-500 focus:bg-teal-500 focus:border-teal-300 focus:ring-0 rounded-lg transition-colors placeholder-teal-300 disabled:opacity-70 ${isLoadingPrices ? 'animate-pulse' : ''}`}
                        />
                        <div className="absolute inset-y-0 left-0 flex items-center px-4 bg-teal-800 text-teal-200 rounded-l-lg">جنيه</div>
                    </div>
                </div>
            </div>
             <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2 text-center bg-teal-800 p-2 rounded-lg">
                <div>
                    <p className="text-sm text-teal-300">نصاب الذهب: {GOLD_NISAB_GRAMS} جرام</p>
                    <p className="font-bold text-lg">{goldNisabValue.toLocaleString('ar-EG')} جنيه</p>
                </div>
                <div className="border-r border-teal-700">
                    <p className="text-sm text-teal-300">نصاب الفضة: {SILVER_NISAB_GRAMS} جرام</p>
                    <p className="font-bold text-lg">{silverNisabValue.toLocaleString('ar-EG')} جنيه</p>
                </div>
            </div>
            <div className="mt-5">
                <label className="flex items-center text-lg font-medium mb-2">
                    أساس حساب النصاب للمال والتجارة
                    <InfoTooltip text="يمكن حساب النصاب بناءً على قيمة 85 جرام ذهب أو 595 جرام فضة. بعض العلماء يرجحون استخدام نصاب الفضة لأنه أحوط للفقير." />
                </label>
                 <div className="flex space-x-2 space-x-reverse bg-teal-800 p-1 rounded-lg">
                    <button onClick={() => setNisabBasis('gold')} className={`w-full py-2 rounded-md transition-colors font-semibold ${nisabBasis === 'gold' ? 'bg-teal-500 text-white' : 'bg-transparent text-teal-200 hover:bg-teal-700'}`}>الذهب</button>
                    <button onClick={() => setNisabBasis('silver')} className={`w-full py-2 rounded-md transition-colors font-semibold ${nisabBasis === 'silver' ? 'bg-teal-500 text-white' : 'bg-transparent text-teal-200 hover:bg-teal-700'}`}>الفضة</button>
                </div>
            </div>
             <p className="text-center mt-4 text-teal-200 text-md">
                النصاب المعتمد حالياً: <span className="font-bold text-lg">{nisab.toLocaleString('ar-EG')}</span> جنيه مصري
            </p>
        </div>

      <nav className="flex border-b border-gray-200">
        <TabButton type={ZakatType.Money} label="زكاة المال" />
        <TabButton type={ZakatType.PreciousMetals} label="الذهب والفضة" />
        <TabButton type={ZakatType.TradeGoods} label="عروض التجارة" />
        <TabButton type={ZakatType.Agriculture} label="الزروع والثمار" />
      </nav>
      <div className="p-6 md:p-8">
        {renderCalculator()}
      </div>
    </div>
  );
};

export default ZakatCalculator;