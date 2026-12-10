import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, Download, FileText, Mail } from 'lucide-react'
import { profile } from '../data/profile'
import { localAsset } from '../lib/links'

export default function Resume() {
  const resume = localAsset(profile.resume)
  return <div className="shell subpage">
    <Link className="back-link" to="/"><ArrowLeft size={16} /> Home</Link>
    <header className="subpage-heading"><h1>Resume.</h1><p>{profile.name} · Machine Learning, Data Science & Computer Vision</p></header>
    {resume ? <>
      <div className="inline-actions"><a className="button primary" href={resume} download><Download size={16} /> Download resume</a><a className="button secondary" target="_blank" rel="noopener noreferrer" href={resume}>Open PDF in new tab <ArrowUpRight size={16} /></a></div>
      <iframe className="resume-preview surface" src={resume} title={profile.name + ' resume PDF'} />
    </> : <div className="surface empty-state">
      <span className="tile-icon"><FileText size={25} /></span>
      <h2>Resume currently unavailable</h2><p>Email me for a copy or to discuss an opportunity.</p>
      <a className="button primary" href={'mailto:' + profile.email}><Mail size={17} /> Email {profile.name.split(' ')[0]}</a>
    </div>}
  </div>
}
