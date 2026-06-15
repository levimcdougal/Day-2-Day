import { Link } from 'react-router-dom'
import { useRef, useEffect } from 'react'
import g1  from '../assets/IMG1.jpg'
import g2  from '../assets/IMG2.jpg'
import g3  from '../assets/IMG3.jpg'
import g4  from '../assets/IMG4.jpg'
import g5  from '../assets/IMG5.jpg'
import g6  from '../assets/IMG6.jpg'
import g7  from '../assets/IMG7.jpg'
import g8  from '../assets/IMG8.jpg'
import g9  from '../assets/IMG9.jpg'
import g10 from '../assets/IMG10.jpg'
import g11 from '../assets/IMG11.jpg'
import g12 from '../assets/IMG12.jpg'
import g13 from '../assets/IMG13.jpg'
import g14 from '../assets/IMG14.jpg'
import g15 from '../assets/IMG15.jpg'
import g16 from '../assets/IMG16.jpg'
import g17 from '../assets/IMG17.jpg'
import g18 from '../assets/IMG18.jpg'
import g19 from '../assets/IMG19.jpg'
import g20 from '../assets/IMG20.jpg'

const services = [
  {
    title: 'Residential Cleaning',
    desc: 'Your home deserves to be a sanctuary. Our residential cleaning service covers every room, every corner, and every surface — leaving your space fresh, organized, and truly clean.',
    includes: [
      'Kitchen deep clean (counters, appliances, sink)',
      'Bathroom scrubbing and sanitizing',
      'Vacuuming and mopping all floors',
      'Dusting surfaces, blinds, and fans',
      'Bedroom tidying and linen change (on request)',
      'Trash removal throughout',
    ],
  },
  {
    title: 'Commercial Cleaning',
    desc: 'A clean workplace boosts productivity and leaves a lasting impression on clients and visitors. We offer flexible scheduling — including after-hours — to keep your business spotless without disruption.',
    includes: [
      'Common areas, lobbies, and hallways',
      'Restroom deep cleaning and restocking',
      'Workstation and desk sanitizing',
      'Break rooms and kitchen areas',
      'Window sill and glass cleaning',
      'Trash collection and liner replacement',
    ],
  },
  {
    title: 'Move In / Move Out',
    desc: "Moving is stressful enough. Let us handle the cleaning so you can focus on your next chapter. Whether you're leaving a place behind or starting fresh in a new one, we'll make sure every inch is spotless.",
    includes: [
      'Interior cabinet and drawer cleaning',
      'Appliance deep clean inside and out',
      'Baseboards, trim, and windowsills wiped',
      'Walls spot-cleaned where needed',
      'All floors scrubbed and polished',
      'Final walkthrough to ensure nothing is missed',
    ],
  },
  {
    title: 'Church Cleaning',
    desc: 'We keep your place of worship clean, welcoming, and ready for every service. From sanctuaries to fellowship halls, our team handles it all with care and respect.',
    includes: [
      'Sanctuary and chapel cleaning',
      'Fellowship hall and common area cleaning',
      'Restroom sanitation and restocking',
      'Vacuuming and mopping all floor areas',
      'Dusting pews, surfaces, and fixtures',
      'Trash removal and reset for next service',
    ],
  },
  {
    title: 'After Party Cleans',
    desc: "Whether it's a birthday, wedding reception, corporate event, or late-night party — we come in after the fun and leave the space spotless. Fast turnarounds available.",
    includes: [
      'Full venue deep clean post-event',
      'Trash, bottles, and debris removal',
      'Kitchen and bar area cleaned and reset',
      'Restroom scrubbing and sanitizing',
      'Floors vacuumed, swept, and mopped',
      'Tables, chairs, and surfaces wiped down',
    ],
  },
  {
    title: 'And More',
    desc: 'No space is too unique. We bring the same professional standard to a wide range of specialty locations — wherever cleanliness matters, we show up.',
    includes: [
      'Restaurants & dining spaces',
      'Barber shops & salons',
      'Daycares & childcare facilities',
      'Bars & entertainment venues',
      'Hoarder cleans & extreme cleanouts',
    ],
  },
]

const gallery = [g1,g2,g3,g4,g5,g6,g7,g8,g9,g10,g11,g12,g13,g14,g15,g16,g17,g18,g19,g20]

export default function Services() {
  const listRef = useRef(null)
  const galleryRef = useRef(null)

  useEffect(() => {
    const sync = () => {
      if (listRef.current && galleryRef.current) {
        galleryRef.current.style.height = listRef.current.offsetHeight + 'px'
      }
    }
    sync()
    window.addEventListener('resize', sync)
    return () => window.removeEventListener('resize', sync)
  }, [])

  return (
    <main className="page-wrapper">
      <section className="page-hero">
        <h1>What We Offer</h1>
        <p>Day 2 Day — one team, every space, done right.</p>
      </section>

      <section className="section">
        <div className="section-inner">
          <div className="services-split-layout">

            {/* Left — service list */}
            <div className="services-list" ref={listRef}>
              {services.map(({ title, desc, includes }) => (
                <div className="service-list-item" key={title}>
                  <div className="service-list-header">
                    <h2>{title}</h2>
                  </div>
                  <p>{desc}</p>
                  <ul className="service-list-includes">
                    {includes.map(item => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Right — sticky gallery */}
            <div className="services-gallery" ref={galleryRef}>
              <div className="services-gallery-grid">
                {gallery.map((src, i) => (
                  <div className={`sg-item sg-item--${i}`} key={i}>
                    <img src={src} alt={`Cleaning ${i + 1}`} />
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="cta-banner">
        <div className="section-inner">
          <h2>Let's Find the Right Fit</h2>
          <p>Tell us about your space and we'll take care of the rest.</p>
          <Link to="/contact" className="btn-dark">Get In Touch</Link>
        </div>
      </section>
    </main>
  )
}
