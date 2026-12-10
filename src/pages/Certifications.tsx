import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, Award, Download, Maximize2, X } from 'lucide-react'
import { certifications, type Certification } from '../data/certifications'
import { profile } from '../data/profile'
import { externalUrl, localAsset } from '../lib/links'
import { ExternalButton, ExternalLink, Filters } from '../components/Common'

export default function CertificationsPage() {
  const [selected, setSelected] = useState('All')
  const [preview, setPreview] = useState<Certification>()
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (preview && !dialog.current?.open) dialog.current?.showModal()
  }, [preview])

  return <div className="shell subpage">
    <Link className="back-link" to="/#certifications"><ArrowLeft size={16} /> Home</Link>
    <header className="subpage-heading"><h1>Certifications.</h1><p>Professional credentials and certificates.</p></header>
    {certifications.length ? <>
      <Filters items={['All', ...new Set(certifications.map(cert => cert.category).filter(Boolean))]} value={selected} onChange={setSelected} label="Filter credentials" />
      <div className="catalog-grid">{certifications.filter(cert => selected === 'All' || cert.category === selected).map(cert => {
        const image = localAsset(cert.certificateImage)
        const pdf = localAsset(cert.certificatePdf)
        return <article key={cert.id} className="surface credential-card">
          {image ? <img src={image} alt={cert.title + ' certificate'} width={420} height={270} loading="lazy" /> : <span className="tile-icon"><Award size={23} /></span>}
          <h2>{cert.title}</h2><p>{cert.issuingOrganization}</p>
          {cert.issueDate && <p>Issued {cert.issueDate}</p>}
          {cert.expirationDate && <p>Expires {cert.expirationDate}</p>}
          {cert.credentialId && <p>Credential ID {cert.credentialId}</p>}
          <div className="inline-actions">
            {(image || pdf) && <button className="button secondary" onClick={event => { opener.current = event.currentTarget; setPreview(cert) }} type="button"><Maximize2 size={16} /> Preview</button>}
            {pdf && <a className="button secondary" href={pdf} download><Download size={16} /> PDF</a>}
            {externalUrl(cert.credentialUrl) && <ExternalLink className="button secondary" href={cert.credentialUrl}>Verify <ArrowUpRight size={16} /></ExternalLink>}
          </div>
        </article>
      })}</div>
    </> : <div className="surface empty-state"><span className="tile-icon"><Award size={25} /></span><h2>Credentials on LinkedIn</h2><p>Find available certificates and credential details on my LinkedIn profile.</p><ExternalButton href={profile.linkedIn}>View LinkedIn profile</ExternalButton></div>}
    {certifications.length > 0 && <div className="subpage-followup"><ExternalButton href={profile.linkedIn}>View LinkedIn profile</ExternalButton></div>}
    <dialog ref={dialog} className="certificate-dialog" aria-labelledby="certificate-dialog-title" onClose={() => { setPreview(undefined); opener.current?.focus() }}>
      {preview && <>
        <div className="dialog-bar"><h2 id="certificate-dialog-title">{preview.title}</h2><button className="icon-button" type="button" aria-label="Close preview" onClick={() => dialog.current?.close()}><X size={21} /></button></div>
        {localAsset(preview.certificateImage) ? <img src={preview.certificateImage} alt={preview.title + ' certificate'} /> : <iframe title={preview.title + ' certificate PDF'} src={localAsset(preview.certificatePdf)} />}
        {localAsset(preview.certificatePdf) && <a className="button secondary" href={preview.certificatePdf} target="_blank" rel="noopener noreferrer">Open PDF <ArrowUpRight size={16} /></a>}
      </>}
    </dialog>
  </div>
}
