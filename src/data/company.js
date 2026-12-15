import logoImg from '../assets/logo.jpg';

export const companyInfo = {
  name: 'Shailesh Copper Industries',
  certificationClaim: 'AN ISO 9001:2015 CERTIFIED COMPANY',
  shortSummary:
    'Quality-focused copper manufacturing and precision-engineered metal solutions from Ahmedabad, India, built for demanding industrial environments.',
  logo: {
    src: logoImg,
    alt: 'Shailesh Copper Industries — An ISO 9001:2015 Certified Company',
    width: 1024,
    height: 349,
  },
  address: {
    line1: 'SHOP NO-4, SHREE RAJESHWAR INDESTATE-2,',
    line2: '1/S JANAK ESTATE, CHAKUDIA MAHADEV ROAD,',
    line3: 'RAKHIAL, AHMEDABAD - 380023.',
    full: 'SHOP NO-4, SHREE RAJESHWAR INDESTATE-2, 1/S JANAK ESTATE, CHAKUDIA MAHADEV ROAD, RAKHIAL, AHMEDABAD - 380023.',
  },
  contact: {
    phoneDisplay: '+91 9967950447',
    phoneHref: 'tel:+919967950447',
    whatsappHref: 'https://wa.me/919967950447',
    // Email and social media handles intentionally omitted until officially supplied.
    email: null,
    socialLinks: [],
  },
  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'About Us', href: '#about' },
    { label: 'Products', href: '#products' },
    { label: 'Certificates', href: '#certificates' },
    { label: 'Contact', href: '#contact' },
  ],
};
