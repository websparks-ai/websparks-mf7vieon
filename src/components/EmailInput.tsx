import React, { useState } from 'react';

interface EmailInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
}

const EmailInput: React.FC<EmailInputProps> = ({ value, onChange, onSubmit }) => {
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="relative">
        <input
          type="email"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="Enter your email address"
          className={`w-full px-4 py-4 bg-white border-2 rounded-xl text-secondary-900 placeholder-secondary-400 transition-all duration-300 focus:outline-none ${
            isFocused ? 'border-primary-400 shadow-lg shadow-primary-100' : 'border-secondary-200 hover:border-secondary-300'
          }`}
          required
        />
        <div className={`absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-primary-400 to-primary-600 transition-all duration-300 ${
          isFocused ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
        }`}></div>
      </div>
      
      <button
        type="submit"
        className="w-full px-6 py-4 bg-gradient-to-r from-primary-600 to-primary-700 text-white font-semibold rounded-xl hover:from-primary-700 hover:to-primary-800 transform hover:scale-[1.02] transition-all duration-300 shadow-lg hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-primary-200"
      >
        <span className="flex items-center justify-center">
          Subscribe Now
          <i className="bi bi-arrow-right ml-2 text-lg"></i>
        </span>
      </button>
    </form>
  );
};

export default EmailInput;
