import heroManufacturing from '../assets/images/hero-manufacturing.jpg';
import heroProducts from '../assets/images/hero-products.jpg';
import heroQuality from '../assets/images/hero-quality.jpg';
import heroWarehouse from '../assets/images/hero-warehouse.jpg';

export const heroSlides = [
  {
    id: 'slide-01',
    indexLabel: '01',
    category: 'Copper Manufacturing',
    headline: 'Precision in Every Copper Detail',
    description:
      'Quality-focused copper solutions designed for demanding industrial applications.',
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
    category: 'Copper Product Range',
    headline: 'Copper Products Built to Perform',
    description:
      'Discover copper products crafted with attention to quality and precision.',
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
    category: 'Manufacturing Excellence',
    headline: 'Strength Shaped Through Precision',
    description:
      'A commitment to consistent quality across every stage of production.',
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
    category: 'Industrial Applications',
    headline: 'Connecting Industries Through Copper',
    description:
      'Copper solutions for a wide range of industrial requirements.',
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