import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Command } from 'cmdk'
import { ArrowRight, ArrowUp, Download, FileText, FolderOpen, Mail, MoonStar, Search, X } from 'lucide-react'
import { profile } from '../data/profile'
import { projects } from '../data/projects'
import { navigation, sectionUrl } from '../lib/navigation'
import { localAsset } from '../lib/links'
import { socialLinks } from './Common'

export default function Palette({ open, close, toggleTheme }: { open: boolean; close: (restoreFocus?: boolean) => void; toggleTheme: () => void }) {
  const navigate = useNavigate()
  const [notice, setNotice] = useState('')
  const resume = localAsset(profile.resume)

  function go(path: string) {
    close(false)
    navigate(path)
  }

  return <>
    <Command.Dialog open={open} onOpenChange={value => { if (!value) close() }} label="Portfolio command palette" overlayClassName="palette-overlay" contentClassName="palette-dialog">
      <div className="palette-input"><Search size={20} /><Command.Input placeholder="Search pages, projects or actions…" aria-label="Search pages, projects or actions" /><button className="icon-button" type="button" onClick={() => close()} aria-label="Close command palette"><X size={18} /></button></div>
      <Command.List>
        <Command.Empty>No commands found.</Command.Empty>
        <Command.Group heading="Navigation">
          {navigation.map(item => <Command.Item key={item.label} onSelect={() => go(sectionUrl(item.hash))}><ArrowRight size={16} /> Go to {item.label}</Command.Item>)}
          <Command.Item onSelect={() => go('/certifications')}><ArrowRight size={16} /> Browse all certifications</Command.Item>
        </Command.Group>
        <Command.Group heading="Project case studies">
          {projects.map(project => <Command.Item key={project.id} keywords={[project.category, ...project.filters]} onSelect={() => go('/projects/' + project.slug)}><FolderOpen size={16} />{project.title}</Command.Item>)}
        </Command.Group>
        <Command.Group heading="Quick actions">
          <Command.Item onSelect={() => go('/resume')}><FileText size={16} /> View Resume</Command.Item>
          {resume && <Command.Item onSelect={() => {
            const anchor = document.createElement('a')
            anchor.href = resume
            anchor.download = ''
            anchor.click()
            close()
          }}><Download size={16} /> Download Resume</Command.Item>}
          {socialLinks.filter(link => link.label !== 'Email').map(({ label, href, Icon }) => <Command.Item key={label} onSelect={() => { window.open(href, '_blank', 'noopener,noreferrer'); close() }}><Icon size={16} /> Open {label}</Command.Item>)}
          <Command.Item onSelect={() => {
            void navigator.clipboard.writeText(profile.email).then(
              () => setNotice('Email address copied.'),
              () => setNotice('Email address: ' + profile.email),
            )
            close()
          }}><Mail size={16} /> Copy Email Address</Command.Item>
          <Command.Item onSelect={() => { toggleTheme(); close() }}><MoonStar size={16} /> Toggle Dark/Light Theme</Command.Item>
          <Command.Item onSelect={() => { window.scrollTo({ top: 0, behavior: 'auto' }); close(false); document.getElementById('main-content')?.focus({ preventScroll: true }) }}><ArrowUp size={16} /> Scroll to Top</Command.Item>
        </Command.Group>
      </Command.List>
      <div className="palette-hint"><span><kbd>↑</kbd> <kbd>↓</kbd> Navigate</span><span><kbd>Enter</kbd> Select</span><span><kbd>Esc</kbd> Close</span></div>
    </Command.Dialog>
    {notice && <div className="toast" role="status">{notice}<button className="icon-button" type="button" onClick={() => setNotice('')} aria-label="Dismiss notification"><X size={16} /></button></div>}
  </>
}
