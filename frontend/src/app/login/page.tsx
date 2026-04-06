'use client';

import React from 'react';
import { LogIn, ServerCog } from 'lucide-react';

export default function LoginPage() {
  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

  const handleGiteaLogin = () => {
    // Redirects browser to backend Gitea auth route
    window.location.href = `${API_URL}/auth/gitea`;
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 to-blue-50 dark:from-slate-900 dark:to-slate-800 p-4 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-primary/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-secondary/20 rounded-full blur-3xl pointer-events-none" />
      
      <div className="glass-panel max-w-md w-full rounded-2xl p-8 space-y-8 relative z-10 animate-fade-in-up">
        <div className="text-center space-y-2">
          <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 ring-1 ring-primary/20 shadow-inner">
            <ServerCog className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">PDAM System</h1>
          <p className="text-slate-500 dark:text-slate-400">
            Deployment & Code Management Portal
          </p>
        </div>

        <div className="space-y-6">
          <button
            onClick={handleGiteaLogin}
            className="w-full flex items-center justify-center space-x-2 bg-foreground text-background hover:bg-foreground/90 py-3.5 px-4 rounded-xl font-medium transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-foreground"
          >
            <LogIn className="w-5 h-5 group-hover:animate-pulse" />
            <span>Sign in with App Gitea</span>
          </button>
          
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 text-slate-500 bg-surface/50 backdrop-blur-md rounded-full">
                Secure authentication
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
