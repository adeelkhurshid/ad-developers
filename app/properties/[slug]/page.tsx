'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';

const propertiesDetails: Record<string, {
  name: string; type: string; location: string; price: string;
  beds: number; baths: number; garage: number; area: string;
  completion: string; developer: string; energy: string;
  tax: string; hoa: string; description: string; features: string[];
}> = {
  'presidential-villa': {
    name: 'Presidential Sky Villa',
    type: 'Luxury Villa',
    location: 'Plot 12, Skyline Estate, NY',
    price: '$4,850,000',
    beds: 5, baths: 6, garage: 3, area: '8,200 sqft',
    completion: 'Completed', developer: 'AD Property Developers',
    energy: 'A++', tax: '$12,500 / year', hoa: '$850 / month',
    description: 'An architectural masterpiece featuring double-glazed low-E glass contours reacting dynamically with sunlight. Includes a seismic-dampened structure, smart climate management systems, private panoramic wine cellar, grand infinity pool, and custom interior work.',
    features: [
      'Double-glazed low-E insulated glass facade',
      'Private 20-meter glass-bottom infinity pool',
      'Seismic-dampened composite framework',
      'Architectural warm LED cove lights throughout',
      'Underfloor water-based heating loops',
      'Triple-car garage with electric superchargers',
      'Smart home automated climate and shades',
      'Private climate-controlled cellar with degustation desk'
    ]
  },
  'sky-penthouse': {
    name: 'Sky Master Penthouse',
    type: 'Luxury Penthouse',
    location: 'Level 42, The Tower, Skyline Estate, NY',
    price: '$3,200,000',
    beds: 4, baths: 5, garage: 2, area: '6,100 sqft',
    completion: 'Completed', developer: 'AD Property Developers',
    energy: 'A+', tax: '$8,400 / year', hoa: '$1,200 / month',
    description: 'Exquisite single-floor penthouse offering panoramic 360-degree views of the metropolis. Features floor-to-ceiling glass windows, premium dark marble columns, concierge services, private high-speed elevator access, and a custom wellness room.',
    features: [
      '360-degree glass facade with private sky deck',
      'Direct private express elevator access',
      'Dark Greek marble island counters',
      'Integrated whole-home sound systems',
      'Master bath with marble jacuzzi and steam room',
      '24/7 elite concierge and valet services',
      'Energy recovery ventilation (ERV) units',
      'Smart lighting scenes with custom presets'
    ]
  },
  'signature-duplex': {
    name: 'Signature Garden Duplex',
    type: 'Luxury Duplex',
    location: 'Ground Floor, Residence A, Skyline Estate, NY',
    price: '$1,950,000',
    beds: 3, baths: 3, garage: 2, area: '4,400 sqft',
    completion: 'Completed', developer: 'AD Property Developers',
    energy: 'A', tax: '$5,200 / year', hoa: '$450 / month',
    description: 'Elegant two-level residence merging outdoor nature with modern indoor comfort. Offers a private landscaped garden with double-height green walls, smart water recycling systems, double-glazed windows, and automated interior fixtures.',
    features: [
      'Double-height glazed living room glass walls',
      'Private landscaped green wall backyard garden',
      'Greywater recycled irrigation system',
      'Integrated solar energy battery backups',
      'Custom solid oak staircases',
      'Premium integrated German kitchen appliances',
      'Two-vehicle covered parking stall',
      'Acoustic insulation between floor levels'
    ]
  }
};

export default function PropertyDetail({ params }: { params: { slug: string } }) {
  const property = propertiesDetails[params.slug];
  const [bookingSuccess, setBookingSuccess] = useState(false);

  if (!property) { notFound(); }

  const handleLocalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingSuccess(true);
    setTimeout(() => setBookingSuccess(false), 3000);
  };

  const residenceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Residence',
    name: property.name,
    description: property.description,
    address: { '@type': 'PostalAddress', streetAddress: property.location },
    offers: {
      '@type': 'Offer',
      price: property.price.replace(/[$,]/g, ''),
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      offeredBy: { '@type': 'RealEstateAgent', name: property.developer }
    }
  };

  const s = {
    page: { minHeight: '100vh', background: '#0A0A0A', padding: '120px clamp(1.5rem, 4vw, 3rem) 80px', fontFamily: "'Josefin Sans', sans-serif" } as React.CSSProperties,
    wrap: { maxWidth: '1000px', margin: '0 auto' } as React.CSSProperties,
    back: { color: '#888', fontSize: '0.8rem', display: 'inline-flex', alignItems: 'center', gap: '8px', cursor: 'pointer', marginBottom: '2rem', textDecoration: 'none' } as React.CSSProperties,
    header: { borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '1.5rem', marginBottom: '2.5rem' } as React.CSSProperties,
    tag: { fontSize: '0.65rem', textTransform: 'uppercase' as const, color: '#14B8A6', letterSpacing: '0.2em', fontWeight: 600 },
    h1: { fontFamily: "'Cinzel', serif", fontSize: '2.2rem', fontWeight: 400, color: '#fff', marginTop: '6px', marginBottom: '8px', letterSpacing: '0.05em' },
    loc: { fontSize: '0.9rem', color: '#888', display: 'flex', alignItems: 'center', gap: '6px' },
    grid: { display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2.5rem' } as React.CSSProperties,
    card: { background: 'rgba(255,255,255,0.01)', padding: '1.5rem', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.05)', marginBottom: '1.5rem' } as React.CSSProperties,
    cardH: { fontFamily: "'Cinzel', serif", fontSize: '1.15rem', color: '#fff', fontWeight: 400, marginBottom: '1rem' },
    desc: { fontSize: '0.9rem', color: '#888', lineHeight: 1.7, fontWeight: 300 },
    li: { fontSize: '0.85rem', color: '#ccc', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 300 } as React.CSSProperties,
    dot: { width: '4px', height: '4px', background: '#14B8A6', borderRadius: '50%', flexShrink: 0 } as React.CSSProperties,
    sideCard: { background: 'rgba(255,255,255,0.02)', padding: '1.25rem', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.05)', marginBottom: '1.5rem' } as React.CSSProperties,
    sideH: { fontFamily: "'Cinzel', serif", fontSize: '1rem', color: '#fff', fontWeight: 500, borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '8px', marginBottom: '12px' },
    row: { display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '8px' } as React.CSSProperties,
    label: { color: '#888' },
    val: { color: '#fff', fontWeight: 600 },
    valAccent: { color: '#14B8A6', fontWeight: 600 },
    input: { width: '100%', background: '#0A0A0A', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '3px', padding: '10px 14px', color: '#fff', fontFamily: "'Josefin Sans', sans-serif", fontSize: '0.85rem', outline: 'none' } as React.CSSProperties,
    btn: { width: '100%', padding: '11px', background: '#14B8A6', color: '#000', fontFamily: "'Josefin Sans', sans-serif", fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase' as const, border: 'none', borderRadius: '3px', cursor: 'pointer' },
  };

  return (
    <div style={s.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(residenceSchema) }} />
      <div style={s.wrap}>
        <Link href="/properties" style={s.back}>
          &#8592; Back to Catalog
        </Link>

        <div style={s.header}>
          <span style={s.tag}>{property.type}</span>
          <h1 style={s.h1}>{property.name}</h1>
          <p style={s.loc}>{property.location}</p>
        </div>

        <div style={s.grid}>
          <div>
            <div style={s.card}>
              <h3 style={s.cardH}>Architectural Vision</h3>
              <p style={s.desc}>{property.description}</p>
            </div>
            <div style={s.card}>
              <h3 style={s.cardH}>Key Features</h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', padding: 0, margin: 0 }}>
                {property.features.map((f, i) => (
                  <li key={i} style={s.li}><div style={s.dot} />{f}</li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <div style={s.sideCard}>
              <h3 style={s.sideH}>Specifications</h3>
              {[
                ['Price', property.price, false],
                ['Bedrooms', String(property.beds), false],
                ['Bathrooms', String(property.baths), false],
                ['Garage', `${property.garage} Stalls`, false],
                ['Total Area', property.area, false],
                ['Developer', property.developer, false],
                ['Energy Rating', property.energy, true],
                ['HOA Dues', property.hoa, false],
              ].map(([label, val, accent], i) => (
                <div key={i} style={s.row}>
                  <span style={s.label}>{label as string}</span>
                  <span style={accent ? s.valAccent : s.val}>{val as string}</span>
                </div>
              ))}
            </div>

            <div style={{ ...s.sideCard, background: 'rgba(15,20,20,0.5)' }}>
              <h3 style={{ ...s.sideH, borderBottom: 'none', paddingBottom: 0, marginBottom: '10px' }}>Request Tour</h3>
              {bookingSuccess ? (
                <div style={{ textAlign: 'center', padding: '15px 0', color: '#14B8A6', fontSize: '0.8rem' }}>
                  <p style={{ fontWeight: 600 }}>Consultant requested.</p>
                  <p style={{ fontSize: '0.75rem', color: '#888' }}>We will send an invitation shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleLocalSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <input type="text" required placeholder="Full Name" style={s.input} />
                  <input type="email" required placeholder="Email Address" style={s.input} />
                  <input type="tel" required placeholder="Phone Number" style={s.input} />
                  <button type="submit" style={s.btn}>Schedule Visit</button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
