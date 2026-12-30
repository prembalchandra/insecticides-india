'use client';

import React from 'react';
import Link from 'next/link';
import './Button.css';

export default function Button({
  children,
  href,
  onClick,
  variant = 'green',
  size = 'md',
  type = 'button',
  icon,
  className = '',
  disabled = false,
  ...rest
}) {
  const classes = `action-btn action-btn--${variant} action-btn--${size} ${className}`.trim();

  if (href) {
    const isExternal = href.startsWith('http://') || href.startsWith('https://');
    if (isExternal) {
      return (
        <a href={href} className={classes} target="_blank" rel="noopener noreferrer" {...rest}>
          {icon && <span className="action-btn__icon">{icon}</span>}
          <span>{children}</span>
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...rest}>
        {icon && <span className="action-btn__icon">{icon}</span>}
        <span>{children}</span>
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes} disabled={disabled} {...rest}>
      {icon && <span className="action-btn__icon">{icon}</span>}
      <span>{children}</span>
    </button>
  );
}
