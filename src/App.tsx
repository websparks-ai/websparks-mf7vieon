import React, { useState } from 'react';
import SocialButton from './components/SocialButton';
import EmailInput from './components/EmailInput';
import TrustIndicators from './components/TrustIndicators';
import FloatingElements from './components/FloatingElements';

function App() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleEmailSubmit = () => {
    if (email) {
      setIsSubmitted(true);
      // Here you would typically send the email to your backend
      console.log('Email submitted:', email);
      
      // Reset after 3 seconds for demo purposes
      window.setTimeout(() => {
        setIsSubmitted(false);
        setEmail('');
      }, 3000);
    }
  };

  const handleSocialSignup = (provider: string) => {
    console.log(`Social signup with ${provider}`);
    // Here you would integrate with social auth providers
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-100 flex items-center justify-center p-4 relative">
      <FloatingElements />
      
      <div className="w-full max-w-md relative z-10">
        {/* Main Card */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl shadow-primary-100/50 p-8 border border-white/20 animate-slide-up">
          {/* Logo/Brand */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl mb-4 shadow-lg">
              <i className="bi bi-envelope-heart text-2xl text-white"></i>
            </div>
            <h1 className="text-2xl font-bold text-secondary-900 mb-2">
              Subscribe to Our Newsletter
            </h1>
            <p className="text-secondary-600 leading-relaxed">
              Get the latest insights, tips, and exclusive content delivered straight to your inbox every week.
            </p>
          </div>

          {isSubmitted ? (
            <div className="text-center py-8 animate-fade-in">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                <i className="bi bi-check-circle-fill text-2xl text-green-600"></i>
              </div>
              <h3 className="text-xl font-semibold text-secondary-900 mb-2">
                Thank you for subscribing!
              </h3>
              <p className="text-secondary-600">
                Check your email for a confirmation message.
              </p>
            </div>
          ) : (
            <>
              {/* Social Signup Options */}
              <div className="space-y-3 mb-6">
                <SocialButton
                  icon="bi bi-google"
                  provider="Google"
                  onClick={() => handleSocialSignup('Google')}
                />
                <SocialButton
                  icon="bi bi-github"
                  provider="GitHub"
                  onClick={() => handleSocialSignup('GitHub')}
                />
              </div>

              {/* Divider */}
              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-secondary-200"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white text-secondary-500 font-medium">
                    Or continue with email
                  </span>
                </div>
              </div>

              {/* Email Signup */}
              <EmailInput
                value={email}
                onChange={setEmail}
                onSubmit={handleEmailSubmit}
              />
            </>
          )}

          {/* Additional Links */}
          <div className="mt-6 flex justify-center space-x-6 text-sm">
            <a href="#" className="text-secondary-500 hover:text-primary-600 transition-colors duration-300">
              Terms
            </a>
            <a href="#" className="text-secondary-500 hover:text-primary-600 transition-colors duration-300">
              Privacy
            </a>
            <a href="#" className="text-secondary-500 hover:text-primary-600 transition-colors duration-300">
              Help
            </a>
          </div>

          {/* Trust Indicators */}
          <TrustIndicators />
        </div>

        {/* Additional Info Card */}
        <div className="mt-6 bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-white/20 animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-semibold text-secondary-900 mb-1">
                What you will get:
              </h4>
              <ul className="text-sm text-secondary-600 space-y-1">
                <li className="flex items-center">
                  <i className="bi bi-check2 text-primary-500 mr-2"></i>
                  Weekly industry insights
                </li>
                <li className="flex items-center">
                  <i className="bi bi-check2 text-primary-500 mr-2"></i>
                  Exclusive tips and tutorials
                </li>
                <li className="flex items-center">
                  <i className="bi bi-check2 text-primary-500 mr-2"></i>
                  Early access to new features
                </li>
              </ul>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-primary-600">10K+</div>
              <div className="text-xs text-secondary-500">Subscribers</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
