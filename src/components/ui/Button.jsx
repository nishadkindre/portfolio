import React from 'react';
import { powClick } from '../../utils/pow';

const Button = ({ children, variant = 'primary', size = 'md', href, onClick, disabled = false, pow = false, className = '', ...props }) => {
  const variants = {
    primary: 'btn-brutal',
    outline: 'btn-brutal-outline',
    ghost:   'btn-brutal-ghost',
  };

  const sizes = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
  };

  const classes = [
    variants[variant],
    size !== 'md' && sizes[size],
    'disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-nb-black focus:ring-offset-2',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const handleClick = pow
    ? event => {
        onClick?.(event);
        powClick(event);
      }
    : onClick;

  const powMark = pow ? { 'data-pow': true } : {};

  if (href) {
    return (
      <a
        {...powMark}
        href={href}
        onClick={handleClick}
        className={classes}
        target={href.startsWith('http') || href.startsWith('mailto') ? '_blank' : '_self'}
        rel={href.startsWith('http') ? 'noopener noreferrer' : ''}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button className={classes} onClick={handleClick} disabled={disabled} {...powMark} {...props}>
      {children}
    </button>
  );
};

export default Button;
