import React from 'react';

const FloatingElements: React.FC = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Floating circles */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-primary-200 rounded-full opacity-20 animate-float"></div>
      <div className="absolute top-40 right-16 w-12 h-12 bg-accent-300 rounded-full opacity-30 animate-float" style={{ animationDelay: '1s' }}></div>
      <div className="absolute bottom-32 left-20 w-16 h-16 bg-primary-300 rounded-full opacity-25 animate-float" style={{ animationDelay: '2s' }}></div>
      <div className="absolute bottom-20 right-10 w-8 h-8 bg-accent-400 rounded-full opacity-40 animate-float" style={{ animationDelay: '0.5s' }}></div>
      
      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-gradient-to-br from-primary-200 to-primary-300 rounded-full opacity-10 blur-xl animate-float" style={{ animationDelay: '1.5s' }}></div>
      <div className="absolute bottom-1/3 right-1/3 w-24 h-24 bg-gradient-to-br from-accent-200 to-accent-300 rounded-full opacity-15 blur-lg animate-float" style={{ animationDelay: '3s' }}></div>
    </div>
  );
};

export default FloatingElements;
