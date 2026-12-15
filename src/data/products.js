import copperPipeImg from '../assets/images/copper-pipe.jpg';
import copperFittingsImg from '../assets/images/copper-fittings.jpg';
import copperAcPipeImg from '../assets/images/copper-airconditioner-pipe.jpg';
import copperAcUnitPipeImg from '../assets/images/copper-ac-pipe.jpg';
import medicalGradePipeImg from '../assets/images/medical-grade-copper-pipe.jpg';
import medicalGradeFittingsImg from '../assets/images/medical-grade-copper-fittings.jpg';
import medicalGasPipelineImg from '../assets/images/medical-gas-pipeline.jpg';

export const productsCatalogMeta = {
  isProvisionalCatalog: false,
  provisionalLabel: '',
  provisionalNotice: '',
};

export const products = [
  {
    id: 'copper-pipe',
    slug: 'copper-pipe-manufacturer-ahmedabad',
    code: '01',
    name: 'Copper Pipe',
    status: 'Product',
    shortTag: 'Fluid & Thermal Transfer',
    shortDescription:
      'Precision-drawn round copper pipes for HVAC, plumbing, and industrial heat exchange.',
    description:
      'Precision-drawn round copper pipes and seamless tubing engineered for clean internal surfaces, uniform wall thickness, and dependable service life.',
    applications: ['HVAC & Refrigeration', 'Plumbing & Process Lines', 'Heat Exchange'],
    features: [
      'High thermal conductivity and electrical efficiency',
      'Clean, oxide-free internal surface finish',
      'Uniform wall thickness and tight dimensional tolerance',
      'Corrosion-resistant and long service life',
      'Available in straight lengths, coils, and custom sizes',
    ],
    specifications: [
      { label: 'Material', value: 'High-purity Copper (99.9%+ Cu)' },
      { label: 'Temper', value: 'Soft / Half-Hard / Hard' },
      { label: 'Forms', value: 'Straight Lengths, Coils, Cut Pieces' },
      { label: 'Standards', value: 'ASTM B280, EN 12735, IS 191' },
      { label: 'Surface', value: 'Clean, Bright Annealed' },
    ],
    image: copperPipeImg,
    imageAlt: 'Bundle of bright seamless round copper pipes',
  },
  {
    id: 'copper-fittings',
    slug: 'copper-fittings-manufacturer-ahmedabad',
    code: '02',
    name: 'Copper Fittings',
    status: 'Product',
    shortTag: 'Engineered Components',
    shortDescription:
      'Precision-formed copper elbows, couplings, reducers, and tees for clean piping assemblies.',
    description:
      'Precision-formed copper elbows, couplings, reducers, and tees built to project drawings and tight tolerances.',
    applications: ['Pipeline Assemblies', 'OEM Assemblies', 'Custom Fabrication'],
    features: [
      'Tight dimensional tolerances for leak-free joints',
      'Smooth internal bore for low pressure drop',
      'Available in standard and custom configurations',
      'Manufactured to project drawings and specifications',
      'Corrosion-resistant copper construction',
    ],
    specifications: [
      { label: 'Material', value: 'High-purity Copper' },
      { label: 'Types', value: 'Elbows, Tees, Couplings, Reducers' },
      { label: 'Connection', value: 'Brazed / Soldered / Press' },
      { label: 'Standards', value: 'ASTM B16, EN 1254' },
      { label: 'Custom', value: 'Built to drawing / sample' },
    ],
    image: copperFittingsImg,
    imageAlt: 'Precision-formed copper elbows, tees, couplings and pipe fittings',
  },
  {
    id: 'copper-airconditioner-pipe',
    slug: 'copper-airconditioner-pipe-manufacturer-ahmedabad',
    code: '03',
    name: 'Copper Airconditioner Pipe',
    status: 'Product',
    shortTag: 'HVAC & Refrigeration',
    shortDescription:
      'Dedicated copper pipe coils for air-conditioning and refrigeration systems.',
    description:
      'Dedicated copper pipe coils for air-conditioning and refrigeration systems, available in soft and hard temper with clean, leak-free surfaces.',
    applications: ['Air Conditioning Units', 'Refrigeration Lines', 'Split & Window ACs'],
    features: [
      'Optimized for refrigerant flow efficiency',
      'Available in soft and hard temper coils',
      'Clean, dry, and leak-free internal surface',
      'Consistent coil winding for easy installation',
      'Corrosion-resistant copper alloy',
    ],
    specifications: [
      { label: 'Material', value: 'High-purity Copper' },
      { label: 'Temper', value: 'Soft Annealed / Hard Drawn' },
      { label: 'Forms', value: 'Coils, Pancake, Straight Lengths' },
      { label: 'Standards', value: 'ASTM B280, EN 12735' },
      { label: 'Packaging', value: 'Export-grade Coil Wrapping' },
    ],
    image: copperAcPipeImg,
    imageAlt: 'Copper air-conditioner pipe coils ready for HVAC installation',
  },
  {
    id: 'copper-ac-pipe',
    slug: 'copper-ac-pipe-manufacturer-ahmedabad',
    code: '04',
    name: 'Copper AC Pipe',
    status: 'Product',
    shortTag: 'Air Conditioning',
    shortDescription:
      'High-conductivity copper AC pipes for efficient refrigerant flow in cooling systems.',
    description:
      'High-conductivity copper AC pipes designed for efficient refrigerant flow, corrosion resistance, and long service life in cooling systems.',
    applications: ['Split ACs', 'Cassette & Ducted Units', 'Chiller Lines'],
    features: [
      'Superior thermal conductivity for heat transfer',
      'Corrosion-resistant for long service life',
      'Smooth bore for low-pressure refrigerant flow',
      'Available in custom diameters and lengths',
      'Consistent quality batch-to-batch',
    ],
    specifications: [
      { label: 'Material', value: 'High-purity Copper' },
      { label: 'Temper', value: 'Soft / Hard' },
      { label: 'Forms', value: 'Coils, Straight Lengths' },
      { label: 'Standards', value: 'ASTM B280, EN 12735' },
      { label: 'Finish', value: 'Clean, Bright' },
    ],
    image: copperAcUnitPipeImg,
    imageAlt: 'Copper AC pipe sections for air-conditioning systems',
  },
  {
    id: 'medical-grade-copper-pipe',
    slug: 'medical-grade-copper-pipe-manufacturer-ahmedabad',
    code: '05',
    name: 'Medical Grade Copper Pipe',
    status: 'Product',
    shortTag: 'Medical Gas Lines',
    shortDescription:
      'Clean, degreased medical-grade copper pipes for hospital gas pipeline systems.',
    description:
      'Clean, degreased medical-grade copper pipes manufactured to strict cleanliness and dimensional standards for healthcare gas pipeline systems.',
    applications: ['Hospital Gas Lines', 'Medical Vacuum Systems', 'Healthcare Facilities'],
    features: [
      'Degreased and cleaned for medical gas service',
      'Strict cleanliness and dimensional standards',
      'Uniform wall thickness for reliable brazing',
      'Batch-wise inspection and documentation',
      'Compliant with medical gas pipeline norms',
    ],
    specifications: [
      { label: 'Material', value: 'High-purity Copper' },
      { label: 'Temper', value: 'Hard Drawn / Soft' },
      { label: 'Cleanliness', value: 'Degreased, Capped Ends' },
      { label: 'Standards', value: 'NFPA 99, EN 13348, IS 191' },
      { label: 'Documentation', value: 'Batch Test Certificates' },
    ],
    image: medicalGradePipeImg,
    imageAlt: 'Clean medical-grade copper pipes prepared for hospital gas lines',
  },
  {
    id: 'medical-grade-copper-fittings',
    slug: 'medical-grade-copper-fittings-manufacturer-ahmedabad',
    code: '06',
    name: 'Medical Grade Copper Fittings',
    status: 'Product',
    shortTag: 'Medical Gas Fittings',
    shortDescription:
      'Degreased medical-grade copper fittings for clean, leak-tight medical gas installations.',
    description:
      'Degreased medical-grade copper fittings including elbows, tees, and couplings for clean, leak-tight medical gas installations.',
    applications: ['Medical Gas Pipelines', 'Hospital Manifolds', 'Healthcare Assemblies'],
    features: [
      'Degreased for medical gas purity',
      'Leak-tight joints for critical installations',
      'Smooth internal bore and clean edges',
      'Available in elbows, tees, couplings, reducers',
      'Controlled manufacturing and inspection',
    ],
    specifications: [
      { label: 'Material', value: 'High-purity Copper' },
      { label: 'Types', value: 'Elbows, Tees, Couplings, Reducers' },
      { label: 'Cleanliness', value: 'Degreased, Individually Capped' },
      { label: 'Standards', value: 'NFPA 99, EN 13348' },
      { label: 'Documentation', value: 'Batch Test Certificates' },
    ],
    image: medicalGradeFittingsImg,
    imageAlt: 'Medical-grade copper fittings for hospital gas pipeline systems',
  },
  {
    id: 'medical-gas-pipeline',
    slug: 'medical-gas-pipeline-manufacturer-ahmedabad',
    code: '07',
    name: 'Medical Gas Pipeline',
    status: 'Product',
    shortTag: 'Turnkey Medical Gas Systems',
    shortDescription:
      'Complete medical gas pipeline solutions for hospital-grade purity, safety, and compliance.',
    description:
      'Complete medical gas pipeline solutions — pipes, fittings, and components — engineered for hospital-grade purity, safety, and compliance.',
    applications: ['Hospital MGPS', 'Oxygen & Nitrous Lines', 'Medical Air Systems'],
    features: [
      'Complete pipeline package — pipes + fittings + components',
      'Hospital-grade purity and safety compliance',
      'Designed for turnkey MGPS installations',
      'Full documentation and batch traceability',
      'Technical support for project execution',
    ],
    specifications: [
      { label: 'Material', value: 'High-purity Copper' },
      { label: 'Scope', value: 'Pipes, Fittings, Components' },
      { label: 'Compliance', value: 'NFPA 99, EN 13348, IS Standards' },
      { label: 'Documentation', value: 'Test Certificates, Compliance Sheets' },
      { label: 'Support', value: 'Technical & Project Assistance' },
    ],
    image: medicalGasPipelineImg,
    imageAlt: 'Medical gas pipeline system components for hospital installations',
  },
];