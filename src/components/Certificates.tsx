import { useEffect, useId, useRef, useState } from 'react'
import { ArrowUpRight, Maximize2, X, ZoomIn, ZoomOut } from 'lucide-react'
import type { CertificateDocument, Certification } from '../data/certifications'
import { profile } from '../data/profile'
import { localAsset } from '../lib/links'
import { ExternalButton, ExternalLink } from './Common'

const dateFormat = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeZone: 'UTC' })
const minZoom = 100
const maxZoom = 300
const zoomStep = 25

export function LinkedInCertificationsButton() {
  return <ExternalButton href={new URL('details/certifications/', profile.linkedIn).href}>
    View All Certifications on LinkedIn
  </ExternalButton>
}

export function CertificateCard({ certificate, heading: Heading = 'h3' }: { certificate: Certification; heading?: 'h2' | 'h3' }) {
  return <article className="surface credential-card">
    <img className="credential-thumbnail" src={localAsset(certificate.thumbnail)} alt="" width={600} height={386} loading="lazy" decoding="async" />
    <div className="credential-issuer">
      <img src={localAsset(certificate.logo)} alt="" width={64} height={28} loading="lazy" decoding="async" />
      <span>{certificate.issuer}</span>
    </div>
    <Heading>{certificate.title}</Heading>
    <dl className="credential-details">
      <div><dt>Issued</dt><dd><time dateTime={certificate.issuedOn}>{dateFormat.format(new Date(certificate.issuedOn))}</time></dd></div>
      {certificate.credentialId && <div><dt>Credential ID</dt><dd>{certificate.credentialId}</dd></div>}
    </dl>
    <div className="inline-actions">
      <CertificateButton title={certificate.title} document={certificate.document} verificationNote={certificate.verificationNote} />
      <ExternalLink className="button secondary" href={certificate.verificationUrl} aria-label={`Verify Credential for ${certificate.title}`}>
        Verify Credential <ArrowUpRight size={16} />
      </ExternalLink>
    </div>
  </article>
}

export function CertificateButton({ title, document, verificationNote }: { title: string; document: CertificateDocument; verificationNote?: string }) {
  const [open, setOpen] = useState(false)
  const [zoom, setZoom] = useState(minZoom)
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLButtonElement>(null)
  const viewport = useRef<HTMLDivElement>(null)
  const headingId = useId()
  const image = localAsset(document.image)
  const original = localAsset(document.original)

  useEffect(() => {
    if (open && !dialog.current?.open) dialog.current?.showModal()
  }, [open])

  if (!image || !original) return null

  function resetZoom() {
    setZoom(minZoom)
    viewport.current?.scrollTo(0, 0)
  }

  function closePreview() {
    setOpen(false)
    resetZoom()
    opener.current?.focus()
  }

  return <>
    <button ref={opener} className="button secondary" type="button" aria-haspopup="dialog" aria-label={`View Certificate – ${title}`} onClick={() => setOpen(true)}>
      <Maximize2 size={16} /> View Certificate
    </button>
    {open && <dialog ref={dialog} className="certificate-dialog" aria-labelledby={headingId} onClose={closePreview}>
      <div className="certificate-dialog-header">
        <h2 id={headingId}>{title}</h2>
        <button className="icon-button" type="button" aria-label="Close certificate" onClick={() => dialog.current?.close()}><X size={21} /></button>
      </div>
      <div className="certificate-viewport" ref={viewport} tabIndex={0} role="region" aria-label="Certificate preview">
        <img src={image} alt={`${title} certificate`} style={{ width: `${zoom}%` }} data-fit={zoom === minZoom} />
      </div>
      <div className="certificate-toolbar">
        <div className="certificate-zoom" role="group" aria-label="Zoom controls">
          <button className="icon-button" type="button" aria-label="Zoom out" disabled={zoom === minZoom} onClick={() => setZoom(value => Math.max(minZoom, value - zoomStep))}><ZoomOut size={18} /></button>
          <output aria-label="Zoom level">{zoom}%</output>
          <button className="icon-button" type="button" aria-label="Zoom in" disabled={zoom === maxZoom} onClick={() => setZoom(value => Math.min(maxZoom, value + zoomStep))}><ZoomIn size={18} /></button>
          <button className="button secondary" type="button" onClick={resetZoom}>Reset</button>
        </div>
        <a className="button secondary" href={original} target="_blank" rel="noopener noreferrer">
          {original.endsWith('.pdf') ? 'Open original PDF' : 'Open original image'} <ArrowUpRight size={16} />
        </a>
      </div>
      {verificationNote && <p className="certificate-note">{verificationNote}</p>}
    </dialog>}
  </>
}
