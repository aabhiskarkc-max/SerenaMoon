
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User } from '../types';

const AuthPage: React.FC<{ setUser: (u: User | null) => void }> = ({ setUser }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [step, setStep] = useState<'form' | 'verify'>('form');
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const navigate = useNavigate();

  const handleInitialSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLogin) {
      completeAuth();
    } else {
      // Simulate sending a verification email
      setStep('verify');
    }
  };

  const handleVerifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsVerifying(true);
    
    // Simulate API delay for verification
    setTimeout(() => {
      setIsVerifying(false);
      if (verificationCode === '123456') { // Mock valid code
        completeAuth();
      } else {
        alert("The reflection did not match. (Try code: 123456)");
      }
    }, 1500);
  };

  const completeAuth = () => {
    const mockUser: User = {
      id: 'usr_' + Math.random().toString(36).substr(2, 9),
      username: username || email.split('@')[0],
      isSubscriber: false,
      purchasedItems: []
    };
    setUser(mockUser);
    navigate('/feed');
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 flex items-center justify-center relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-slate-800/10 rounded-full blur-[120px]"></div>
      </div>

      <div className="relative z-10 w-full max-w-lg">
        <div className="text-center mb-16">
          <span className="text-[10px] tracking-widest-plus uppercase text-slate-500 block mb-6">Identity Verification</span>
          <h2 className="text-6xl serif italic text-slate-100">
            {step === 'verify' ? 'Confirm Email' : isLogin ? 'Welcome Back' : 'Join the Tide'}
          </h2>
        </div>

        <div className="bg-[#050b14]/40 backdrop-blur-3xl border border-white/5 p-12 shadow-2xl">
          {step === 'form' ? (
            <form onSubmit={handleInitialSubmit} className="space-y-8">
              {!isLogin && (
                <div className="space-y-2">
                  <label className="text-[9px] tracking-widest uppercase text-slate-500 ml-1">Username</label>
                  <input 
                    type="text" 
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                    className="w-full bg-white/5 border border-white/10 p-4 text-slate-200 focus:outline-none focus:border-white/30 transition-all font-light text-sm"
                    placeholder="Ex. Moongazer_01"
                  />
                </div>
              )}
              
              <div className="space-y-2">
                <label className="text-[9px] tracking-widest uppercase text-slate-500 ml-1">Email Address</label>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full bg-white/5 border border-white/10 p-4 text-slate-200 focus:outline-none focus:border-white/30 transition-all font-light text-sm"
                  placeholder="name@ocean.com"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[9px] tracking-widest uppercase text-slate-500 ml-1">Secret Key</label>
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full bg-white/5 border border-white/10 p-4 text-slate-200 focus:outline-none focus:border-white/30 transition-all font-light text-sm"
                  placeholder="••••••••"
                />
              </div>

              <button 
                type="submit"
                className="w-full bg-white text-black py-5 uppercase text-[10px] tracking-[0.5em] font-bold hover:bg-slate-200 transition-all moon-glow mt-4"
              >
                {isLogin ? 'Authenticate' : 'Send Verification'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifySubmit} className="space-y-8 animate-in fade-in duration-1000">
              <div className="text-center space-y-4 mb-8">
                <p className="text-xs text-slate-400 font-light leading-relaxed italic fine-serif">
                  A verification code has been sent to <span className="text-slate-200">{email}</span>. Please enter the 6-digit code below.
                </p>
              </div>

              <div className="space-y-2">
                <label className="text-[9px] tracking-widest uppercase text-slate-500 ml-1 text-center block">Verification Code</label>
                <input 
                  type="text" 
                  maxLength={6}
                  value={verificationCode}
                  onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, ''))}
                  required
                  className="w-full bg-white/5 border border-white/10 p-4 text-slate-200 focus:outline-none focus:border-white/30 transition-all font-light text-2xl tracking-[1em] text-center"
                  placeholder="000000"
                />
              </div>

              <button 
                type="submit"
                disabled={isVerifying}
                className="w-full bg-white text-black py-5 uppercase text-[10px] tracking-[0.5em] font-bold hover:bg-slate-200 transition-all moon-glow mt-4 disabled:opacity-50"
              >
                {isVerifying ? 'Verifying...' : 'Complete Registration'}
              </button>

              <button 
                type="button"
                onClick={() => setStep('form')}
                className="w-full text-[9px] tracking-widest uppercase text-slate-600 hover:text-slate-400 transition-colors"
              >
                Back to details
              </button>
            </form>
          )}
        </div>

        {step === 'form' && (
          <div className="mt-12 text-center">
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="text-[10px] tracking-widest uppercase text-slate-500 hover:text-slate-200 transition-colors"
            >
              {isLogin ? "Don't have an identity? Create one" : "Already have an identity? Enter here"}
            </button>
          </div>
        )}

        <div className="mt-20 text-center opacity-30">
          <p className="text-[9px] tracking-[0.3em] uppercase text-slate-500 font-light leading-relaxed italic fine-serif">
            "We do not collect data. We only facilitate the gaze."
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
