import { useState, useEffect, useRef } from 'react'

const TICKET_OPTIONS = [
  { value: 'executive', label: 'Executive Pass · €2,500' },
  { value: 'sponsor', label: 'Sponsor Package · €5,000' },
  { value: 'vip', label: 'VIP Suite Package · €7,500' },
]
const ROOM_OPTIONS = [
  { value: 'shared', label: 'Shared Cabin' },
  { value: 'private', label: 'Private Room' },
  { value: 'suite', label: 'Arctic Suite' },
]
const DIET_OPTIONS = [
  { value: 'standard', label: 'Standard' },
  { value: 'vegetarian', label: 'Vegetarian' },
  { value: 'vegan', label: 'Vegan' },
  { value: 'gluten', label: 'Gluten-Free' },
  { value: 'other', label: 'Other' },
]

const PRICES = { executive: 2500, sponsor: 5000, vip: 7500 }

function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible'))
      },
      { threshold: 0.1 }
    )
    el.querySelectorAll('.reveal').forEach((c) => observer.observe(c))
    return () => el.querySelectorAll('.reveal').forEach((c) => observer.unobserve(c))
  }, [])
  return ref
}

function GetTickets() {
  const formRef = useReveal()
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    company: '',
    phone: '',
    ticketType: '',
    roomPreference: '',
    checkIn: '',
    checkOut: '',
    dietary: 'standard',
    specialRequests: '',
    terms: false,
  })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(null)

  const validate = () => {
    const e = {}
    if (!form.fullName.trim()) e.fullName = true
    if (!form.email.trim()) e.email = true
    if (!form.company.trim()) e.company = true
    if (!form.phone.trim()) e.phone = true
    if (!form.ticketType) e.ticketType = true
    if (!form.roomPreference) e.roomPreference = true
    if (!form.checkIn) e.checkIn = true
    if (!form.checkOut) e.checkOut = true
    if (!form.terms) e.terms = true
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (ev) => {
    ev.preventDefault()
    if (!validate()) return
    setSubmitted({
      name: form.fullName,
      ticketType: form.ticketType,
      total: PRICES[form.ticketType],
    })
  }

  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }))

  return (
    <main className="page-tickets">
      <header className="page-header reveal visible">
        <h1>Reserve Your Space</h1>
        <div className="header-accent" />
      </header>

      <div ref={formRef}>
        <p className="tickets-subhead reveal">
          Seats are strictly limited. Complete the form below to secure your place among
          iGaming&apos;s leading executives.
        </p>

        <form className="tickets-form glass card-radius reveal" onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              className={`glass-input ${errors.fullName ? 'invalid' : ''}`}
              placeholder="Your full name"
              value={form.fullName}
              onChange={(e) => update('fullName', e.target.value)}
            />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              className={`glass-input ${errors.email ? 'invalid' : ''}`}
              placeholder="you@company.com"
              value={form.email}
              onChange={(e) => update('email', e.target.value)}
            />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>Company & Job Title</label>
            <input
              type="text"
              className={`glass-input ${errors.company ? 'invalid' : ''}`}
              placeholder="Company name, Job title"
              value={form.company}
              onChange={(e) => update('company', e.target.value)}
            />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>Phone Number</label>
            <input
              type="tel"
              className={`glass-input ${errors.phone ? 'invalid' : ''}`}
              placeholder="+358 ..."
              value={form.phone}
              onChange={(e) => update('phone', e.target.value)}
            />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>Ticket Type</label>
            <select
              className={`glass-input ${errors.ticketType ? 'invalid' : ''}`}
              value={form.ticketType}
              onChange={(e) => update('ticketType', e.target.value)}
            >
              <option value="">Select ticket type</option>
              {TICKET_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>Room Preference</label>
            <select
              className={`glass-input ${errors.roomPreference ? 'invalid' : ''}`}
              value={form.roomPreference}
              onChange={(e) => update('roomPreference', e.target.value)}
            >
              <option value="">Select room</option>
              {ROOM_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="form-row two-col">
          <div className="form-group">
            <label>Check-in</label>
            <input
              type="date"
              className={`glass-input ${errors.checkIn ? 'invalid' : ''}`}
              value={form.checkIn}
              onChange={(e) => update('checkIn', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Check-out</label>
            <input
              type="date"
              className={`glass-input ${errors.checkOut ? 'invalid' : ''}`}
              value={form.checkOut}
              onChange={(e) => update('checkOut', e.target.value)}
            />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>Dietary Requirements</label>
            <select
              className="glass-input"
              value={form.dietary}
              onChange={(e) => update('dietary', e.target.value)}
            >
              {DIET_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>Special Requests</label>
            <textarea
              className="glass-input"
              rows={4}
              placeholder="Any special requirements or requests..."
              value={form.specialRequests}
              onChange={(e) => update('specialRequests', e.target.value)}
            />
          </div>
        </div>
        <div className="form-row">
          <label className="form-checkbox">
            <input
              type="checkbox"
              checked={form.terms}
              onChange={(e) => update('terms', e.target.checked)}
            />
            <span className={errors.terms ? 'invalid' : ''}>
              I agree to the terms, cancellation policy, and privacy notice
            </span>
          </label>
        </div>
        <button type="submit" className="submit-btn glass pill aurora-border">
          Secure My Place →
        </button>
      </form>
      </div>

      {submitted && (
        <div className="modal-overlay" onClick={() => setSubmitted(null)}>
          <div className="modal glass card-radius aurora-border" onClick={(e) => e.stopPropagation()}>
            <h3>Reservation Confirmed</h3>
            <p>
              Thank you, <strong>{submitted.name}</strong>.
            </p>
            <p>
              <strong>Ticket:</strong> {TICKET_OPTIONS.find((o) => o.value === submitted.ticketType)?.label}
            </p>
            <p>
              <strong>Total:</strong> €{submitted.total.toLocaleString()}
            </p>
            <p className="modal-note">
              We&apos;ll contact you within 24 hours to confirm your reservation.
            </p>
            <button
              type="button"
              className="glass pill"
              onClick={() => setSubmitted(null)}
            >
              Back to Site
            </button>
          </div>
        </div>
      )}
    </main>
  )
}

export default GetTickets
