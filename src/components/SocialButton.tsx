import React from 'react';

interface SocialButtonProps {
  icon: string;
  provider: string;
  onClick: () => void;
}

const SocialButton: React.FC<SocialButtonProps> = ({ icon, provider, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="flex items-center justify-center w-full px-4 py-3 bg-white border border-secondary-200 rounded-xl hover:border-primary-300 hover:shadow-md transition-all duration-300 group"
      aria-label={`Sign up with ${provider}`}
    >
      <i className={`${icon} text-xl text-secondary-600 group-hover:text-primary-600 transition-colors duration-300`}></i>
      <span className="ml-3 text-secondary-700 font-medium group-hover:text-primary-700 transition-colors duration-300">
        Continue with {provider}
      </span>
    </button>
  );
};

export default SocialButton;
