import React, { useRef } from 'react';

interface MagneticButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  onClick?: () => void;
  cursorLabel?: string;
  className?: string;
  type?: 'button' | 'submit';
  ariaLabel?: string;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  variant = 'primary',
  onClick,
  cursorLabel = 'ACTIVATE',
  className = '',
  type = 'button',
  ariaLabel,
}) => {
  const btnRef = useRef<HTMLButtonElement>(null);
  const innerRef = useRef<HTMLSpanElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = btnRef.current;
    const inner = innerRef.current;
    if (!btn || !inner) return;
    const rect = btn.getBoundingClientRect();
    const relX = e.clientX - rect.left - rect.width / 2;
    const relY = e.clientY - rect.top - rect.height / 2;

    btn.style.transform = `translate3d(${relX * 0.22}px, ${relY * 0.28}px, 0)`;
    inner.style.transform = `translate3d(${relX * 0.1}px, ${relY * 0.12}px, 0)`;
  };

  const handleMouseLeave = () => {
    const btn = btnRef.current;
    const inner = innerRef.current;
    if (!btn || !inner) return;
    btn.style.transform = 'translate3d(0px, 0px, 0)';
    inner.style.transform = 'translate3d(0px, 0px, 0)';
  };

  return (
    <button
      ref={btnRef}
      type={type}
      aria-label={ariaLabel}
      data-cursor={cursorLabel}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`mag-btn ${variant === 'primary' ? 'mag-btn-primary' : 'mag-btn-secondary'} ${className}`}
      style={{
        transition:
          'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.35s ease, color 0.35s ease',
      }}
    >
      <span
        ref={innerRef}
        className="mag-btn-inner"
        style={{ transition: 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)' }}
      >
        {children}
      </span>
    </button>
  );
};

