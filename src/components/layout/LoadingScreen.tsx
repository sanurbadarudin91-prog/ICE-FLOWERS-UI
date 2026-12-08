import React from 'react';
import Image from 'next/image';
import logo from '../../assets/ice-flowers-logo.svg';

export const LoadingScreen = () => {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-slate-950 z-50">
      <div className="animate-pulse flex flex-col items-center">
        <Image src={logo} alt="ICE-FLOWERS Logo" width={80} height={80} className="mb-4" />
        <div className="text-cyan-400 font-mono tracking-widest text-sm uppercase">Initializing System...</div>
      </div>
    </div>
  );
};
