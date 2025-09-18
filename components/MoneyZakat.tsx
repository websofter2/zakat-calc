import React, { useState, useMemo } from 'react';
import InputField from './shared/InputField';
import ResultCard from './shared/ResultCard';
import { ZAKAT_RATE } from '../constants';

interface MoneyZakatProps {
  nisab: number;
}

const MoneyZakat: React.FC<MoneyZakatProps> = ({ nisab }) => {
  const [cash, setCash] = useState(0);
  const [bankBalance, setBankBalance] = useState(0);
  const [investments, setInvestments] = useState(0);
  const [otherAssets, setOtherAssets] = useState(0);
  const [debts, setDebts] = useState(0);

  const { totalAssets, zakatableAmount, zakatAmount, isNisabMet } = useMemo(() => {
    const total = cash + bankBalance + investments + otherAssets;
    const zakatable = total - debts;
    const isMet = zakatable >= nisab;
    const zakat = isMet ? zakatable * ZAKAT_RATE : 0;

    return {
      totalAssets: total,
      zakatableAmount: zakatable > 0 ? zakatable : 0,
      zakatAmount: zakat,
      isNisabMet: isMet,
    };
  }, [cash, bankBalance, investments, otherAssets, debts, nisab]);

  const showInitialMessage = cash === 0 && bankBalance === 0 && investments === 0 && otherAssets === 0 && debts === 0;

  return (
    <div>
      <h3 className="text-xl font-semibold text-gray-800 mb-4 border-b-2 border-teal-500 pb-2">حساب زكاة المال</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
        <InputField label="السيولة النقدية" value={cash} onChange={setCash} unit="جنيه" tooltip="النقد الذي بحوزتك." />
        <InputField label="الأرصدة البنكية" value={bankBalance} onChange={setBankBalance} unit="جنيه" />
        <InputField label="قيمة الاستثمارات" value={investments} onChange={setInvestments} unit="جنيه" tooltip="القيمة السوقية للأسهم والصناديق الاستثمارية وغيرها." />
        <InputField label="أصول أخرى" value={otherAssets} onChange={setOtherAssets} unit="جنيه" tooltip="مثل الودائع والديون التي لك على الآخرين." />
        <InputField label="الديون التي عليك" value={debts} onChange={setDebts} unit="جنيه" tooltip="الديون التي يجب سدادها خلال العام." />
      </div>
      
      <div className="mt-6 p-4 bg-gray-100 rounded-lg">
        <div className="flex justify-between items-center text-lg font-bold">
            <span className="text-gray-600">إجمالي المبلغ الخاضع للزكاة:</span>
            <span className="text-teal-700">{zakatableAmount.toLocaleString('ar-EG')} جنيه</span>
        </div>
      </div>

      <ResultCard
        title="مبلغ الزكاة الواجب إخراجه"
        amount={zakatAmount}
        unit="جنيه"
        isNisabMet={isNisabMet}
        nisabAmount={`${nisab.toLocaleString('ar-EG')} جنيه`}
        showInitialMessage={showInitialMessage}
      />
    </div>
  );
};

export default MoneyZakat;