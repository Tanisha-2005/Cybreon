"use client";

import React, { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface CyberCardProps {
  title: string;
  icon?: ReactNode;
  children: ReactNode;
  glowColor?: 'primary' | 'secondary' | 'danger' | 'warning';
  className?: string;
  onClick?: () => void;
}

const CyberCard: React.FC<CyberCardProps> = ({ title, icon, children, glowColor = 'primary', className = '', onClick }) => {
  return (
    <motion.div 
      onClick={onClick}
      whileHover={{ y: -2, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 300 }}
      className={`glass-panel p-5 rounded-2xl relative overflow-hidden group ${className} ${onClick ? 'cursor-pointer' : ''}`}
    >
      <div className={`absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[var(--${glowColor})] to-transparent opacity-50`}></div>
      <div className="flex items-center gap-3 mb-4">
        {icon && (
          <div className={`p-2 rounded-lg bg-[rgba(255,255,255,0.05)] border border-[var(--border-color)] text-gray-300 group-hover:text-[var(--${glowColor})] transition-colors`}>
            {icon}
          </div>
        )}
        <h3 className={`text-sm uppercase tracking-widest font-semibold text-gray-300 group-hover:text-white transition-colors`}>
          {title}
        </h3>
      </div>
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
};

export default CyberCard;
