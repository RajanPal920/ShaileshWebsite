import oilGasImg from '../assets/images/industry-oil-gas.jpg';
import powerEnergyImg from '../assets/images/industry-power-energy.jpg';
import electricalImg from '../assets/images/industry-electrical.jpg';
import automotiveImg from '../assets/images/industry-automotive.jpg';
import constructionImg from '../assets/images/industry-construction.jpg';
import healthcareImg from '../assets/images/industry-healthcare.jpg';


export const industries = [
  {
    id: 'oil-and-gas',
    code: '01',
    name: 'Oil & Gas',
    description:
      'Corrosion-resistant copper instrumentation tubing, process piping elements, and heat-transfer components suited for harsh petrochemical environments.',
    image: oilGasImg,
    imageAlt:
      'Modern oil and gas industrial process piping manifold with valves and pressure instrumentation',
  },
  {
    id: 'power-and-energy',
    code: '02',
    name: 'Power & Energy',
    description:
      'High-conductivity copper conductors, earthing rods, and flat busbar profiles supporting reliable generation, transmission, and substation networks.',
    image: powerEnergyImg,
    imageAlt:
      'High-voltage electrical substation transformer and copper power distribution infrastructure',
  },
  {
    id: 'electrical-and-electronics',
    code: '03',
    name: 'Electrical & Electronics',
    description:
      'Consistent-purity copper strips, terminals, and precision sections engineered for switchgear assemblies, motors, transformers, and connectors.',
    image: electricalImg,
    imageAlt:
      'Precision copper electrical windings, heavy copper busbars, and switchgear assembly',
  },
  {
    id: 'automotive',
    code: '04',
    name: 'Automotive',
    description:
      'Dependable copper tubing, contact components, and thermal management sections built to meet tight automotive and e-mobility tolerances.',
    image: automotiveImg,
    imageAlt:
      'Modern automotive copper thermal management tubing and electric drive winding production line',
  },
  {
    id: 'construction-and-infrastructure',
    code: '05',
    name: 'Construction & Infrastructure',
    description:
      'Long-life copper water distribution lines, architectural flat stock, and structural grounding materials for commercial and civic builds.',
    image: constructionImg,
    imageAlt:
      'Commercial building mechanical core featuring neatly installed copper plumbing risers and manifolds',
  },
  {
    id: 'healthcare-and-medical-gas',
    code: '01',
    name: 'Healthcare & Medical Gas Infrastructure',
    description:
      'Degreased medical-grade copper pipes, precision fittings, and complete medical gas pipeline solutions (MGPS) engineered for hospitals, oxygen supply lines, medical vacuum systems, and healthcare HVAC applications.',
    image: healthcareImg,
    imageAlt:
      'Hospital medical gas pipeline manifold featuring degreased copper pipes and precision fittings',
  },

];
