
import React, { useState, useMemo } from 'react';
import { ZakatType } from '../types';
import { GOLD_NISAB_GRAMS } from '../constants';
import MoneyZakat from './MoneyZakat';
import PreciousMetalsZakat from './PreciousMetalsZakat';
import TradeGoodsZakat from './TradeGoodsZakat';
import AgricultureZakat from './AgricultureZakat';
import InfoTooltip from './shared/InfoTooltip';

const ZakatCalculator: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ZakatType>(ZakatType.Money);
  const [goldPricePerGram, setGoldPricePerGram] = useState(250); // Default placeholder price

  const nisab = useMemo(() => {
    return goldPricePerGram * GOLD_NISAB_GRAMS;
  }, [goldPricePerGram]);

  const renderCalculator = () => {
    switch (activeTab) {
      case ZakatType.Money:
        return <MoneyZakat nisab={nisab} />;
      case ZakatType.PreciousMetals:
        return <PreciousMetalsZakat goldPricePerGram={goldPricePerGram} />;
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
      className={`flex-1 py-3 px-2 text-center font-semibold rounded-t-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 ${
        activeTab === type
          ? 'bg-white text-teal-700 border-b-2 border-teal-600'
          : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="bg-white rounded-xl shadow-2xl shadow-gray-200">
        <div className="p-6 bg-teal-700 text-white rounded-t-xl">
            <label className="flex items-center text-lg font-medium mb-2">
                سعر جرام الذهب اليوم (عيار 24)
                <InfoTooltip text="النصاب هو قيمة 85 جرامًا من الذهب. أدخل السعر الحالي لحساب النصاب بدقة لزكاة المال وعروض التجارة." />
            </label>
            <div className="relative">
                 <input
                    type="number"
                    value={goldPricePerGram === 0 ? '' : goldPricePerGram}
                    onChange={(e) => setGoldPricePerGram(parseFloat(e.target.value) || 0)}
                    placeholder="250"
                    className="w-full pl-16 pr-4 py-3 bg-teal-600 border-2 border-teal-500 focus:bg-teal-500 focus:border-teal-300 focus:ring-0 rounded-lg transition-colors placeholder-teal-300"
                />
                <div className="absolute inset-y-0 left-0 flex items-center px-4 bg-teal-800 text-teal-200 rounded-l-lg">
                ريال
                </div>
            </div>
             <p className="text-center mt-3 text-teal-200 text-md">
                النصاب الحالي: <span className="font-bold">{nisab.toLocaleString('ar-SA')}</span> ريال سعودي
            </p>
        </div>

      <nav className="flex bg-gray-100 p-1">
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
