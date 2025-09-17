
import React from 'react';
import ZakatCalculator from './components/ZakatCalculator';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-teal-700">حاسبة الزكاة الشاملة</h1>
          <p className="mt-4 text-lg text-gray-600">
            أداة سهلة لحساب زكاتك بدقة وفق أحكام الشريعة الإسلامية
          </p>
        </header>
        <main>
          <ZakatCalculator />
        </main>
        <footer className="text-center mt-12 text-sm text-gray-500">
          <p>
            تم التطوير بحب لمساعدة المسلمين على أداء فريضتهم.
          </p>
          <p className="mt-1">
            نسأل الله القبول.
          </p>
        </footer>
      </div>
    </div>
  );
};

export default App;
