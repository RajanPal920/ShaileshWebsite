// src/data/certificates.js
// Actual PDF files ko `public/certificates/` folder me rakhein,
// aur yahan `fileUrl` update karein (e.g. '/certificates/iso-9001.pdf')

export const certificatesMeta = {
    title: 'Quality & Compliance Certifications',
    subtitle:
        'Shailesh Copper Industries is ISO 9001:2015 certified — our quality management systems are audited and compliant with international standards for copper manufacturing and export.',
};

export const certificates = [
    {
        id: 'iso-9001-2015',
        code: 'CERT-01',
        title: 'ISO 9001:2015',
        subtitle: 'Quality Management System',
        issuer: 'International Certification Body',
        description:
            'Certified quality management system covering manufacturing, inspection, and dispatch of copper pipes, fittings, and medical-grade copper products.',
        scope: ['Manufacturing', 'Quality Control', 'Export Operations'],
        validity: 'Valid — Renewed Annually',
        fileUrl: '/certificates/iso-9001-2015.pdf', // ← apna PDF path yahan daalein
        status: 'Active',
    },
    {
        id: 'rohs-compliance',
        code: 'CERT-02',
        title: 'RoHS Compliance',
        subtitle: 'Restriction of Hazardous Substances',
        issuer: 'Compliance Testing Agency',
        description:
            'Confirms that our copper materials and components meet RoHS restrictions on hazardous substances for electrical and electronic applications.',
        scope: ['Electrical & Electronics', 'Material Purity'],
        validity: 'Valid',
        fileUrl: '/certificates/rohs-compliance.pdf', // ← apna PDF path
        status: 'Active',
    },
    {
        id: 'reach-compliance',
        code: 'CERT-03',
        title: 'REACH Compliance',
        subtitle: 'EU Chemical Safety Regulation',
        issuer: 'Compliance Testing Agency',
        description:
            'Demonstrates compliance with REACH regulation for safe chemical substances in copper products supplied to European markets.',
        scope: ['European Union', 'Chemical Safety'],
        validity: 'Valid',
        fileUrl: '/certificates/reach-compliance.pdf', // ← apna PDF path
        status: 'Active',
    },
    {
        id: 'material-test-certificate',
        code: 'CERT-04',
        title: 'Material Test Certificate',
        subtitle: 'Chemical & Physical Properties',
        issuer: 'In-house QC Lab',
        description:
            'Batch-wise material test certificates covering copper purity, dimensional accuracy, and mechanical properties for industrial applications.',
        scope: ['Purity %', 'Tensile Strength', 'Dimensional Check'],
        validity: 'Per Batch',
        fileUrl: '/certificates/material-test-certificate.pdf', // ← apna PDF path
        status: 'Active',
    },
];