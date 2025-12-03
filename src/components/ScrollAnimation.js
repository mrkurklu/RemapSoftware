import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const ScrollAnimation = ({ 
  children, 
  className = '', 
  animationType = 'fade-in-up',
  delay = 0 
}) => {
  const [ref, isVisible] = useScrollAnimation({ threshold: 0.1 });

  const delayClass = delay > 0 ? `animation-delay-${Math.min(delay, 4)}` : '';

  return (
    <div
      ref={ref}
      className={`${animationType} ${isVisible ? 'visible' : ''} ${delayClass} ${className}`}
    >
      {children}
    </div>
  );
};

export default ScrollAnimation;

