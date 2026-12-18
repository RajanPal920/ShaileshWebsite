import heroManufacturing from '../assets/images/hero-manufacturing.jpg';
import heroProducts from '../assets/images/hero-products.jpg';
import heroQuality from '../assets/images/hero-quality.jpg';
import heroWarehouse from '../assets/images/hero-warehouse.jpg';

export const heroSlides = [
  {
    id: 'slide-01',
    indexLabel: '01',
    category: 'Copper Profiles & Sections',
    headline: 'Precision in Every Copper Profile',
    description:
      'Seamless copper pipes, hexagonal bars, square rods, and flat sections engineered for industrial accuracy.',
    cta: {
      label: 'Explore Products',
      href: '/products',
    },
    secondaryActionLabel: 'Get a Quote',
    secondaryActionHref: '/contact',
    image: heroManufacturing,
    imageAlt:
      'Copper pipe and tube manufacturing plant with precision machinery, copper billets, and wound coils',
    objectPosition: 'object-[64%_58%] lg:object-[58%_55%]',
    drift: { xFrom: 14, yFrom: 0 },
  },
  {
    id: 'slide-02',
    indexLabel: '02',
    category: 'Copper Tubes, Rods & Busbars',
    headline: 'Copper Products Built to Perform',
    description:
      'High-conductivity copper tubes, solid rods, and precision flat busbars crafted for demanding applications.',
    cta: {
      label: 'View Our Products',
      href: '/products',
    },
    secondaryActionLabel: null,
    image: heroProducts,
    imageAlt:
      'Finished seamless copper tubes, pipes, solid copper rods, and flat copper busbars',
    objectPosition: 'object-[62%_56%] lg:object-[64%_55%]',
    drift: { xFrom: -12, yFrom: 4 },
  },
  {
    id: 'slide-03',
    indexLabel: '03',
    category: 'Copper Coils & HVAC Tubing',
    headline: 'Pure Copper Coils Shaped to Standard',
    description:
      'Bright-annealed seamless copper coils delivering consistent wall thickness for HVAC and refrigeration systems.',
    cta: {
      label: 'About Our Company',
      href: '/about',
    },
    secondaryActionLabel: null,
    image: heroQuality,
    imageAlt:
      'Copper rolling production line with precision micrometer quality inspection of copper tubing',
    objectPosition: 'object-[56%_46%] lg:object-center',
    drift: { xFrom: 0, yFrom: 10 },
  },
  {
    id: 'slide-04',
    indexLabel: '04',
    category: 'Seamless Copper Pipes',
    headline: 'Reliable Copper Pipes for Global Industry',
    description:
      'Precision-drawn seamless copper pipes stocked and dispatched for electrical, HVAC, medical, and industrial projects.',
    cta: {
      label: 'Contact Us',
      href: '/contact',
    },
    secondaryActionLabel: null,
    image: heroWarehouse,
    imageAlt:
      'Industrial facility and dispatch floor staged for heavy industrial and metal supply requirements',
    objectPosition: 'object-[62%_50%] lg:object-center',
    drift: { xFrom: 12, yFrom: -4 },
  },
];