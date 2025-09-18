import React from 'react';

interface ResultCardProps {
  title: string;
  amount: number;
  unit: string;
  isNisabMet: boolean;
  nisabMessage?: string;
  nisabAmount?: string;
  showInitialMessage?: boolean;
}

const ResultCard: React.FC<ResultCardProps> = ({ title, amount, unit, isNisabMet, nisabMessage, nisabAmount, showInitialMessage }) => {
  const formattedAmount = amount.toLocaleString('ar-EG', { maximumFractionDigits: 2 });
  
  return (
    <div className="bg-teal-600 text-white p-6 rounded-lg shadow-lg mt-6 text-center">
      <h3 className="text-xl font-medium text-teal-100">{title}</h3>
      {isNisabMet ? (
        <p className="text-4xl font-bold my-2">
          {formattedAmount}
          <span className="text-2xl font-normal mr-2">{unit}</span>
        </p>
      ) : showInitialMessage ? (
         <>
            <p className="text-2xl font-bold my-2">ابدأ حساب زكاتك</p>
            <p className="text-teal-200">الرجاء إدخال القيم في الحقول أعلاه</p>
          </>
      ) : (
        <>
          <p className="text-2xl font-bold my-2">لا تجب عليك الزكاة</p>
          <p className="text-teal-200">{nisabMessage || 'لم يبلغ المال النصاب'}</p>
          {nisabAmount && <p className="text-teal-200 text-sm mt-1">(النصاب: {nisabAmount})</p>}
        </>
      )}
    </div>
  );
};

export default ResultCard;