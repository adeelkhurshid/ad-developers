'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';

const propertiesData = [
  {
    slug: 'presidential-villa',
    name: 'Presidential Sky Villa',
    type: 'villa',
    location: 'Plot 12, Skyline Estate',
    price: 4850000,
    priceStr: '$4,850,000',
    beds: 5, baths: 6, garage: 3, area: '8,200 sqft',
    img: '/villa.png',
    description: 'An architectural marvel featuring floor-to-ceiling double-glazed low-E glass, seismic dampeners, private infinity pool, and a dedicated cellar.'
  },
  {
    slug: 'sky-penthouse',
    name: 'Sky Master Penthouse',
    type: 'penthouse',
    location: 'Level 42, The Tower',
    price: 3200000,
    priceStr: '$3,200,000',
    beds: 4, baths: 5, garage: 2, area: '6,100 sqft',
    img: '/penthouse.png',
    description: 'Exquisite single-floor penthouse offering panoramic 360-degree views of the skyline, custom brass fittings, and concierge access.'
  },
  {
    slug: 'signature-duplex',
    name: 'Signature Garden Duplex',
    type: 'duplex',
    location: 'Ground Floor, Residence A',
    price: 1950000,
    priceStr: '$1,950,000',
    beds: 3, baths: 3, garage: 2, area: '4,400 sqft',
    img: '/duplex.png',
    description: 'Elegant two-level residence with a private landscaped garden backyard, integrated green wall, and smart environment automation.'
  }
];

export default function PropertiesCatalog() {
  const [search, setSearch] = useState('');
  const [type, setType] = useState('all');
  const [maxPrice, setMaxPrice] = useState(6000000);

  const filtered = useMemo(() => {
    return propertiesData.filter((p) => {
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
                          p.location.toLowerCase().includes(search.toLowerCase());
      const matchType = type === 'all' || p.type === type;
      const matchPrice = p.price <= maxPrice;
      return matchSearch && matchType && matchPrice;
    });
  }, [search, type, maxPrice]);

  const s = {
    page: { minHeight: '100vh', background: '#0A0A0A', padding: '120px clamp(1.5rem, 4vw, 3rem) 80px', fontFamily: "'Josefin Sans', sans-serif", color: '#F5F5F5' } as React.CSSProperties,
    wrap: { maxWidth: '1200px', margin: '0 auto' } as React.CSSProperties,
    tag: { display: 'inline-block', fontSize: '0.65rem', letterSpacing: '0.2em', color: '#14B8A6', textTransform: 'uppercase' as const, fontWeight: 600, borderBottom: '1px solid #14B8A6', paddingBottom: '3px', marginBottom: '0.5rem' },
    h1: { fontFamily: "'Cinzel', serif", fontSize: '2.2rem', fontWeight: 400, color: '#fff', letterSpacing: '0.05em', marginBottom: '0.5rem' },
    sub: { fontSize: '0.9rem', color: '#888', fontWeight: 300 },
    filterBar: { marginBottom: '2.5rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' as const, background: 'rgba(255,255,255,0.02)', padding: '1rem', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.05)' },
    filterLabel: { display: 'block', fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase' as const, color: '#888', marginBottom: '6px' },
    input: { width: '100%', background: '#0A0A0A', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '3px', padding: '10px 14px', color: '#fff', fontFamily: "'Josefin Sans', sans-serif", fontSize: '0.85rem', outline: 'none' } as React.CSSProperties,
    select: { background: '#0A0A0A', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '3px', padding: '10px 14px', color: '#fff', fontFamily: "'Josefin Sans', sans-serif", fontSize: '0.85rem', outline: 'none', width: '100%' } as React.CSSProperties,
    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.5rem' } as React.CSSProperties,
    card: { background: '#111', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '6px', overflow: 'hidden', cursor: 'pointer', transition: 'transform 0.4s ease, border-color 0.3s, box-shadow 0.3s' } as React.CSSProperties,
    cardImg: { width: '100%', height: '200px', objectFit: 'cover' as const },
    cardBody: { padding: '1.25rem' } as React.CSSProperties,
    cardTag: { fontSize: '0.6rem', textTransform: 'uppercase' as const, color: '#14B8A6', letterSpacing: '0.12em', fontWeight: 600 },
    cardName: { fontFamily: "'Cinzel', serif", fontSize: '1.15rem', color: '#fff', marginTop: '4px', marginBottom: '4px', fontWeight: 400 },
    cardLoc: { fontSize: '0.8rem', color: '#888', marginBottom: '0.75rem' },
    cardDesc: { fontSize: '0.82rem', color: '#888', lineHeight: 1.55, fontWeight: 300, marginBottom: '1rem' },
    specRow: { display: 'flex', justifyContent: 'space-between', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '0.75rem', marginBottom: '1rem' } as React.CSSProperties,
    specItem: { fontSize: '0.72rem', color: '#888' },
    footer: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } as React.CSSProperties,
    price: { fontFamily: "'Cinzel', serif", fontSize: '1.1rem', color: '#fff' },
    viewBtn: { fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase' as const, color: '#14B8A6', fontWeight: 600, textDecoration: 'none' },
    backLink: { marginTop: '3rem', textAlign: 'center' as const },
  };

  return (
    <div style={s.page}>
      <div style={s.wrap}>

        <header style={{ marginBottom: '2.5rem' }}>
          <span style={s.tag}>Exclusive Collection</span>
          <h1 style={s.h1}>Find Your Residence</h1>
          <p style={s.sub}>Browse through our finished luxury architectural creations.</p>
        </header>

        <div style={s.filterBar}>
          <div style={{ flex: 2, minWidth: '220px' }}>
            <label style={s.filterLabel}>Search</label>
            <input
              type="text" value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Name or location..."
              style={s.input}
            />
          </div>
          <div style={{ flex: 1, minWidth: '150px' }}>
            <label style={s.filterLabel}>Type</label>
            <select value={type} onChange={(e) => setType(e.target.value)} style={s.select}>
              <option value="all">All</option>
              <option value="villa">Villas</option>
              <option value="penthouse">Penthouses</option>
              <option value="duplex">Duplexes</option>
            </select>
          </div>
          <div style={{ flex: 1, minWidth: '180px' }}>
            <label style={s.filterLabel}>Max: ${(maxPrice / 1000000).toFixed(1)}M</label>
            <input
              type="range" min={1000000} max={6000000} step={100000}
              value={maxPrice} onChange={(e) => setMaxPrice(parseInt(e.target.value))}
              style={{ width: '100%', marginTop: '12px', accentColor: '#14B8A6' }}
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 0', color: '#888' }}>
            <p>No residences match your criteria.</p>
          </div>
        ) : (
          <div style={s.grid}>
            {filtered.map((p) => (
              <Link key={p.slug} href={`/properties/${p.slug}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                <div
                  style={s.card}
                  onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'; e.currentTarget.style.boxShadow = '0 20px 50px rgba(0,0,0,0.6)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'; e.currentTarget.style.boxShadow = 'none'; }}
                >
                  <img src={p.img} alt={p.name} style={s.cardImg} loading="lazy" />
                  <div style={s.cardBody}>
                    <span style={s.cardTag}>{p.type}</span>
                    <h2 style={s.cardName}>{p.name}</h2>
                    <p style={s.cardLoc}>{p.location}</p>
                    <p style={s.cardDesc}>{p.description}</p>
                    <div style={s.specRow}>
                      <span style={s.specItem}>Beds: <strong style={{ color: '#fff' }}>{p.beds}</strong></span>
                      <span style={s.specItem}>Baths: <strong style={{ color: '#fff' }}>{p.baths}</strong></span>
                      <span style={s.specItem}>Area: <strong style={{ color: '#fff' }}>{p.area}</strong></span>
                    </div>
                    <div style={s.footer}>
                      <span style={s.price}>{p.priceStr}</span>
                      <span style={s.viewBtn}>View Details &#8594;</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        <div style={s.backLink}>
          <Link href="/" style={{ color: '#14B8A6', fontSize: '0.85rem', textDecoration: 'none' }}>
            &#8592; Back to 3D Experience
          </Link>
        </div>

      </div>
    </div>
  );
}
