import { useState } from 'react'
import portfolio from '../data/portfolio'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle')

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('Failed')
      setStatus('sent')
      setForm({ name: '', email: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact">
      <div className="container">
        <h2>Get In Touch</h2>
        <div className="contact-content">
          <div className="contact-info">
            <p>Have a project in mind or just want to say hi? Fill out the form and I'll get back to you as soon as possible.</p>
            <div className="contact-details">
              <div className="contact-item"><span>📧</span><span>{portfolio.personal.email}</span></div>
              <div className="contact-item"><span>📱</span><span>{portfolio.personal.phone}</span></div>
              <div className="contact-item"><span>📍</span><span>{portfolio.personal.location}</span></div>
            </div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <input type="text" name="name" placeholder="Your Name" value={form.name} onChange={handleChange} required />
            <input type="email" name="email" placeholder="Your Email" value={form.email} onChange={handleChange} required />
            <textarea name="message" placeholder="Your Message" rows="5" value={form.message} onChange={handleChange} required />
            <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending...' : 'Send Message'}
            </button>
            {status === 'sent' && <p className="form-success">Message sent successfully!</p>}
            {status === 'error' && <p className="form-error">Failed to send. Please try again.</p>}
          </form>
        </div>
      </div>
    </section>
  )
}
