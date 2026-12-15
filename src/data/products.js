import copperPipeImg from '../assets/images/copper-pipe.jpg';
import copperFittingsImg from '../assets/images/copper-fittings.jpg';
import copperAcPipeImg from '../assets/images/copper-airconditioner-pipe.jpg';
import copperAcUnitPipeImg from '../assets/images/copper-ac-pipe.jpg';
import medicalGradePipeImg from '../assets/images/medical-grade-copper-pipe.jpg';
import medicalGradeFittingsImg from '../assets/images/medical-grade-copper-fittings.jpg';
import medicalGasPipelineImg from '../assets/images/medical-gas-pipeline.jpg';

/**
 * Product Categories Data
 * --------------------------------------------------------------------------
 * Update titles, summaries, applications, and images here as the
 * official catalogue is finalized.
 */
export const productsCatalogMeta = {
  isProvisionalCatalog: false,
  provisionalLabel: '',
  provisionalNotice: '',
};

export const products = [
  {
    id: 'copper-pipe',
    code: '01',
    name: 'Copper Pipe',
    status: 'Product',
    shortTag: 'Fluid & Thermal Transfer',
    description:
      'Precision-drawn round copper pipes engineered for clean internal surfaces, uniform wall thickness, and dependable service life.',
    applications: ['HVAC & Refrigeration', 'Plumbing & Process Lines', 'Heat Exchange'],
    image: copperPipeImg,
    imageAlt: 'Bundle of bright seamless round copper pipes',
  },
  {
    id: 'copper-fittings',
    code: '02',
    name: 'Copper Fittings',
    status: 'Product',
    shortTag: 'Engineered Components',
    description:
      'Precision-formed copper elbows, couplings, reducers, and tees built to project drawings and tight tolerances.',
    applications: ['Pipeline Assemblies', 'OEM Assemblies', 'Custom Fabrication'],
    image: copperFittingsImg,
    imageAlt: 'Precision-formed copper elbows, tees, couplings and pipe fittings',
  },
  {
    id: 'copper-airconditioner-pipe',
    code: '03',
    name: 'Copper Airconditioner Pipe',
    status: 'Product',
    shortTag: 'HVAC & Refrigeration',
    description:
      'Dedicated copper pipe coils for air-conditioning and refrigeration systems, available in soft and hard temper with clean, leak-free surfaces.',
    applications: ['Air Conditioning Units', 'Refrigeration Lines', 'Split & Window ACs'],
    image: copperAcPipeImg,
    imageAlt: 'Copper air-conditioner pipe coils ready for HVAC installation',
  },
  {
    id: 'copper-ac-pipe',
    code: '04',
    name: 'Copper AC Pipe',
    status: 'Product',
    shortTag: 'Air Conditioning',
    description:
      'High-conductivity copper AC pipes designed for efficient refrigerant flow, corrosion resistance, and long service life in cooling systems.',
    applications: ['Split ACs', 'Cassette & Ducted Units', 'Chiller Lines'],
    image: copperAcUnitPipeImg,
    imageAlt: 'Copper AC pipe sections for air-conditioning systems',
  },
  {
    id: 'medical-grade-copper-pipe',
    code: '05',
    name: 'Medical Grade Copper Pipe',
    status: 'Product',
    shortTag: 'Medical Gas Lines',
    description:
      'Clean, degreased medical-grade copper pipes manufactured to strict cleanliness and dimensional standards for healthcare gas pipeline systems.',
    applications: ['Hospital Gas Lines', 'Medical Vacuum Systems', 'Healthcare Facilities'],
    image: medicalGradePipeImg,
    imageAlt: 'Clean medical-grade copper pipes prepared for hospital gas lines',
  },
  {
    id: 'medical-grade-copper-fittings',
    code: '06',
    name: 'Medical Grade Copper Fittings',
    status: 'Product',
    shortTag: 'Medical Gas Fittings',
    description:
      'Degreased medical-grade copper fittings including elbows, tees, and couplings for clean, leak-tight medical gas installations.',
    applications: ['Medical Gas Pipelines', 'Hospital Manifolds', 'Healthcare Assemblies'],
    image: medicalGradeFittingsImg,
    imageAlt: 'Medical-grade copper fittings for hospital gas pipeline systems',
  },
  {
    id: 'medical-gas-pipeline',
    code: '07',
    name: 'Medical Gas Pipeline',
    status: 'Product',
    shortTag: 'Turnkey Medical Gas Systems',
    description:
      'Complete medical gas pipeline solutions — pipes, fittings, and components — engineered for hospital-grade purity, safety, and compliance.',
    applications: ['Hospital MGPS', 'Oxygen & Nitrous Lines', 'Medical Air Systems'],
    image: medicalGasPipelineImg,
    imageAlt: 'Medical gas pipeline system components for hospital installations',
  },
];