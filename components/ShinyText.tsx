import React, { useRef, useEffect, useState } from 'react';

interface ShinyTextProps {
  children: React.ReactNode;
  className?: string;
}

export const ShinyText: React.FC<ShinyTextProps> = ({ children, className = '' }) => {
  const elementRef = useRef<HTMLSpanElement>(null);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsActive(true);
        } else {
          setIsActive(false); // Reseta para animar novamente ao rolar para cima/baixo
        }
      },
      { threshold: 0.1, rootMargin: "-50px" }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <span
      ref={elementRef}
      className={`text-chrome ${isActive ? 'shine-active' : ''} ${className}`}
    >
      {children}
    </span>
  );
};