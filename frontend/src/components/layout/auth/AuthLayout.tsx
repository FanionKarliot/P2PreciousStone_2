import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { HiArrowLeft } from 'react-icons/hi';
import Bubble from '../Bubble';

type AuthLayoutProps = {
  children?: React.ReactNode;
  icon?: React.ElementType;
  title?: string;
  text?: string;
};

function AuthLayout({ children, icon, title, text }: AuthLayoutProps) {
  const Icon = icon;

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-bg text-default overflow-hidden">
      <Bubble />
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(15,82,186,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(15,82,186,0.05)_1px,transparent_1px)] bg-size-[50px_50px]"></div>

      {/* Back Button */}
      <NavLink
        to="/"
        className="fixed top-6 left-6 z-50 flex items-center space-x-2 px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-xl hover:bg-white/20 transition-all duration-300 group shadow-lg"
      >
        <HiArrowLeft className="text-xl transform group-hover:-translate-x-1 transition-transform duration-300" />
        <span className="font-medium">Retour</span>
      </NavLink>

      {/* Main Content - Glassmorphism Card */}
      <div className="relative z-10 w-full max-w-md px-4 animate-fade-in">
        {/* Decorative Elements */}
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/20 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-accent/20 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1s' }}></div>

        {/* Glass Card */}
        <div className="relative backdrop-blur-2xl bg-white/5 border border-white/10 rounded-3xl p-8 shadow-2xl overflow-hidden">
          {/* Subtle gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none"></div>
          
          {/* Animated border glow */}
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-primary via-accent to-primary-light opacity-20 blur-xl animate-pulse"></div>

          {/* Content */}
          <div className="relative z-10">
            {/* Icon */}
            {Icon && (
              <div className="flex justify-center mb-6 animate-scale-in">
                <div className="relative p-4 bg-gradient-to-br from-primary/20 to-accent/20 backdrop-blur-sm rounded-2xl border border-white/20 shadow-lg">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-accent/30 rounded-2xl blur-md"></div>
                  <Icon className="relative w-12 h-12 text-primary" />
                </div>
              </div>
            )}

            {/* Title */}
            {title && (
              <h2 className="text-3xl font-bold text-center text-accent mb-3 text-royalSerif animate-slide-up">
                {title}
              </h2>
            )}

            {/* Subtitle */}
            {text && (
              <p className="text-center text-secondary text-sm mb-8 animate-slide-up" style={{ animationDelay: '0.1s' }}>
                {text}
              </p>
            )}

            {/* Divider */}
            {(title || text) && (
              <div className="relative mb-8">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-white/10"></div>
                </div>
                <div className="relative flex justify-center">
                  <span className="px-4 bg-transparent text-secondary/50 text-xs">•••</span>
                </div>
              </div>
            )}

            {/* Children Content */}
            <div className="space-y-5 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              {children}
            </div>
          </div>

          {/* Bottom shine effect */}
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
        </div>

        {/* Floating particles around card */}
        <div className="absolute -top-2 -left-2 w-2 h-2 bg-primary rounded-full animate-ping"></div>
        <div className="absolute -top-2 -right-2 w-2 h-2 bg-accent rounded-full animate-ping" style={{ animationDelay: '0.5s' }}></div>
        <div className="absolute -bottom-2 -left-2 w-2 h-2 bg-primary-light rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
        <div className="absolute -bottom-2 -right-2 w-2 h-2 bg-accent rounded-full animate-ping" style={{ animationDelay: '1.5s' }}></div>
      </div>
    </div>
  );
}

export default AuthLayout;
