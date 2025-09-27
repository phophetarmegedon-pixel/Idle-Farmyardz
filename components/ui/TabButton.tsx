
import React from 'react';

interface TabButtonProps {
  children: React.ReactNode;
  isActive: boolean;
  onClick: () => void;
}

const TabButton: React.FC<TabButtonProps> = ({ children, isActive, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`px-6 py-2 font-semibold transition-colors duration-200 rounded-t-lg focus:outline-none 
        ${
          isActive
            ? 'bg-farm-bg text-farm-primary border-t border-l border-r border-farm-primary/20'
            : 'bg-transparent text-farm-text/70 hover:bg-farm-secondary/50 hover:text-farm-text'
        }`}
    >
      {children}
    </button>
  );
};

export default TabButton;
