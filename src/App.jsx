import { useEffect, useState } from 'react'
import logo from './assets/logo.png'
import cardioTreadmills from './assets/cardio-treadmills.jpg'
import cardioBikes from './assets/cardio-bikes.jpg'
import strengthRack from './assets/strength-rack.jpg'
import strengthDumbbells from './assets/strength-dumbbells.jpg'
import strengthMachines from './assets/strength-machines.jpg'
import strengthSign from './assets/strength-rack-sign.jpg'
import reception from './assets/reception.jpg'
import logoWall from './assets/logo-wall.jpg'
import yoga from './assets/yoga.jpg'
import ankit from './assets/ankit.jpg'
import exterior from './assets/exterior.webp'
import members from './assets/members.webp'
import heroFloor from './assets/hero-floor.jpg'
import heroPhone from './assets/hero-phone.jpg'
import './App.css'

const links = [
  { href: '#gallery', label: 'Gallery' },
  { href: '#membership', label: 'Membership' },
  { href: '#instagram', label: 'Instagram' },
  { href: '#visit', label: 'Visit' },
]

const instagramUrl = 'https://www.instagram.com/xtremefitnessjaipur/'
const facebookUrl = 'https://www.facebook.com/xtremefitnessjaipur/'
const address = 'Vatsalya-II, NRI Circle, Sector 19, Pratap Nagar, Jaipur, Rajasthan 302033'
const mapQuery = encodeURIComponent(`${address}, India`)
const mapLink = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`
const mapEmbed = `https://maps.google.com/maps?q=Xtreme+Fitness+Gym+Jaipur&ll=26.806579,75.835531&z=16&output=embed&iwloc=A`
const phoneDisplay = '+91 97820 89774'
const phoneHref = 'tel:+919782089774'
const whatsappHref = 'https://wa.me/919782089774'

const offerings = [
  'Personal training',
  'Bodybuilding',
  'Weight loss',
  'Muscle gain',
  'Zumba',
  'Aerobics',
  'Cardio workouts',
  'CrossFit training',
  'Strength training',
  'Yoga',
  'Steam and sauna',
  'Nutrition guidance',
]

const gallery = [
  { src: cardioTreadmills, alt: 'Row of treadmills at Xtreme Fitness', title: 'Cardio', kicker: 'Treadmills', text: 'A full row of treadmills for running and conditioning.' },
  { src: cardioBikes, alt: 'Spin bikes along the windows', title: 'Bikes', kicker: 'Conditioning', text: 'Spin bikes lined up for hard, short sessions.' },
  { src: strengthSign, alt: 'Squat rack under the Xtreme Fitness sign', title: 'Squat rack', kicker: 'Free weights', text: 'Racks and plates for squats and heavy lifts.' },
  { src: strengthRack, alt: 'Dumbbell rack on the gym floor', title: 'Dumbbells', kicker: 'Strength', text: 'A full rack, from warm-up weights to heavy sets.' },
  { src: strengthDumbbells, alt: 'Rows of dumbbells by the window', title: 'Free weights', kicker: 'The floor', text: 'Benches and dumbbells for straight strength work.' },
  { src: strengthMachines, alt: 'Strength machines on the training floor', title: 'Machines', kicker: 'Guided work', text: 'Stations for every muscle group, set up and ready.' },
  { src: yoga, alt: 'Yoga session on the Xtreme Fitness floor', title: 'Yoga', kicker: 'Stretch and reset', text: 'Mat work to stretch, breathe, and come back tomorrow.' },
  { src: reception, alt: 'Reception at Xtreme Fitness', title: 'Reception', kicker: 'Walk in', text: 'Check in at the desk and get straight onto the floor.' },
  { src: logoWall, alt: 'Xtreme Fitness logo on the gym wall', title: 'The gym', kicker: 'Xtreme Fitness', text: 'One floor in Pratap Nagar, built for people who train.' },
]

const plans = [
  { name: 'Monthly', length: '1 month', price: '₹2,000' },
  { name: '3 months', length: '3 months', price: '₹5,000', featured: true },
  { name: '6 months', length: '6 months', price: '₹8,000' },
  { name: 'Yearly', length: '12 months', price: '₹12,000' },
]

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7.2 3.8c.4-.8 1.3-1.2 2.1-.9l1.8.7c.7.3 1.1 1 .9 1.7l-.6 2.1a1.6 1.6 0 0 1-1 1.1l-1.2.4a12 12 0 0 0 6.2 6.2l.4-1.2c.2-.6.8-1 1.4-1l2.1-.6c.7-.2 1.4.2 1.7.9l.7 1.8c.3.8-.1 1.7-.9 2.1l-1.5.8c-.8.4-1.7.3-2.4-.2A18.4 18.4 0 0 1 6.6 7.7c-.5-.7-.6-1.6-.2-2.4l.8-1.5Z" />
    </svg>
  )
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12.1 3.2A8.7 8.7 0 0 0 4.6 16.3L3.4 20.6l4.4-1.1A8.7 8.7 0 1 0 12.1 3.2Zm4.9 12.3c-.2.6-1.2 1.1-1.7 1.2-.4.1-.9.1-1.5-.1-.3-.1-.8-.3-1.3-.5-2.3-1-3.8-3.3-3.9-3.5-.1-.2-1-1.3-1-2.5s.6-1.8.9-2c.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .5.4.2.6.7 2 .7 2.1.1.2 0 .3-.1.5l-.3.4c-.1.2-.3.3-.1.6.2.3.7 1.2 1.6 1.9 1.1.9 2 1.1 2.3 1.3.2.1.4.1.6-.1l.5-.6c.2-.2.3-.2.6-.1l2 .9c.2.1.4.2.5.3.1.3 0 .8-.2 1.2Z" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8 3.5h8A4.5 4.5 0 0 1 20.5 8v8a4.5 4.5 0 0 1-4.5 4.5H8A4.5 4.5 0 0 1 3.5 16V8A4.5 4.5 0 0 1 8 3.5Zm8 1.6H8A2.9 2.9 0 0 0 5.1 8v8A2.9 2.9 0 0 0 8 18.9h8a2.9 2.9 0 0 0 2.9-2.9V8A2.9 2.9 0 0 0 16 5.1ZM12 8.2A3.8 3.8 0 1 1 8.2 12 3.8 3.8 0 0 1 12 8.2Zm0 1.6A2.2 2.2 0 1 0 14.2 12 2.2 2.2 0 0 0 12 9.8Zm4.4-2.7a.9.9 0 1 1-.9.9.9.9 0 0 1 .9-.9Z" />
    </svg>
  )
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M14.2 20.5v-7.1h2.4l.4-2.8h-2.8V8.9c0-.8.2-1.4 1.4-1.4h1.5V5.1c-.3 0-1.1-.1-2.1-.1-2.1 0-3.5 1.3-3.5 3.6v2h-2.3v2.8h2.3v7.1h2.7Z" />
    </svg>
  )
}

function App() {
  const [open, setOpen] = useState(false)
  const [playing, setPlaying] = useState(false)
  const close = () => setOpen(false)

  useEffect(() => {
    const nodes = document.querySelectorAll('main > section')
    nodes.forEach((node) => node.classList.add('reveal'))
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('show')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 },
    )
    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <header className="header">
        <a className="brand" href="#top" onClick={close}>
          <img src={logo} alt="Xtreme Fitness" />
          <span>
            Xtreme
            <small>Fitness Gym</small>
          </span>
        </a>

        <nav className={open ? 'nav open' : 'nav'}>
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={close}>
              {link.label}
            </a>
          ))}
          <a className="nav-cta" href="#visit" onClick={close}>
            Walk in
          </a>
        </nav>

        <div className="header-tools">
          <a href={phoneHref} aria-label={`Call ${phoneDisplay}`}>
            <PhoneIcon />
          </a>
          <a href={whatsappHref} target="_blank" rel="noreferrer" aria-label="WhatsApp">
            <WhatsAppIcon />
          </a>
          <a href={instagramUrl} target="_blank" rel="noreferrer" aria-label="Instagram">
            <InstagramIcon />
          </a>
          <a href={facebookUrl} target="_blank" rel="noreferrer" aria-label="Facebook">
            <FacebookIcon />
          </a>
        </div>

        <button
          className="menu"
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
        </button>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <h1>
              Come in.
              <br />
              Train hard.
            </h1>
            <p className="hero-sub">
              Show up tired. Leave stronger.
              <br />
              The work starts the moment you walk in.
            </p>
            <div className="hero-actions">
              <a className="btn btn-yellow" href="#membership">
                View plans
              </a>
              <a className="btn btn-ghost" href="#visit">
                Get directions
              </a>
              <button className="play" type="button" aria-label="Play" onClick={() => setPlaying(true)}>
                <span aria-hidden="true" />
              </button>
            </div>
          </div>
          <figure className="shot shot-hero">
            <img className="hero-still" src={heroFloor} alt="Xtreme Fitness training floor" />
            <img className="hero-phone" src={heroPhone} alt="Xtreme Fitness floor with dumbbells" />
          </figure>
        </section>

        <section className="coach block">
          <img src={ankit} alt="Ankit Singh Chauhan, head coach at Xtreme Fitness" />
          <div>
            <p className="eyebrow">Head coach</p>
            <h2>Ankit Singh Chauhan</h2>
            <p>
              Ankit runs the floor at Xtreme Fitness Gym in Pratap Nagar. He
              trains members in person, keeps sessions strict, and pushes
              people past the excuses they walked in with.
            </p>
          </div>
        </section>

        <section className="start">
          <img src={strengthDumbbells} alt="Dumbbells at Xtreme Fitness" />
          <div>
            <p className="eyebrow">Xtreme Fitness Gym</p>
            <h2>
              Start <span>workout</span> with us
            </h2>
            <p>
              Push yourself, because no one else is going to do it for you.
              Every rep brings you closer. This is where strength is built,
              in the body and in the head.
            </p>
            <ul>
              {offerings.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section id="gallery" className="block">
          <p className="eyebrow">Gallery</p>
          <h2>The floor.</h2>
          <div className="mosaic">
            {gallery.map((photo) => (
              <article key={photo.title}>
                <img src={photo.src} alt={photo.alt} />
                <h3>{photo.title}</h3>
                <p className="kicker">{photo.kicker}</p>
                <p>{photo.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="why block">
          <p className="eyebrow">Why choose us</p>
          <h2>Push your limits forward</h2>
          <ul>
            <li>
              <span className="why-icon" aria-hidden="true">
                <i className="fi fi-rr-treadmill" />
              </span>
              <h3>Modern equipment</h3>
              <p>Treadmills, bikes, free weights, and machines on one floor.</p>
            </li>
            <li>
              <span className="why-icon" aria-hidden="true">
                <i className="fi fi-rr-apple-whole" />
              </span>
              <h3>Nutrition guidance</h3>
              <p>Simple food direction so the work in the gym actually shows.</p>
            </li>
            <li>
              <span className="why-icon" aria-hidden="true">
                <i className="fi fi-rr-dumbbell-fitness" />
              </span>
              <h3>Expert coaching</h3>
              <p>Programs with head trainer Ankit Singh Chauhan, built around you.</p>
            </li>
            <li>
              <span className="why-icon why-icon-solid" aria-hidden="true">
                <i className="fi fi-rr-heart-rate" />
              </span>
              <h3>Personal attention</h3>
              <p>No crowd routine. The plan changes as you get stronger.</p>
            </li>
          </ul>
        </section>

        <section id="membership" className="block membership">
          <p className="eyebrow">Our plans</p>
          <h2>Choose your membership plan</h2>
          <div className="plans">
            {plans.map((plan) => (
              <article key={plan.name} className={plan.featured ? 'plan featured' : 'plan'}>
                {plan.featured ? <p className="plan-tag">Recommended</p> : null}
                <h3>{plan.name}</h3>
                <p className="price">{plan.price}</p>
                <a
                  href={`${whatsappHref}?text=${encodeURIComponent(`Hi, I want the ${plan.name} plan (${plan.price}).`)}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Join now
                </a>
              </article>
            ))}
          </div>
        </section>

        <section id="instagram" className="block">
          <div className="instagram">
            <p className="eyebrow">Follow us</p>
            <h2>Daily motivation on Instagram</h2>
            <p>Training and the floor, day to day.</p>
            <a className="ig-pill" href={instagramUrl} target="_blank" rel="noreferrer">
              <InstagramIcon />
              @xtremefitnessjaipur
            </a>
          </div>
          <div className="glimpse-grid">
            <img src={exterior} alt="Xtreme Fitness building and the XTREM E sign" />
            <img src={members} alt="Two members on the Xtreme Fitness floor" />
            {[
              '/gym.mp4',
              '/glimpses/gym-reel.mp4',
              '/glimpses/floor-tour.mp4',
              '/glimpses/training-1.mp4',
              '/glimpses/training-2.mp4',
            ].map((src) => (
              <video
                key={src}
                src={src}
                muted
                autoPlay
                loop
                playsInline
                onClick={(event) => {
                  const video = event.currentTarget
                  const turnOn = video.muted
                  document.querySelectorAll('.glimpse-grid video').forEach((item) => {
                    item.muted = true
                  })
                  video.muted = !turnOn
                }}
              />
            ))}
          </div>
        </section>

        <section id="visit" className="block visit">
          <div>
            <p className="eyebrow">Visit</p>
            <h2>Vatsalya-II, NRI Circle</h2>
            <p>{address}</p>
            <a className="map-link" href={mapLink} target="_blank" rel="noreferrer">
              Open in Google Maps
            </a>
          </div>
          <div className="map-frame">
            <iframe
              title="Xtreme Fitness Gym on Google Maps"
              src={mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-main">
          <div>
            <h2>About Xtreme Fitness</h2>
            <p>
              Xtreme Fitness Gym is for people who respect iron, discipline,
              and consistency. Heavy equipment, personal attention, and a floor
              with no shortcuts.
            </p>
          </div>
          <div>
            <h2>Contact</h2>
            <ul>
              <li>
                <span>{address}</span>
              </li>
              <li>
                <a href={phoneHref}>Call {phoneDisplay}</a>
              </li>
              <li>
                <a href={whatsappHref} target="_blank" rel="noreferrer">
                  WhatsApp {phoneDisplay}
                </a>
              </li>
              <li>
                <a href={instagramUrl} target="_blank" rel="noreferrer">
                  @xtremefitnessjaipur
                </a>
              </li>
              <li>
                <a href={facebookUrl} target="_blank" rel="noreferrer">
                  Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bar">
          <p>Copyright © {new Date().getFullYear()} Xtreme Fitness Gym.</p>
          <nav>
            <a href="#membership">Membership</a>
            <a href="#visit">Visit</a>
          </nav>
        </div>
      </footer>
      {playing ? (
        <div className="player" role="dialog" aria-label="Gym video">
          <button type="button" className="player-close" onClick={() => setPlaying(false)}>
            Close
          </button>
          <video src="/glimpses/floor-tour.mp4" controls autoPlay playsInline />
        </div>
      ) : null}
    </>
  )
}

export default App
