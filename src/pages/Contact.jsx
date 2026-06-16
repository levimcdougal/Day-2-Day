import { useState } from 'react'
import { Phone, MessageSquare, Mail, ClipboardList, CalendarCheck, Sparkles, ThumbsUp, ChevronDown } from 'lucide-react'
import phoneImg from '../assets/phone.png'
import emailImg from '../assets/en.png'
import mesImg from '../assets/mes.png'

const contactMethods = [
  {
    Icon: Phone,
    image: phoneImg,
    label: 'Call Us',
    value: '216-565-5770',
    desc: 'Give us a call anytime during business hours. We love hearing from you.',
    btnLabel: 'Call Now',
    href: 'tel:+12165655770',
  },
  {
    Icon: MessageSquare,
    image: mesImg,
    label: 'Text Us',
    value: '216-565-5770',
    desc: "Prefer to text? Send us a message and we'll get back to you quickly.",
    btnLabel: 'Send a Text',
    href: 'sms:+12165655770',
  },
  {
    Icon: Mail,
    image: emailImg,
    label: 'Email Us',
    value: 'day2daycleaningservices@yahoo.com',
    smallValue: true,
    desc: 'Drop us an email for quotes, questions, or scheduling.',
    btnLabel: 'Send Email',
    href: 'mailto:day2daycleaningservices@yahoo.com',
  },
]

const steps = [
  {
    Icon: Phone,
    step: '01',
    title: 'Reach Out',
    desc: "Call, text, or email us to tell us about your space and what you need. We'll get back to you promptly.",
  },
  {
    Icon: CalendarCheck,
    step: '02',
    title: 'Schedule Your Clean',
    desc: "We'll find a date and time that works for you. No complicated booking — just a quick conversation.",
  },
  {
    Icon: Sparkles,
    step: '03',
    title: 'We Show Up & Clean',
    desc: "Our team arrives on time, fully equipped, and gets to work. You don't have to lift a finger.",
  },
  {
    Icon: ThumbsUp,
    step: '04',
    title: 'Enjoy Your Space',
    desc: "Walk into a spotless home or business and enjoy the results. We're not done until you're happy.",
  },
]

const faqs = [
  {
    q: 'How do I get a quote?',
    a: "Simply call, text, or email us with details about your space — square footage, number of rooms, and the type of clean you need. We'll give you a fair, transparent quote with no hidden fees.",
  },
  {
    q: 'Do I need to be home during the cleaning?',
    a: "Not at all. Many of our clients provide access and go about their day. We're fully insured and trustworthy, so you can have peace of mind whether you're home or not.",
  },
  {
    q: 'What cleaning products do you use?',
    a: 'We use eco-friendly, non-toxic cleaning products that are safe for kids, pets, and the environment — without sacrificing results.',
  },
  {
    q: 'How far in advance should I book?',
    a: "We recommend booking at least 48 hours in advance, but we do our best to accommodate last-minute requests. Give us a call and we'll see what we can do.",
  },
  {
    q: 'Do you offer recurring cleaning services?',
    a: 'Yes! We offer weekly, bi-weekly, and monthly recurring cleans at discounted rates. Consistency means a consistently clean space.',
  },
  {
    q: "What if I'm not satisfied with the clean?",
    a: "Your satisfaction is our priority. If something wasn't done to your standard, let us know within 24 hours and we'll come back to make it right — at no extra charge.",
  },
]

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={`faq-item${open ? ' open' : ''}`}>
      <button className="faq-question" onClick={() => setOpen(o => !o)}>
        <span>{q}</span>
        <ChevronDown size={18} strokeWidth={2} className="faq-chevron" />
      </button>
      {open && <p className="faq-answer">{a}</p>}
    </div>
  )
}

export default function Contact() {
  return (
    <main className="page-wrapper">
      <section className="page-hero">
        <h1>Let's Talk</h1>
        <p>Reach out to the Day 2 Day team — we're here and ready to help.</p>
      </section>

      {/* Contact Cards */}
      <section className="section">
        <div className="section-inner">
          <div className="contact-intro">
            <h2>Reach Out</h2>
            <p>No forms, no fuss. Just pick up the phone or send us a message.</p>
          </div>

          <div className="contact-cards">
            {contactMethods.map(({ Icon, image, label, value, smallValue, desc, btnLabel, href }) => (
              <div className="contact-card" key={label}>
                {image
                  ? <img src={image} alt={label} style={{ width: 72, height: 72, objectFit: 'contain' }} />
                  : <div className="contact-card-icon"><Icon size={30} color="var(--black)" strokeWidth={1.75} /></div>}

                <h3>{label}</h3>
                <div className="contact-card-value" style={smallValue ? { fontSize: '15px', whiteSpace: 'nowrap' } : {}}>{value}</div>
                <p className="contact-card-desc">{desc}</p>
                <a href={href} className="contact-card-btn">{btnLabel}</a>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* Business Hours Banner */}
      <section className="hours-banner">
        <p className="hours-banner-label">Business Hours</p>
        <div className="hours-banner-cols">
          <div className="hours-banner-col">
            <span className="hours-banner-day">Monday – Friday</span>
            <span className="hours-banner-time">8:00 AM – 6:00 PM</span>
          </div>
          <div className="hours-banner-divider" />
          <div className="hours-banner-col">
            <span className="hours-banner-day">Saturday</span>
            <span className="hours-banner-time">9:00 AM – 4:00 PM</span>
          </div>
          <div className="hours-banner-divider" />
          <div className="hours-banner-col">
            <span className="hours-banner-day">Sunday</span>
            <span className="hours-banner-time">By Appointment</span>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="section-inner">
          <div className="section-header" style={{ textAlign: 'center' }}>
            <p className="section-label">FAQ</p>
            <h2 className="section-title">Got Questions?</h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>
              Everything you need to know before your first clean. Still not sure? Just reach out.
            </p>
          </div>
          <div className="faq-list">
            {faqs.map(({ q, a }) => (
              <FaqItem key={q} q={q} a={a} />
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
