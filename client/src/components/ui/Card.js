// Story: WS-03 | Owner: Monam | Card component
import React from 'react';

export default function Card({ title, children }) {
  return (
    <div className="ds-card">
      {title && <h3 className="ds-card-title">{title}</h3>}
      <div className="ds-card-text">{children}</div>
    </div>
  );
}
