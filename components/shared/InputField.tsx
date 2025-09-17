
import React from 'react';
import InfoTooltip from './InfoTooltip';

interface InputFieldProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  unit: string;
  placeholder?: string;
  tooltip?: string;
}

const InputField: React.FC<InputFieldProps> = ({ label, value, onChange, unit, placeholder, tooltip }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const numValue = parseFloat(e.target.value);
    onChange(isNaN(numValue) ? 0 : numValue);
  };

  return (
    <div className="mb-4">
      <label className="flex items-center text-md font-medium text-gray-700 mb-2">
        {label}
        {tooltip && <InfoTooltip text={tooltip} />}
      </label>
      <div className="relative">
        <input
          type="number"
          value={value === 0 ? '' : value}
          onChange={handleChange}
          placeholder={placeholder || "0"}
          className="w-full pl-16 pr-4 py-3 bg-gray-100 border-2 border-transparent focus:bg-white focus:border-teal-500 focus:ring-0 rounded-lg transition-colors"
        />
        <div className="absolute inset-y-0 left-0 flex items-center px-4 bg-gray-200 text-gray-600 rounded-l-lg">
          {unit}
        </div>
      </div>
    </div>
  );
};

export default InputField;
