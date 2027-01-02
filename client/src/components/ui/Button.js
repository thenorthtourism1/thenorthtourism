import React from 'react';
import Link from 'next/link';

export default function Button({ href, variant = 'primary', children, ...props }) {
  const className = `ds-btn ds-btn-${variant}`;

  if (href) {
    return (
      <Link href={href} className={className} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={className} {...props}>
      {children}
    </button>
  );
}