export interface CertificateDocument {
  image: string
  original: string
}

export interface Certification {
  id: string
  title: string
  issuer: string
  issuedOn: string
  credentialId?: string
  verificationUrl?: string
  verificationNote?: string
  thumbnail: string
  logo: string
  document: CertificateDocument
  category: string
  featured?: boolean
}

export const certifications: Certification[] = [
  {
    id: 'ibm-generative-ai',
    title: 'Generative AI and LLMs: Architecture and Data Preparation',
    issuer: 'IBM · Coursera',
    issuedOn: '2026-09-07',
    credentialId: 'SM5AD7MYEMLD',
    verificationUrl: 'https://www.coursera.org/verify/SM5AD7MYEMLD',
    thumbnail: '/certificates/ibm-generative-ai-thumb.webp',
    logo: '/certificates/ibm-logo.webp',
    document: { image: '/certificates/ibm-generative-ai.webp', original: '/certificates/ibm-generative-ai.pdf' },
    category: 'AI & ML',
    featured: true,
  },
  {
    id: 'infosys-machine-learning',
    title: 'Explore Machine Learning using Python',
    issuer: 'Infosys Springboard',
    issuedOn: '2026-09-03',
    verificationUrl: 'https://verify.onwingspan.com/',
    verificationNote: 'Scan the certificate QR code on the issuer’s verification page.',
    thumbnail: '/certificates/infosys-machine-learning-thumb.webp',
    logo: '/certificates/infosys-logo.webp',
    document: { image: '/certificates/infosys-machine-learning.webp', original: '/certificates/infosys-machine-learning.pdf' },
    category: 'AI & ML',
    featured: true,
  },
  {
    id: 'infosys-exploratory-data-analysis',
    title: 'Exploratory Data Analysis',
    issuer: 'Infosys Springboard',
    issuedOn: '2026-09-03',
    verificationUrl: 'https://verify.onwingspan.com/',
    verificationNote: 'Scan the certificate QR code on the issuer’s verification page.',
    thumbnail: '/certificates/infosys-exploratory-data-analysis-thumb.webp',
    logo: '/certificates/infosys-logo.webp',
    document: { image: '/certificates/infosys-exploratory-data-analysis.webp', original: '/certificates/infosys-exploratory-data-analysis.pdf' },
    category: 'Data Science',
  },
  {
    id: 'hackerrank-sql',
    title: 'SQL (Basic)',
    issuer: 'HackerRank',
    issuedOn: '2025-09-04',
    credentialId: '7EE3054F7709',
    verificationUrl: 'https://www.hackerrank.com/certificates/7ee3054f7709',
    thumbnail: '/certificates/hackerrank-sql-thumb.webp',
    logo: '/certificates/hackerrank-logo.webp',
    document: { image: '/certificates/hackerrank-sql.jpg', original: '/certificates/hackerrank-sql.jpg' },
    category: 'Data Science',
    featured: true,
  },
  {
    id: 'hackerrank-python',
    title: 'Python (Basic)',
    issuer: 'HackerRank',
    issuedOn: '2025-08-26',
    credentialId: '489900490591',
    verificationUrl: 'https://www.hackerrank.com/certificates/489900490591',
    thumbnail: '/certificates/hackerrank-python-thumb.webp',
    logo: '/certificates/hackerrank-logo.webp',
    document: { image: '/certificates/hackerrank-python.jpg', original: '/certificates/hackerrank-python.jpg' },
    category: 'Programming',
  },
  {
    id: 'hackerrank-problem-solving',
    title: 'Problem Solving (Intermediate)',
    issuer: 'HackerRank',
    issuedOn: '2025-10-14',
    credentialId: '7C389F468B23',
    verificationUrl: 'https://www.hackerrank.com/certificates/7c389f468b23',
    thumbnail: '/certificates/hackerrank-problem-solving-thumb.webp',
    logo: '/certificates/hackerrank-logo.webp',
    document: { image: '/certificates/hackerrank-problem-solving.jpg', original: '/certificates/hackerrank-problem-solving.jpg' },
    category: 'Programming',
  },
]
