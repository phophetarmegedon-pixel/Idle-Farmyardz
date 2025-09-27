
import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

const Card: React.FC<CardProps> = ({ children, className }) => {
  return (
    <div
      className={`bg-farm-bg rounded-xl shadow-md border border-farm-primary/10 ${className}`}
    >
      {children}
    </div>
  );
};

export default Card;
