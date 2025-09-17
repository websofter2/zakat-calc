
import React from 'react';

interface ResultCardProps {
  title: string;
  amount: number;
  unit: string;
  isNisabMet: boolean;
  nisabMessage?: string;
  nisabAmount?: string;
}

const ResultCard: React.FC<ResultCardProps> = ({ title, amount, unit, isNisabMet, nisabMessage, nisabAmount }) => {
  return (
    <div className="bg-teal-600 text-white p-6 rounded-lg shadow-lg mt-6 text-center">
      <h3 className="text-xl font-medium text-teal-100">{title}</h3>
      {isNisabMet ? (
        <p className="text-4xl font-bold my-2">
          {amount.toLocaleString('ar-SA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          <span className="text-2xl font-normal mr-2">{unit}</span>
        </p>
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
