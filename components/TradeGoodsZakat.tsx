import React, { useState, useMemo } from 'react';
import InputField from './shared/InputField';
import ResultCard from './shared/ResultCard';
import { ZAKAT_RATE } from '../constants';

interface TradeGoodsZakatProps {
  nisab: number;
}

const TradeGoodsZakat: React.FC<TradeGoodsZakatProps> = ({ nisab }) => {
  const [inventoryValue, setInventoryValue] = useState(0);
  const [cash, setCash] = useState(0);
  const [receivables, setReceivables] = useState(0);
  const [payables, setPayables] = useState(0);
  
  const { zakatableAmount, zakatAmount, isNisabMet } = useMemo(() => {
    const totalAssets = inventoryValue + cash + receivables;
    const zakatable = totalAssets - payables;
    const isMet = zakatable >= nisab;
    const zakat = isMet ? zakatable * ZAKAT_RATE : 0;
    
    return {
      zakatableAmount: zakatable > 0 ? zakatable : 0,
      zakatAmount: zakat,
      isNisabMet: isMet,
    };
  }, [inventoryValue, cash, receivables, payables, nisab]);

  const showInitialMessage = inventoryValue === 0 && cash === 0 && receivables === 0 && payables === 0;

  return (
    <div>
      <h3 className="text-xl font-semibold text-gray-800 mb-4 border-b-2 border-teal-500 pb-2">زكاة عروض التجارة</h3>
       <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
        <InputField label="قيمة البضاعة (بسعر البيع)" value={inventoryValue} onChange={setInventoryValue} unit="جنيه" tooltip="تقييم البضاعة المعدة للبيع بقيمتها السوقية الحالية." />
        <InputField label="السيولة النقدية للنشاط" value={cash} onChange={setCash} unit="جنيه" />
        <InputField label="الديون المرجوة التحصيل" value={receivables} onChange={setReceivables} unit="جنيه" tooltip="الديون التي لك على الآخرين وتتوقع تحصيلها." />
        <InputField label="الديون التي على النشاط" value={payables} onChange={setPayables} unit="جنيه" tooltip="الديون المستحقة عليك والمتعلقة بالنشاط التجاري." />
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

export default TradeGoodsZakat;