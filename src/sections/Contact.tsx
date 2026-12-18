import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { useForm } from 'react-hook-form'
import type { Resolver } from 'react-hook-form'
import { ArrowUpRight, Check, Copy, LoaderCircle, Mail, MapPin, Send } from 'lucide-react'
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

const sendSuccess = "Thank you for reaching out! Your message has been sent successfully. I'll get back to you soon."
const sendError = 'Something went wrong. Please try again or email me directly.'

export default function Contact() {
  const section = useRef<HTMLElement>(null)
  const inFlight = useRef(false)
  const [ready, setReady] = useState<boolean | null>(null)
  const [copied, setCopied] = useState('')
  const [result, setResult] = useState<{ type: 'success' | 'error'; text: string }>()
  const { register, handleSubmit, reset, formState: { errors, isSubmitting, isValid } } = useForm<ContactInput>({
    resolver: validate,
    mode: 'onChange',
    defaultValues: { name: '', email: '', subject: '', message: '', companyWebsite: '' },
  })

  useEffect(() => {
    const target = section.current
    if (!target) return
    const controller = new AbortController()
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      void fetch('/api/contact', {
        signal: AbortSignal.any([controller.signal, AbortSignal.timeout(6500)]),
      }).then(async response => {
        if (!response.ok) return false
        const data: { enabled?: boolean } = await response.json()
        return data.enabled === true
      }).then(enabled => {
        if (!controller.signal.aborted) setReady(enabled)
      }).catch(() => { if (!controller.signal.aborted) setReady(false) })
    }, { rootMargin: '360px' })
    observer.observe(target)
    return () => {
      observer.disconnect()
      controller.abort()
    }
  }, [])

  async function submit(input: ContactInput) {
    setResult(undefined)
    try {
      const response = await fetch('/api/contact', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(input),
        signal: AbortSignal.timeout(15_000),
      })
      const data: { sent?: boolean } = await response.json()
      if (!response.ok || data.sent !== true) {
        setResult({ type: 'error', text: sendError })
        return
      }
      reset()
      setResult({ type: 'success', text: sendSuccess })
    } catch {
      setResult({ type: 'error', text: sendError })
    }
  }

  async function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (inFlight.current) return
    inFlight.current = true
    try {
      await handleSubmit(submit)(event)
    } catch {
      setResult({ type: 'error', text: sendError })
    } finally {
      inFlight.current = false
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
      {ready === null ? <div className="surface contact-form contact-alternative">
        <p role="status" className="form-availability">Checking form availability…</p>
      </div> : ready === false ? <div className="surface contact-form contact-alternative">
        <h3>Email me directly</h3>
        <p>Send questions about internships, projects or collaborations to my inbox.</p>
        <a className="button secondary" href={'mailto:' + profile.email}><Mail size={16} aria-hidden="true" /> Open your email app <ArrowUpRight size={15} aria-hidden="true" /></a>
      </div> : <form className="surface contact-form" onSubmit={submitForm} noValidate>
        <h3>Send a message</h3>
        <p className="form-availability">All fields are required.</p>
        <div className="form-fields">
          {fields.map(field => {
            const error = errors[field.name]?.message
            const attrs = { id: 'contact-' + field.name, placeholder: field.placeholder, maxLength: field.max, required: true, readOnly: isSubmitting, 'aria-invalid': Boolean(error), 'aria-describedby': error ? 'error-' + field.name : undefined, ...register(field.name) }
            return <div key={field.name} className={field.name === 'subject' || field.name === 'message' ? 'wide' : undefined}>
              <label htmlFor={attrs.id}>{field.label}</label>
              {field.name === 'message' ? <textarea {...attrs} rows={4} /> : <input {...attrs} type={field.name === 'email' ? 'email' : 'text'} autoComplete={'autoComplete' in field ? field.autoComplete : undefined} />}
              {error && <p className="field-error" id={'error-' + field.name}>{error}</p>}
            </div>
          })}
        </div>
        <div className="form-trap" aria-hidden="true"><label htmlFor="company-website">Company website</label><input id="company-website" tabIndex={-1} autoComplete="off" {...register('companyWebsite')} /></div>
        <button disabled={!isValid || isSubmitting} className="button primary" type="submit" aria-busy={isSubmitting}>
          {isSubmitting ? <>Sending… <LoaderCircle className="contact-spinner" size={16} aria-hidden="true" /></> : <>Send message <Send size={16} aria-hidden="true" /></>}
        </button>
        {result && <p className={'form-result ' + result.type} role={result.type === 'error' ? 'alert' : 'status'}>{result.text}</p>}
      </form>}
    </div>
  </section>
}
