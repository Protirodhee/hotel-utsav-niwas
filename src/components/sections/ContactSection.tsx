import { useState, useCallback, type FormEvent } from 'react';
import { Phone, Mail, MessageSquare } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import ScrollReveal from '../ui/ScrollReveal';
import type { ContactConfig, HotelInfo, BusinessHours } from '../../types';

interface ContactSectionProps {
  contact: ContactConfig;
  hotel: HotelInfo;
  businessHours: BusinessHours;
}

export default function ContactSection({ contact, hotel, businessHours }: ContactSectionProps) {
  const [name, setName]       = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests]   = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = useCallback((e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const parts: string[] = [`Hello, I would like to enquire about a stay at ${hotel.name}.`];
    if (name)     parts.push(`My name is ${name}.`);
    if (checkIn)  parts.push(`Planned check-in: ${checkIn}.`);
    if (checkOut) parts.push(`Planned check-out: ${checkOut}.`);
    if (guests)   parts.push(`Number of guests: ${guests}.`);
    if (message)  parts.push(message);
    const url = `https://wa.me/${hotel.whatsapp}?text=${encodeURIComponent(parts.join(' '))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }, [name, checkIn, checkOut, guests, message, hotel.name, hotel.whatsapp]);

  const labelClass = 'block font-sans text-label font-medium tracking-[0.06em] uppercase mb-2 text-brass';

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-haveli-night section-padding texture-noise"
    >
      <div className="content-container">
        <ScrollReveal className="mb-14">
          <SectionHeading
            id="contact-heading"
            label="Contact"
            title={contact.headline}
            subtitle={contact.subtext}
            align="center"
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16 items-start max-w-4xl mx-auto">

          {/* Enquiry form */}
          <ScrollReveal className="lg:col-span-3" direction="up" delay={0}>
            <form
              onSubmit={handleSubmit}
              aria-label="Enquiry form — submitting opens WhatsApp with your details"
              noValidate
            >
              <div className="flex flex-col gap-5">
                <div>
                  <label htmlFor="contact-name" className={labelClass}>Your Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="How shall we address you?"
                    className="input-haveli"
                    aria-describedby="contact-form-note"
                  />
                </div>

                {contact.formFields.showDates && (
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-checkin" className={labelClass}>Check-in</label>
                      <input
                        id="contact-checkin"
                        type="date"
                        value={checkIn}
                        onChange={e => setCheckIn(e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                        className="input-haveli"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-checkout" className={labelClass}>Check-out</label>
                      <input
                        id="contact-checkout"
                        type="date"
                        value={checkOut}
                        onChange={e => setCheckOut(e.target.value)}
                        min={checkIn || new Date().toISOString().split('T')[0]}
                        className="input-haveli"
                      />
                    </div>
                  </div>
                )}

                {contact.formFields.showGuestCount && (
                  <div>
                    <label htmlFor="contact-guests" className={labelClass}>Guests</label>
                    <select
                      id="contact-guests"
                      value={guests}
                      onChange={e => setGuests(e.target.value)}
                      className="input-haveli"
                    >
                      <option value="">Select number of guests</option>
                      {[1, 2, 3, 4, 5, 6].map(n => (
                        <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                      ))}
                    </select>
                  </div>
                )}

                {contact.formFields.showMessage && (
                  <div>
                    <label htmlFor="contact-message" className={labelClass}>
                      Message <span className="normal-case text-parchment-dim/60 font-normal tracking-normal">(optional)</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={e => setMessage(e.target.value)}
                      placeholder="Any specific requirements or questions?"
                      className="input-haveli resize-none"
                    />
                  </div>
                )}

                <p id="contact-form-note" className="font-sans text-sm text-parchment-dim/70 leading-relaxed">
                  Submitting opens WhatsApp with your details pre-filled. We respond within a few hours.
                </p>

                <button
                  type="submit"
                  className="btn-primary w-full justify-center focus-visible:outline-none focus-visible:shadow-brass-glow"
                  aria-label="Send enquiry via WhatsApp"
                >
                  <MessageSquare size={14} strokeWidth={1.5} aria-hidden="true" />
                  Send Enquiry via WhatsApp
                </button>
              </div>
            </form>
          </ScrollReveal>

          {/* Contact info */}
          <ScrollReveal className="lg:col-span-2" direction="up" delay={0.15}>
            <div className="flex flex-col gap-8">
              {/* Direct contact */}
              <div>
                <h3 className="font-sans text-label font-medium tracking-[0.12em] uppercase text-marigold mb-4">
                  Direct Contact
                </h3>
                <ul className="flex flex-col gap-4" role="list">
                  <li>
                    <a
                      href={`tel:${hotel.phone.replace(/\s/g, '')}`}
                      className="flex items-center gap-3 group"
                      aria-label={`Call reception: ${hotel.phone}`}
                    >
                      <div
                        className="w-9 h-9 rounded-sm flex items-center justify-center flex-shrink-0 transition-colors duration-250"
                        style={{
                          backgroundColor: '#241A0F',
                          border: '1px solid rgba(74,52,32,0.7)',
                        }}
                      >
                        <Phone size={13} strokeWidth={1.5} className="text-brass group-hover:text-marigold transition-colors duration-250" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="font-sans text-sm font-medium text-parchment group-hover:text-lantern transition-colors duration-250">
                          Call Reception
                        </p>
                        <p className="font-sans text-label text-parchment-dim">{hotel.phone}</p>
                      </div>
                    </a>
                  </li>
                  <li>
                    <a
                      href={`mailto:${hotel.email}`}
                      className="flex items-center gap-3 group"
                      aria-label={`Email: ${hotel.email}`}
                    >
                      <div
                        className="w-9 h-9 rounded-sm flex items-center justify-center flex-shrink-0 transition-colors duration-250"
                        style={{
                          backgroundColor: '#241A0F',
                          border: '1px solid rgba(74,52,32,0.7)',
                        }}
                      >
                        <Mail size={13} strokeWidth={1.5} className="text-brass group-hover:text-marigold transition-colors duration-250" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="font-sans text-sm font-medium text-parchment group-hover:text-lantern transition-colors duration-250">
                          Email Us
                        </p>
                        <p className="font-sans text-label text-parchment-dim">{hotel.email}</p>
                      </div>
                    </a>
                  </li>
                </ul>
              </div>

              {/* Hours */}
              <div>
                <h3 className="font-sans text-label font-medium tracking-[0.12em] uppercase text-marigold mb-4">
                  Hours
                </h3>
                <ul className="flex flex-col gap-2" role="list">
                  {[
                    ['Front Desk',  businessHours.frontDesk],
                    ['Check-in',    businessHours.checkIn],
                    ['Check-out',   businessHours.checkOut],
                    ...(businessHours.breakfastStart
                      ? [['Breakfast', `${businessHours.breakfastStart} – ${businessHours.breakfastEnd}`]]
                      : []),
                  ].map(([label, value]) => (
                    <li key={label} className="flex items-center justify-between gap-4" style={{ borderBottom: '1px solid rgba(74,52,32,0.3)', paddingBottom: '0.4rem' }}>
                      <span className="font-sans text-sm text-parchment-dim">{label}</span>
                      <span className="font-sans text-sm font-medium text-parchment">{value}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Address */}
              <div>
                <h3 className="font-sans text-label font-medium tracking-[0.12em] uppercase text-marigold mb-3">
                  Address
                </h3>
                <address
                  className="not-italic p-4 font-sans text-sm text-parchment-dim leading-relaxed"
                  style={{
                    backgroundColor: '#241A0F',
                    border: '1px solid rgba(74,52,32,0.6)',
                    borderRadius: '4px',
                  }}
                >
                  {hotel.address.street}, {hotel.address.area}<br />
                  {hotel.address.city}, {hotel.address.state} {hotel.address.pincode}
                </address>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
