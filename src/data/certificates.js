// src/data/certificates.js
import gstCertificatePdf from '../assets/certificates/GST-certificates.pdf';
import msmeCertificatePdf from '../assets/certificates/MSME-certificates.pdf';

export const certificatesMeta = {
    title: 'Quality & Compliance Certifications',
    subtitle:
        'Shailesh Copper Industries is registered and compliant with official government certifications — view or download our verified GST and MSME certificates below.',
};

export const certificates = [
    {
        id: 'gst-certificate',
        code: 'CERT-01',
        title: 'GST Certificate',
        subtitle: 'Goods and Services Tax Registration',
        issuer: 'Government of India — GST Department',
        description:
            'Official Goods and Services Tax (GST) registration certificate verifying Shailesh Copper Industries as a registered tax-compliant business entity.',
        scope: ['Tax Compliance', 'Domestic Supply', 'Export Documentation'],
        validity: 'Active',
        fileUrl: gstCertificatePdf,
        status: 'Active',
    },
    {
        id: 'msme-certificate',
        code: 'CERT-02',
        title: 'MSME Certificate',
        subtitle: 'Udyam Registration — Ministry of MSME',
        issuer: 'Ministry of Micro, Small and Medium Enterprises',
        description:
            'Official MSME (Udyam) registration certificate recognizing Shailesh Copper Industries under the Government of India enterprise framework.',
        scope: ['Manufacturing', 'Enterprise Registration', 'Verified Entity'],
        validity: 'Active',
        fileUrl: msmeCertificatePdf,
        status: 'Active',
    },
];
