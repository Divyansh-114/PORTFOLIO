import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { certifications } from '../data/certifications'
import { CertificateCard, LinkedInCertificationsButton } from '../components/Certificates'
import { Filters } from '../components/Common'

const categories = ['All', ...new Set(certifications.map(certificate => certificate.category))]

export default function CertificationsPage() {
  const [selected, setSelected] = useState('All')
  const visible = certifications.filter(certificate => selected === 'All' || certificate.category === selected)

  return <div className="shell subpage">
    <Link className="back-link" to="/#certifications"><ArrowLeft size={16} /> Home</Link>
    <header className="subpage-heading"><h1>Certifications.</h1><p>Credentials in AI, machine learning, data science, and programming.</p></header>
    <Filters items={categories} value={selected} onChange={setSelected} label="Filter credentials" />
    <div className="catalog-grid">
      {visible.map(certificate => <CertificateCard key={certificate.id} certificate={certificate} heading="h2" />)}
    </div>
    <div className="subpage-followup"><LinkedInCertificationsButton /></div>
  </div>
}
