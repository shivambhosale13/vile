'use client';

import React, { useState } from 'react';
import { X, ShieldCheck, Lock, AlertCircle } from 'lucide-react';

interface AdminLoginModalProps {
  onClose: () => void;
  onLoginSuccess: () => void;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({
  onClose,
  onLoginSuccess,
}) => {
  const [passcode, setPasscode] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode.trim() === 'admin123') {
      onLoginSuccess();
      onClose();
    } else {
      setErrorMsg('Invalid admin passcode. (Demo Passcode: admin123)');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#0C1E12] rounded-3xl overflow-hidden border border-[#1C4628] shadow-2xl max-w-sm w-full text-white">
        <div className="bg-[#1E5631] px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-300" />
            <h3 className="font-serif-heading font-bold text-base text-white">Resort Admin Portal</h3>
          </div>
          <button onClick={onClose} className="text-white hover:text-emerald-200">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div className="text-center space-y-1">
            <div className="w-12 h-12 rounded-full bg-[#122D1C] border border-[#1C4628] text-emerald-400 flex items-center justify-center mx-auto">
              <Lock className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-sm text-white">Security Verification</h4>
            <p className="text-[11px] text-slate-400">Enter PIN passcode to manage reservations</p>
          </div>

          <div className="space-y-1">
            <input
              type="password"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder="Enter passcode (Demo: admin123)"
              className="w-full bg-[#122D1C] text-white text-xs p-3.5 rounded-xl border border-[#1C4628] focus:border-[#1E5631] focus:outline-none text-center font-bold tracking-widest"
              autoFocus
            />
          </div>

          {errorMsg && (
            <div className="flex items-center gap-1.5 text-xs text-red-400 bg-red-950/30 p-2.5 rounded-xl border border-red-800/40">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <button type="submit" className="btn-[#1E5631] w-full py-3.5 text-xs font-bold rounded-xl">
            Authenticate & Open Portal
          </button>
        </form>
      </div>
    </div>
  );
};
