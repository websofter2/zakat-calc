
import React, { useState, useMemo } from 'react';
import InputField from './shared/InputField';
import ResultCard from './shared/ResultCard';
import { GOLD_NISAB_GRAMS, SILVER_NISAB_GRAMS, ZAKAT_RATE } from '../constants';

interface PreciousMetalsZakatProps {
    goldPricePerGram: number;
}

const PreciousMetalsZakat: React.FC<PreciousMetalsZakatProps> = ({ goldPricePerGram }) => {
  const [goldWeight, setGoldWeight] = useState(0);
  const [silverWeight, setSilverWeight] = useState(0);
  const [silverPricePerGram, setSilverPricePerGram] = useState(0);

  const { goldZakat, isGoldNisabMet, silverZakat, isSilverNisabMet } = useMemo(() => {
    const isGoldMet = goldWeight >= GOLD_NISAB_GRAMS;
    const goldValue = goldWeight * goldPricePerGram;
    const goldZ = isGoldMet ? goldValue * ZAKAT_RATE : 0;

    const isSilverMet = silverWeight >= SILVER_NISAB_GRAMS;
    const silverValue = silverWeight * silverPricePerGram;
    const silverZ = isSilverMet ? silverValue * ZAKAT_RATE : 0;

    return {
      goldZakat: goldZ,
      isGoldNisabMet: isGoldMet,
      silverZakat: silverZ,
      isSilverNisabMet: isSilverMet,
    };
  }, [goldWeight, silverWeight, goldPricePerGram, silverPricePerGram]);

  return (
    <div>
        <h3 className="text-xl font-semibold text-gray-800 mb-4 border-b-2 border-teal-500 pb-2">زكاة الذهب والفضة</h3>
        
        <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg mb-6">
            <h4 className="font-bold text-yellow-800">زكاة الذهب</h4>
            <InputField label="وزن الذهب الخالص (عيار 24)" value={goldWeight} onChange={setGoldWeight} unit="جرام" tooltip={`نصاب الذهب هو ${GOLD_NISAB_GRAMS} جرام.`} />
             <ResultCard
                title="زكاة الذهب"
                amount={goldZakat}
                unit="ريال"
                isNisabMet={isGoldNisabMet}
                nisabMessage={`لم يبلغ الذهب نصاب (${GOLD_NISAB_GRAMS} جرام).`}
             />
        </div>

        <div className="p-4 bg-gray-100 border border-gray-200 rounded-lg">
            <h4 className="font-bold text-gray-800">زكاة الفضة</h4>
            <InputField label="سعر جرام الفضة اليوم" value={silverPricePerGram} onChange={setSilverPricePerGram} unit="ريال" />
            <InputField label="وزن الفضة الخالصة" value={silverWeight} onChange={setSilverWeight} unit="جرام" tooltip={`نصاب الفضة هو ${SILVER_NISAB_GRAMS} جرام.`} />
             <ResultCard
                title="زكاة الفضة"
                amount={silverZakat}
                unit="ريال"
                isNisabMet={isSilverNisabMet}
                nisabMessage={`لم تبلغ الفضة نصاب (${SILVER_NISAB_GRAMS} جرام).`}
             />
        </div>
    </div>
  );
};

export default PreciousMetalsZakat;
