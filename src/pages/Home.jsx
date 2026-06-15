import { Link } from 'react-router-dom'
import { Home, Building2, Package, Church, Star, LayoutGrid } from 'lucide-react'
import heroImg from '../assets/home.jpg'
import houseImg from '../assets/house.png'
import churchImg from '../assets/church.png'
import officeImg from '../assets/of.png'
import moveImg from '../assets/move.png'
import b1 from '../assets/b1.jpg'
import b2 from '../assets/b2.jpg'
import b3 from '../assets/b3.jpg'
import b4 from '../assets/b4.jpg'
import a1 from '../assets/a1.jpg'
import a2 from '../assets/a2.jpg'
import a3 from '../assets/a3.jpg'
import a4 from '../assets/a4.jpg'

const beforeAfter = [
  { before: b1, after: a1 },
  { before: b2, after: a2 },
  { before: b3, after: a3 },
  { before: b4, after: a4 },
]

const reviews = [
  {
    name: 'Sarah M.',
    type: 'Residential Client',
    text: 'Absolutely incredible service. My house has never looked this clean. They were on time, thorough, and paid attention to every detail. Will definitely book again!',
  },
  {
    name: 'James T.',
    type: 'Airbnb Host',
    text: 'I use them for all my Airbnb turnovers and my guests consistently rave about how clean the place is. They are fast, reliable, and my listings stay at 5 stars.',
  },
  {
    name: 'Maria L.',
    type: 'Move-Out Clean',
    text: 'Hired them for a move-out clean and got my full deposit back. The place looked better than when I moved in. Highly recommend to anyone moving!',
  },
  {
    name: 'David R.',
    type: 'Commercial Client',
    text: 'We use them weekly for our office and the difference is night and day. Professional, discreet, and our team loves coming into a clean workspace every Monday.',
  },
]

const services = [
  {
    Icon: Home,
    image: houseImg,
    title: 'Residential',
    desc: 'Thorough top-to-bottom cleaning for homes of all sizes. We treat your home like our own.',
  },
  {
    Icon: Building2,
    image: officeImg,
    title: 'Commercial',
    desc: 'Keep your workspace clean, professional, and welcoming for employees and clients alike.',
  },
  {
    Icon: Package,
    image: moveImg,
    title: 'Move In / Move Out',
    desc: "Deep clean for a fresh start — whether you're arriving or leaving, we've got it covered.",
  },
  {
    Icon: Church,
    image: churchImg,
    title: 'Church Cleaning',
    desc: 'Post-service deep cleans for sanctuaries, fellowship halls, and restrooms — ready for the next gathering.',
  },
  {
    Icon: Star,
    title: 'After Party Cleans',
    desc: 'Late-night or next-morning cleanups after events, parties, and celebrations. We restore the space fast.',
  },
  {
    Icon: LayoutGrid,
    title: 'And More',
    desc: 'Restaurants, barber shops, daycares, bars, and hoarder cleans — if it needs cleaning, we handle it.',
  },
]


export default function HomePage() {
  return (
    <main className="page-wrapper">
      {/* Hero */}
      <section className="hero">
        <div className="hero-split">
          <div className="hero-text">
            <h1>All Your Day 2 Day<br />Cleaning Needs, Covered.</h1>
            <p>
              Day 2 Day delivers professional cleaning for homes, offices, churches, after-parties and more — results you can count on, every single time.
            </p>
            <div className="hero-buttons">
              <Link to="/contact" className="btn-primary">Get In Touch</Link>
              <Link to="/services" className="btn-outline">View Services</Link>
            </div>
          </div>
          <div className="hero-image">
            <img src={heroImg} alt="Clean home interior" />
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="section">
        <div className="section-inner">
          <div className="section-header">
            <p className="section-label">Services</p>
            <h2 className="section-title">Everything We Clean</h2>
            <p className="section-subtitle">
              From residential to commercial, move-outs to after-parties — we have the right service for every space.
            </p>
          </div>
          <div className="services-grid">
            {services.slice(0, 4).map(({ Icon, image, title, desc }) => (
              <div className="service-card" key={title}>
                {image
                  ? <img src={image} alt={title} style={{ width: 72, height: 72, objectFit: 'contain' }} />
                  : <div className="service-icon"><Icon size={26} color="var(--black)" strokeWidth={1.75} /></div>}

                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
          <div className="services-cta">
            <Link to="/services" className="btn-services-all">See All Services →</Link>
          </div>
        </div>
      </section>

      {/* Before & After */}
      <section className="section section-alt">
        <div className="section-inner">
          <div className="section-header">
            <p className="section-label">Results</p>
            <h2 className="section-title">See Our Work</h2>
            <p className="section-subtitle">
              Real jobs. Real results. This is what we do.
            </p>
          </div>
          <div className="ba-grid">
            {beforeAfter.map((pair, i) => (
              <div className="ba-pair" key={i}>
                <div className="ba-img-wrap">
                  <span className="ba-label ba-label--before">Before</span>
                  <img src={pair.before} alt={`Before ${i + 1}`} />
                </div>
                <div className="ba-img-wrap">
                  <span className="ba-label ba-label--after">After</span>
                  <img src={pair.after} alt={`After ${i + 1}`} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="section">
        <div className="section-inner">
          <div className="section-header">
            <p className="section-label">Reviews</p>
            <h2 className="section-title">Don't Take Our Word for It</h2>
            <p className="section-subtitle">
              Hundreds of happy clients. Here's what they have to say.
            </p>
          </div>
          <div className="reviews-grid">
            {reviews.map(r => (
              <div className="review-card" key={r.name}>
                <div className="review-stars">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} color="#f59e0b" fill="#f59e0b" strokeWidth={0} />
                  ))}
                </div>
                <p className="review-text">"{r.text}"</p>
                <div className="review-author">
                  <div className="review-avatar">{r.name[0]}</div>
                  <div>
                    <div className="review-name">{r.name}</div>
                    <div className="review-type">{r.type}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-banner">
        <div className="section-inner">
          <h2>Book Your Clean Today</h2>
          <p>The Day 2 Day team is ready — call, text, or email and we'll take it from there.</p>
          <Link to="/contact" className="btn-dark">Contact Us</Link>
        </div>
      </section>
    </main>
  )
}
