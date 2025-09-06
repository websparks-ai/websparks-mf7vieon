import React from 'react';

const TrustIndicators: React.FC = () => {
  return (
    <div className="mt-8 pt-6 border-t border-secondary-100">
      <div className="flex items-center justify-center space-x-6 text-sm text-secondary-500">
        <div className="flex items-center">
          <i className="bi bi-shield-check text-primary-500 mr-2"></i>
          <span>We respect your privacy</span>
        </div>
        <div className="flex items-center">
          <i className="bi bi-envelope-check text-primary-500 mr-2"></i>
          <span>No spam, ever</span>
        </div>
      </div>
      
      <div className="mt-4 text-center">
        <p className="text-xs text-secondary-400">
          Join 10,000+ subscribers who trust our content
        </p>
      </div>
      
      <div className="mt-6 text-center">
        <p className="text-xs text-secondary-400 font-medium">
          Powered by Websparks AI
        </p>
      </div>
    </div>
  );
};

export default TrustIndicators;
