import React, { useState, useMemo } from 'react';
import InputField from './shared/InputField';
import ResultCard from './shared/ResultCard';
import { AGRICULTURE_NISAB_KG } from '../constants';

type IrrigationType = 'natural' | 'artificial';

const AgricultureZakat: React.FC = () => {
  const [harvestAmount, setHarvestAmount] = useState(0);
  const [irrigationType, setIrrigationType] = useState<IrrigationType>('natural');

  const { zakatAmount, isNisabMet, zakatRate } = useMemo(() => {
    const isMet = harvestAmount >= AGRICULTURE_NISAB_KG;
    const rate = irrigationType === 'natural' ? 0.10 : 0.05; // 10% or 5%
    const zakat = isMet ? harvestAmount * rate : 0;
    
    return {
      zakatAmount: zakat,
      isNisabMet: isMet,
      zakatRate: rate * 100
    };
  }, [harvestAmount, irrigationType]);

  return (
    <div>
        <h3 className="text-xl font-semibold text-gray-800 mb-4 border-b-2 border-teal-500 pb-2">زكاة الزروع والثمار</h3>
        <InputField
          label="مقدار الحصاد"
          value={harvestAmount}
          onChange={setHarvestAmount}
          unit="كيلوجرام"
          tooltip={`النصاب هو ${AGRICULTURE_NISAB_KG} كيلوجرام.`}
        />

        <div className="mb-6">
            <label className="text-md font-medium text-gray-700 mb-2 block">طريقة الري</label>
            <div className="flex space-x-4 space-x-reverse">
                <button
                    onClick={() => setIrrigationType('natural')}
                    className={`px-6 py-3 rounded-lg font-semibold transition-all w-full ${irrigationType === 'natural' ? 'bg-teal-600 text-white shadow-md' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
                >
                    ري طبيعي (10%)
                    <span className="block text-xs font-normal">بالأمطار أو الأنهار</span>
                </button>
                 <button
                    onClick={() => setIrrigationType('artificial')}
                    className={`px-6 py-3 rounded-lg font-semibold transition-all w-full ${irrigationType === 'artificial' ? 'bg-teal-600 text-white shadow-md' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
                >
                    ري صناعي (5%)
                    <span className="block text-xs font-normal">بآلات وتكلفة</span>
                </button>
            </div>
        </div>
        
        <ResultCard
            title="مقدار الزكاة الواجب إخراجها"
            amount={zakatAmount}
            unit="كيلوجرام"
            isNisabMet={isNisabMet}
            nisabMessage={`لم يبلغ المحصول نصاب (${AGRICULTURE_NISAB_KG} كجم).`}
            showInitialMessage={harvestAmount === 0}
        />
    </div>
  );
};

export default AgricultureZakat;