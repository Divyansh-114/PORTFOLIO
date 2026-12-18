import { useEffect, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import type { Resolver } from 'react-hook-form'
import { ArrowUpRight, Check, Copy, Mail, MapPin, Send } from 'lucide-react'
import { profile } from '../data/profile'
import type { ContactInput } from '../lib/contact-schema'
import { SocialLinks } from '../components/Common'

const fields = [
  { name: 'name', label: 'Full name', placeholder: 'Your name', autoComplete: 'name', max: 80 },
  { name: 'email', label: 'Email address', placeholder: 'you@example.com', autoComplete: 'email', max: 254 },
  { name: 'subject', label: 'Subject', placeholder: 'What would you like to discuss?', max: 120 },
  { name: 'message', label: 'Message', placeholder: 'Tell me about the opportunity or project…', max: 3000 },
] as const

const validate: Resolver<ContactInput> = async (...args) => {
  const [{ zodResolver }, { contactSchema }] = await Promise.all([import('@hookform/resolvers/zod'), import('../lib/contact-schema')])
  return zodResolver(contactSchema)(...args)
}

export default function Contact() {
  const section = useRef<HTMLElement>(null)
  const [ready, setReady] = useState<boolean | null>(null)
  const [copied, setCopied] = useState('')
  const [result, setResult] = useState<{ type: 'success' | 'error'; text: string }>()
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ContactInput>({
    resolver: validate,
    defaultValues: { name: '', email: '', subject: '', message: '', companyWebsite: '' },
  })

  useEffect(() => {
    const target = section.current
    if (!target) return
    const controller = new AbortController()
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      void fetch('/api/contact', { signal: controller.signal }).then(async response => {
        if (!response.ok) return false
        const data: { enabled?: boolean } = await response.json()
        return data.enabled === true
      }).then(setReady).catch(() => { if (!controller.signal.aborted) setReady(false) })
    }, { rootMargin: '360px' })
    observer.observe(target)
    return () => {
      observer.disconnect()
      controller.abort()
    }
  }, [])

  async function submit(input: ContactInput) {
    setResult(undefined)
    if (ready !== true) return
    try {
      const response = await fetch('/api/contact', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(input),
        signal: AbortSignal.timeout(15_000),
      })
      const data: { sent?: boolean; error?: string } = await response.json()
      if (!response.ok || data.sent !== true) {
        setResult({ type: 'error', text: data.error || 'The message could not be sent. You can email me directly.' })
        return
      }
      reset()
      setResult({ type: 'success', text: 'Message sent. Thanks for reaching out.' })
    } catch {
      setResult({ type: 'error', text: 'Delivery could not be confirmed. You can email me directly.' })
    }
  }

  return <section ref={section} className="page-section contact-section shell" id="contact" aria-labelledby="contact-title">
    <div className="contact-grid">
      <div className="contact-intro">
        <p className="eyebrow"><span />Contact</p>
        <h2 id="contact-title">Let’s Build Something Intelligent Together.</h2>
        <p>{profile.contactCopy}</p>
        <div className="contact-link"><Mail size={18} /><a href={'mailto:' + profile.email}>{profile.email} <ArrowUpRight size={15} /></a>
          <button className="icon-button" onClick={async () => {
            try { await navigator.clipboard.writeText(profile.email); setCopied('Email address copied.') }
            catch { setCopied('Copy unavailable. Use the email link above.') }
          }} type="button" aria-label="Copy email address">{copied === 'Email address copied.' ? <Check size={17} /> : <Copy size={17} />}</button>
        </div>
        <p role="status" className="copy-status">{copied}</p>
        <div className="contact-link"><MapPin size={18} />{profile.location}</div>
        <SocialLinks labels />
      </div>
      <form className="surface contact-form" onSubmit={handleSubmit(submit)} noValidate>
        <h3>Send a message</h3>
        <p id="contact-availability" role="status" className="form-availability">
          {ready === null ? 'Checking form availability…' : ready ? 'All fields are required.' : <>Email delivery requires configuration. <a href={'mailto:' + profile.email}>Email me directly <ArrowUpRight size={13} /></a>.</>}
        </p>
        <div className="form-fields">
          {fields.map(field => {
            const error = errors[field.name]?.message
            const attrs = { id: 'contact-' + field.name, placeholder: field.placeholder, maxLength: field.max, required: true, 'aria-invalid': Boolean(error), 'aria-describedby': error ? 'error-' + field.name : undefined, ...register(field.name) }
            return <div key={field.name} className={field.name === 'subject' || field.name === 'message' ? 'wide' : undefined}>
              <label htmlFor={attrs.id}>{field.label}</label>
              {field.name === 'message' ? <textarea {...attrs} rows={4} /> : <input {...attrs} type={field.name === 'email' ? 'email' : 'text'} autoComplete={'autoComplete' in field ? field.autoComplete : undefined} />}
              {error && <p className="field-error" id={'error-' + field.name}>{error}</p>}
            </div>
          })}
        </div>
        <div className="form-trap" aria-hidden="true"><label htmlFor="company-website">Company website</label><input id="company-website" tabIndex={-1} autoComplete="off" {...register('companyWebsite')} /></div>
        <button disabled={ready !== true || isSubmitting} className="button primary" type="submit" aria-describedby="contact-availability">{isSubmitting ? 'Sending…' : 'Send message'} <Send size={16} /></button>
        {result && <p className={'form-result ' + result.type} role={result.type === 'error' ? 'alert' : 'status'}>{result.text}</p>}
      </form>
    </div>
  </section>
}
