import React from 'react';
import { ClickSpark } from '../reactbits/ClickSpark';

interface WrapperProps {
  children: React.ReactNode;
  className?: string;
  color?: string;
}

export function ClickSparkWrapper({ children, className = '', color = '#00C2FF' }: WrapperProps) {
  return (
    <ClickSpark
      sparkColor={color}
      sparkSize={2}
      sparkRadius={25}
      sparkCount={6}
      duration={500}
      className={className}
    >
      {children}
    </ClickSpark>
  );
}
