// JavaScript source code
import React from 'react';
import { Link } from 'react-router-dom';

export default function SafetyMap() {
  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '4rem 1.5rem', textAlign: 'center', fontFamily: 'system-ui, sans-serif' }}>
      <span
        style={{
          display: 'inline-block',
          padding: '0.35rem 0.9rem',
          borderRadius: '999px',
          backgroundColor: '#f1f5f9',
          color: '#334155',
          fontSize: '0.85rem',
          fontWeight: 600,
          letterSpacing: '0.04em',
          textTransform: 'uppercase',
          marginBottom: '1rem',
        }}
      >
        Coming Soon
      </span>

      <h1 style={{ fontSize: '2.25rem', color: '#0f172a', marginBottom: '1rem' }}>
        Safety Map
      </h1>

      <p style={{ fontSize: '1.1rem', color: '#475569', lineHeight: 1.6, maxWidth: '650px', margin: '0 auto 2.5rem' }}>
        We are building an interactive Safety Map for Northern Pakistan (covering Gilgit, Hunza,
        Skardu, and the Karakoram Highway). Because live road feeds are not yet connected, no road
        status or alert colors are displayed here to ensure you never see inaccurate travel
        information.
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1.25rem',
          textAlign: 'left',
          marginBottom: '3rem',
        }}
      >
        <div style={{ padding: '1.5rem', border: '1px solid #e2e8f0', borderRadius: '12px', background: '#ffffff' }}>
          <h3 style={{ margin: '0 0 0.5rem', color: '#0f172a', fontSize: '1.1rem' }}>Road Updates</h3>
          <p style={{ margin: 0, color: '#64748b', fontSize: '0.95rem', lineHeight: 1.5 }}>
            Verified alerts for landslides, maintenance, and seasonal closures once live data sources
            are integrated.
          </p>
        </div>

        <div style={{ padding: '1.5rem', border: '1px solid #e2e8f0', borderRadius: '12px', background: '#ffffff' }}>
          <h3 style={{ margin: '0 0 0.5rem', color: '#0f172a', fontSize: '1.1rem' }}>Safe Stays & Hotels</h3>
          <p style={{ margin: 0, color: '#64748b', fontSize: '0.95rem', lineHeight: 1.5 }}>
            Directory of nearby accommodations and rest stops along major northern travel corridors.
          </p>
        </div>

        <div style={{ padding: '1.5rem', border: '1px solid #e2e8f0', borderRadius: '12px', background: '#ffffff' }}>
          <h3 style={{ margin: '0 0 0.5rem', color: '#0f172a', fontSize: '1.1rem' }}>Emergency Points</h3>
          <p style={{ margin: 0, color: '#64748b', fontSize: '0.95rem', lineHeight: 1.5 }}>
            Locations of police stations, tourist assistance desks, and emergency contact hubs.
          </p>
        </div>
      </div>

      <Link
        to="/"
        style={{
          display: 'inline-block',
          padding: '0.75rem 1.5rem',
          backgroundColor: '#0f172a',
          color: '#ffffff',
          textDecoration: 'none',
          borderRadius: '8px',
          fontWeight: 500,
        }}
      >
        Back to Home
      </Link>
    </div>
  );
}