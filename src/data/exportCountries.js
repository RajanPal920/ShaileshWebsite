// src/data/exportData.js

export const exportRegions = [
  'All Markets',
  'Middle East & Gulf',
  'Europe',
  'Asia-Pacific',
  'Americas',
  'Africa',
];

// Logo path convention: /logos/{code}.svg (or .png)
// Adjust the helper below if your assets live elsewhere.
const logo = (code) => `/logos/${code.toLowerCase()}.svg`;

export const exportCountries = [
  // ── Middle East & Gulf (7) ──────────────────────────────
  { id: 'ae', country: 'United Arab Emirates', code: 'AE', region: 'Middle East & Gulf', logo: logo('AE'), coords: { x: 60, y: 45 } },
  { id: 'sa', country: 'Saudi Arabia', code: 'SA', region: 'Middle East & Gulf', logo: logo('SA'), coords: { x: 58, y: 46 } },
  { id: 'qa', country: 'Qatar', code: 'QA', region: 'Middle East & Gulf', logo: logo('QA'), coords: { x: 59.5, y: 45.5 } },
  { id: 'om', country: 'Oman', code: 'OM', region: 'Middle East & Gulf', logo: logo('OM'), coords: { x: 61, y: 48 } },
  { id: 'kw', country: 'Kuwait', code: 'KW', region: 'Middle East & Gulf', logo: logo('KW'), coords: { x: 58.5, y: 42 } },
  { id: 'bh', country: 'Bahrain', code: 'BH', region: 'Middle East & Gulf', logo: logo('BH'), coords: { x: 59.2, y: 44.5 } },
  { id: 'iq', country: 'Iraq', code: 'IQ', region: 'Middle East & Gulf', logo: logo('IQ'), coords: { x: 57, y: 40 } },

  // ── Europe (8) ──────────────────────────────────────────
  { id: 'de', country: 'Germany', code: 'DE', region: 'Europe', logo: logo('DE'), coords: { x: 51, y: 27 } },
  { id: 'gb', country: 'United Kingdom', code: 'GB', region: 'Europe', logo: logo('GB'), coords: { x: 47, y: 25 } },
  { id: 'it', country: 'Italy', code: 'IT', region: 'Europe', logo: logo('IT'), coords: { x: 51.5, y: 33 } },
  { id: 'fr', country: 'France', code: 'FR', region: 'Europe', logo: logo('FR'), coords: { x: 48.5, y: 30 } },
  { id: 'es', country: 'Spain', code: 'ES', region: 'Europe', logo: logo('ES'), coords: { x: 46, y: 35 } },
  { id: 'nl', country: 'Netherlands', code: 'NL', region: 'Europe', logo: logo('NL'), coords: { x: 49.5, y: 26 } },
  { id: 'pl', country: 'Poland', code: 'PL', region: 'Europe', logo: logo('PL'), coords: { x: 53.5, y: 26.5 } },
  { id: 'tr', country: 'Turkey', code: 'TR', region: 'Europe', logo: logo('TR'), coords: { x: 56, y: 36 } },

  // ── Asia-Pacific (8) ────────────────────────────────────
  { id: 'sg', country: 'Singapore', code: 'SG', region: 'Asia-Pacific', logo: logo('SG'), coords: { x: 76, y: 58 } },
  { id: 'jp', country: 'Japan', code: 'JP', region: 'Asia-Pacific', logo: logo('JP'), coords: { x: 86, y: 36 } },
  { id: 'kr', country: 'South Korea', code: 'KR', region: 'Asia-Pacific', logo: logo('KR'), coords: { x: 83, y: 37 } },
  { id: 'my', country: 'Malaysia', code: 'MY', region: 'Asia-Pacific', logo: logo('MY'), coords: { x: 75.5, y: 56 } },
  { id: 'th', country: 'Thailand', code: 'TH', region: 'Asia-Pacific', logo: logo('TH'), coords: { x: 74.5, y: 51 } },
  { id: 'vn', country: 'Vietnam', code: 'VN', region: 'Asia-Pacific', logo: logo('VN'), coords: { x: 77, y: 50 } },
  { id: 'id', country: 'Indonesia', code: 'ID', region: 'Asia-Pacific', logo: logo('ID'), coords: { x: 79, y: 63 } },
  { id: 'au', country: 'Australia', code: 'AU', region: 'Asia-Pacific', logo: logo('AU'), coords: { x: 84, y: 76 } },

  // ── Americas (5) ────────────────────────────────────────
  { id: 'us', country: 'United States', code: 'US', region: 'Americas', logo: logo('US'), coords: { x: 22, y: 36 } },
  { id: 'ca', country: 'Canada', code: 'CA', region: 'Americas', logo: logo('CA'), coords: { x: 21, y: 24 } },
  { id: 'mx', country: 'Mexico', code: 'MX', region: 'Americas', logo: logo('MX'), coords: { x: 20, y: 46 } },
  { id: 'br', country: 'Brazil', code: 'BR', region: 'Americas', logo: logo('BR'), coords: { x: 33, y: 66 } },
  { id: 'cl', country: 'Chile', code: 'CL', region: 'Americas', logo: logo('CL'), coords: { x: 27, y: 75 } },

  // ── Africa (4) ──────────────────────────────────────────
  { id: 'za', country: 'South Africa', code: 'ZA', region: 'Africa', logo: logo('ZA'), coords: { x: 54, y: 76 } },
  { id: 'eg', country: 'Egypt', code: 'EG', region: 'Africa', logo: logo('EG'), coords: { x: 55.5, y: 44 } },
  { id: 'ke', country: 'Kenya', code: 'KE', region: 'Africa', logo: logo('KE'), coords: { x: 58, y: 59 } },
  { id: 'ng', country: 'Nigeria', code: 'NG', region: 'Africa', logo: logo('NG'), coords: { x: 49.5, y: 55 } },
];