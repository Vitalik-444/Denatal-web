import { useEffect, useState } from 'react'
import {
  ArrowUpRight, Menu, X, ArrowRight, Check, Star, ShieldCheck, HeartHandshake, Moon, Sun,
  Sparkles, Microscope, Clock3, MapPin, Phone, Mail, Instagram, Facebook,
  Linkedin, Smile, CalendarDays, Plus
} from 'lucide-react'

const photo = (id: string, width = 1000) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`
const clinicPhotos = {
  dentistWoman: photo('photo-1629909615957-be38d48fbbe6', 1200),
  clinicInterior: photo('photo-1600566753086-00f18fb6b3ea', 1000),
  dentistMan: photo('photo-1609840114035-3c981b782dfe', 1000),
  whyDentist: photo('photo-1629909613654-28e377c37b09', 1000),
}

const services = [
  { title: 'General Dentistry', text: 'Thoughtful preventive care to keep your smile healthy at every stage.', image: 'photo-1609840114035-3c981b782dfe', tag: 'Everyday care' },
  { title: 'Cosmetic Dentistry', text: 'Subtle, beautiful enhancements designed around your natural features.', image: 'photo-1606811971618-4486d14f3f99', tag: 'Confidence, refined' },
  { title: 'Teeth Whitening', text: 'A brighter smile with professional treatments tailored to you.', image: 'photo-1606811841689-23dfddce3e95', tag: 'A brighter you' },
  { title: 'Dental Implants', text: 'Long-lasting, natural-looking solutions that feel like your own teeth.', image: 'photo-1629909613654-28e377c37b09', tag: 'Restore your smile' },
  { title: 'Orthodontics', text: 'Modern alignment options for a smile that feels as good as it looks.', image: 'photo-1600607687939-ce8a6c25118c', tag: 'Beautifully aligned' },
  { title: 'Professional Cleaning', text: 'A fresh, healthy feeling with gentle, detailed hygiene care.', image: 'photo-1600566753086-00f18fb6b3ea', tag: 'Feel refreshed' },
  { title: 'Porcelain Veneers', text: 'Carefully crafted details for a naturally harmonious smile.', image: 'photo-1600585154340-be6161a56a0c', tag: 'The finishing touch' },
  { title: 'Root Canal Treatment', text: 'Comfort-focused treatment to protect your natural tooth.', image: 'photo-1600607687920-4e2a09cf159d', tag: 'Save your tooth' },
]
const doctors = [
  { name: 'Dr. Amelia Hart', role: 'Cosmetic Dentist', years: '12 years experience', image: 'photo-1559839734-2b71ea197ec2', bio: 'Known for her thoughtful eye for detail and naturally beautiful smile transformations.' },
  { name: 'Dr. Ethan Brooks', role: 'Implantologist', years: '15 years experience', image: 'photo-1612349317150-e413f6a5b16d', bio: 'Combines advanced implant techniques with a calm, reassuring approach to care.' },
  { name: 'Dr. Olivia Chen', role: 'Orthodontist', years: '10 years experience', image: 'photo-1594824476967-48c8b964273f', bio: 'Helps patients of all ages feel confident through modern, individualised orthodontics.' },
  { name: 'Dr. Noah Bennett', role: 'General Dentist', years: '9 years experience', image: 'photo-1622253692010-333f2da6031d', bio: 'Passionate about prevention, clear communication and making every visit comfortable.' },
]
const gallery = [
  { label: 'Whitening', image: 'photo-1559650656-5d1d361ad10e' },
  { label: 'Smile makeover', image: 'photo-1522992319-0365e5f11656' },
  { label: 'Veneers', image: 'photo-1559650656-5d1d361ad10e' },
  { label: 'Orthodontics', image: 'photo-1530026405186-ed1f139313f8' },
]
const testimonials = [
  { name: 'Sophie M.', text: 'From the first hello, I felt completely at ease. The team explained every step and the result is better than I imagined.', service: 'Cosmetic dentistry' },
  { name: 'James R.', text: 'A genuinely lovely experience. Modern clinic, kind people and absolutely no rushing. I finally look forward to my check-ups.', service: 'General dentistry' },
  { name: 'Priya K.', text: 'The attention to detail was incredible. My smile looks natural, and I felt listened to throughout the whole process.', service: 'Smile makeover' },
]

function Logo() {
  return <a href="#home" className="brand" aria-label="Dentalia home"><span className="brand-mark"><Smile size={25} strokeWidth={1.8} /></span><span>DENTALIA<small>Your Smile, Our Passion.</small></span></a>
}
function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [theme, setTheme] = useState<'light' | 'dark'>(() => (localStorage.getItem('dentalia-theme') as 'light' | 'dark') || 'light')
  const [scrolled, setScrolled] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [activeFaq, setActiveFaq] = useState<number | null>(0)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('dentalia-theme', theme)
  }, [theme])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('visible')
    }), { threshold: 0.12 })
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => { window.removeEventListener('scroll', onScroll); observer.disconnect() }
  }, [])

  const closeMenu = () => setMenuOpen(false)
  const navItems = ['About', 'Services', 'Our team', 'Gallery', 'Contact']
  const book = () => { document.querySelector('#appointment')?.scrollIntoView({ behavior: 'smooth' }); closeMenu() }

  return <div className="site-shell">
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-wrap">
        <Logo />
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <a href="#home" onClick={closeMenu}>Home</a>
          {navItems.map(item => <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`} onClick={closeMenu}>{item}</a>)}
          <button className="mobile-book" onClick={book}>Book an appointment <ArrowUpRight size={16}/></button>
        </nav>
        <button className="theme-toggle" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'} title={theme === 'light' ? 'Dark theme' : 'Light theme'}>{theme === 'light' ? <Moon size={17}/> : <Sun size={17}/>}</button>
        <button className="nav-cta" onClick={book}>Book an appointment <ArrowUpRight size={16}/></button>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      </div>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-orb orb-one"/><div className="hero-orb orb-two"/>
        <div className="container hero-grid">
          <div className="hero-copy reveal">
            <div className="eyebrow"><span/> A DIFFERENT KIND OF DENTAL CARE</div>
            <h1>A healthier smile <em>starts here.</em></h1>
            <p>Experience exceptional dental care with advanced technology, thoughtful treatments, and a team that truly cares.</p>
            <div className="hero-actions"><button className="btn btn-primary" onClick={book}>Book an appointment <ArrowUpRight size={18}/></button><a className="text-link" href="#services">Explore our services <ArrowRight size={17}/></a></div>
            <div className="hero-proof"><div className="avatar-stack"><img src={photo('photo-1534528741775-53994a69daeb',100)} /><img src={photo('photo-1500648767791-00dcc994a43e',100)}/><img src={photo('photo-1531123897727-8f129e1688ce',100)}/></div><div><div className="stars">★★★★★ <b>4.9/5</b></div><small>Loved by 1,200+ happy patients</small></div></div>
          </div>
          <div className="hero-visual reveal">
            <div className="hero-image"><img src={clinicPhotos.dentistWoman} alt="Dentist treating a patient in a bright dental clinic"/></div>
            <div className="floating-note"><span className="note-icon"><ShieldCheck size={20}/></span><div><b>Care you can trust</b><small>Gentle. Personal. Exceptional.</small></div></div>
            <div className="image-caption"><span>01 / 04</span><span>SMILES MADE WITH CARE</span></div>
          </div>
        </div>
        <div className="hero-bottom container"><span>DESIGNED AROUND YOUR COMFORT</span><div className="bottom-line"/><span>SCROLL TO DISCOVER ↓</span></div>
      </section>

      <section className="trust-strip"><div className="container trust-grid"><div><b>12+</b><span>Years of experience</span></div><div><b>4.9/5</b><span>Patient satisfaction</span></div><div><b>1.2k+</b><span>Smiles transformed</span></div><div><b>100%</b><span>Personalised care</span></div></div></section>

      <section className="section about-section" id="about">
        <div className="container about-grid">
          <div className="about-visual reveal"><img className="about-main" src={clinicPhotos.clinicInterior} alt="Bright, contemporary dental treatment room"/><div className="about-stamp"><span>YOUR SMILE</span><Smile size={28}/><span>OUR PASSION</span></div><div className="about-small"><img src={clinicPhotos.dentistMan} alt="Dentist providing attentive patient care"/></div></div>
          <div className="about-copy reveal"><div className="eyebrow"><span/> GET TO KNOW US</div><h2>More than dentistry.<br/><em>A better experience.</em></h2><p className="lead">At DENTALIA, we believe great dental care begins with listening. We bring together clinical excellence, thoughtful technology and a genuinely personal touch.</p><div className="benefit-list"><div><span><HeartHandshake size={20}/></span><div><b>Care that feels personal</b><small>We take time to understand you, your needs and your goals.</small></div></div><div><span><Microscope size={20}/></span><div><b>Technology with purpose</b><small>Modern tools help us make your care precise and comfortable.</small></div></div><div><span><Sparkles size={20}/></span><div><b>People who love what they do</b><small>A welcoming team dedicated to your healthiest smile.</small></div></div></div><a className="text-link" href="#team">Meet your care team <ArrowRight size={17}/></a></div>
        </div>
      </section>

      <section className="section services-section" id="services">
        <div className="container"><div className="section-heading reveal"><div><div className="eyebrow"><span/> WHAT WE DO</div><h2>Complete care for<br/><em>every kind of smile.</em></h2></div><p>From your routine check-up to a complete smile transformation, discover care that is considered, comprehensive and all about you.</p></div>
          <div className="services-grid">{services.map((s,i)=><article className="service-card reveal" key={s.title}><div className="service-photo"><img src={photo(s.image,700)} alt={s.title}/><span className="service-number">0{i+1}</span></div><div className="service-content"><small>{s.tag}</small><h3>{s.title}</h3><p>{s.text}</p><a href="#appointment" onClick={book}>Discover treatment <ArrowUpRight size={16}/></a></div></article>)}</div>
        </div>
      </section>

      <section className="why-section">
        <div className="container why-grid"><div className="why-photo reveal"><img src={clinicPhotos.whyDentist} alt="Dentist treating a patient in a modern clinic"/><div className="photo-label"><span>THE DENTALIA DIFFERENCE</span><b>Thoughtful care.<br/>Beautiful outcomes.</b></div></div><div className="why-copy reveal"><div className="eyebrow"><span/> WHY DENTALIA</div><h2>Feel good about<br/><em>your dental care.</em></h2><p>We’ve reimagined the dental visit around what matters most: you. Every detail is designed to make your experience easier, calmer and more rewarding.</p><div className="why-points"><div><span><Microscope/></span><div><b>Modern equipment</b><small>Precision-led technology for confident care.</small></div></div><div><span><Star/></span><div><b>Experienced specialists</b><small>A skilled team with a shared standard of excellence.</small></div></div><div><span><HeartHandshake/></span><div><b>Comfort comes first</b><small>A warm environment and a gentle approach.</small></div></div><div><span><Check/></span><div><b>Plans made for you</b><small>Clear options, honest advice and no surprises.</small></div></div></div><button className="btn btn-primary" onClick={book}>Let’s talk about your smile <ArrowUpRight size={18}/></button></div></div>
      </section>

      <section className="section team-section" id="our-team"><div className="container"><div className="section-heading reveal"><div><div className="eyebrow"><span/> THE PEOPLE BEHIND YOUR SMILE</div><h2>Meet your <em>dental family.</em></h2></div><p>Good dentistry is personal. Get to know the experienced, friendly people who’ll be looking after you.</p></div><div className="team-grid">{doctors.map((d,i)=><article className="doctor-card reveal" key={d.name}><div className="doctor-image"><img src={photo(d.image,700)} alt={d.name}/><span>0{i+1}</span></div><div className="doctor-info"><div><h3>{d.name}</h3><small>{d.role}</small></div><span className="experience">{d.years}</span><p>{d.bio}</p></div></article>)}</div></div></section>

      <section className="gallery-section" id="gallery"><div className="container"><div className="section-heading reveal"><div><div className="eyebrow"><span/> REAL PEOPLE. REAL SMILES.</div><h2>A little more <em>confidence.</em></h2></div><p>Every smile has its own story. Here’s a glimpse of what thoughtful dental care can make possible.</p></div><div className="gallery-grid">{gallery.map((g,i)=><div className={`gallery-item gallery-${i+1} reveal`} key={g.label}><img src={photo(g.image,900)} alt={`${g.label} smile transformation`}/><div className="gallery-overlay"><span>SMILE STORIES</span><b>{g.label}</b><ArrowUpRight/></div></div>)}</div><p className="gallery-disclaimer">Individual results vary. Your dentist will discuss suitable treatment options during a consultation.</p></div></section>

      <section className="testimonial-section"><div className="container"><div className="testimonial-head reveal"><div className="eyebrow"><span/> KIND WORDS</div><h2>Smiles speak <em>for themselves.</em></h2><div className="stars big-stars">★★★★★ <b>4.9 out of 5</b></div></div><div className="testimonial-grid">{testimonials.map((t,i)=><article className="quote-card reveal" key={t.name}><div className="quote-stars">★★★★★</div><p>“{t.text}”</p><div className="quote-person"><div className="quote-avatar">{t.name.slice(0,1)}</div><div><b>{t.name}</b><small>{t.service}</small></div><span>Verified patient</span></div></article>)}</div></div></section>

      <section className="appointment-section" id="appointment"><div className="container appointment-grid"><div className="appointment-copy reveal"><div className="eyebrow light"><span/> YOUR NEXT CHAPTER STARTS HERE</div><h2>Ready for a smile<br/>that feels like <em>you?</em></h2><p>Let’s make your first visit easy. Tell us a little about what you need and our friendly team will be in touch to find a time that works.</p><div className="appointment-contact"><div><Phone size={18}/><span><small>Call our team</small><b>+1 (555) 248-6000</b></span></div><div><Clock3 size={18}/><span><small>Clinic hours</small><b>Mon–Fri, 8:00 am–6:00 pm</b></span></div></div></div>
        <form className="appointment-form reveal" onSubmit={e=>{e.preventDefault();setSubmitted(true)}}><div className="form-top"><div><span>LET’S GET YOU BOOKED</span><h3>Request an appointment</h3></div><CalendarDays size={25}/></div>{submitted ? <div className="success-state"><span><Check size={28}/></span><h3>Thank you!</h3><p>Your request has been received. Our team will be in touch shortly to confirm your appointment.</p><button type="button" className="text-link" onClick={()=>setSubmitted(false)}>Send another request <ArrowRight size={16}/></button></div> : <><div className="form-row"><label>Full name<input required placeholder="Your name"/></label><label>Email address<input required type="email" placeholder="you@example.com"/></label></div><div className="form-row"><label>Phone number<input required type="tel" placeholder="+1 (555) 000-0000"/></label><label>Dental service<select required defaultValue=""><option value="" disabled>Select a service</option>{services.map(s=><option key={s.title}>{s.title}</option>)}</select></label></div><label>Preferred date<input required type="date" min={new Date().toISOString().split('T')[0]}/></label><label>Anything you'd like us to know? <textarea rows={3} placeholder="Tell us a little about your needs (optional)"/></label><button className="btn btn-primary form-submit" type="submit">Request appointment <ArrowUpRight size={18}/></button><small className="form-note">By submitting, you agree that our team may contact you about your request.</small></>}</form>
      </div></section>

      <section className="section contact-section" id="contact"><div className="container"><div className="section-heading reveal"><div><div className="eyebrow"><span/> WE’RE HERE FOR YOU</div><h2>Come say <em>hello.</em></h2></div><p>Questions, a first visit, or just want to know a little more? We’d love to hear from you.</p></div><div className="contact-grid"><div className="contact-details reveal"><div className="contact-item"><span><MapPin/></span><div><small>FIND OUR CLINIC</small><b>128 Wellness Avenue, Suite 204<br/>New York, NY 10001</b><a href="https://maps.google.com/?q=New+York" target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={14}/></a></div></div><div className="contact-item"><span><Phone/></span><div><small>GIVE US A CALL</small><b>+1 (555) 248-6000</b><a href="tel:+15552486000">Call the clinic <ArrowUpRight size={14}/></a></div></div><div className="contact-item"><span><Mail/></span><div><small>DROP US A LINE</small><b>hello@dentalia.com</b><a href="mailto:hello@dentalia.com">Send an email <ArrowUpRight size={14}/></a></div></div><div className="hours-box"><b>Opening hours</b><div><span>Monday – Friday</span><strong>8:00 am – 6:00 pm</strong></div><div><span>Saturday</span><strong>9:00 am – 2:00 pm</strong></div><div><span>Sunday</span><strong>Closed</strong></div></div></div><div className="map-card reveal"><iframe title="Map showing New York City" src="https://www.google.com/maps?q=New%20York%20City&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade"/><div className="map-caption"><span><MapPin size={18}/></span><div><b>DENTALIA Dental Studio</b><small>128 Wellness Avenue, New York</small></div><a href="https://maps.google.com/?q=New+York" target="_blank" rel="noreferrer"><ArrowUpRight/></a></div></div></div></div></section>

      <section className="faq-section"><div className="container faq-grid"><div className="reveal"><div className="eyebrow"><span/> A FEW THINGS YOU MAY WONDER</div><h2>Good to <em>know.</em></h2><p>New to DENTALIA? Here are a few answers to help you feel prepared.</p><a className="text-link" href="mailto:hello@dentalia.com">Still have a question? Get in touch <ArrowRight size={16}/></a></div><div className="faq-list reveal">{[{q:'What should I expect at my first visit?',a:'Your first appointment is all about getting to know you. We’ll discuss your dental history and goals, carry out an examination, and talk through any recommendations together.'},{q:'Do you offer payment options?',a:'We’ll explain your treatment fees clearly before you begin and discuss available payment options with you. Please contact our team for details.'},{q:'How often should I visit the dentist?',a:'For many people, a check-up every six months is a good starting point. Your dentist will recommend a schedule based on your individual oral health needs.'},{q:'Can I book an appointment online?',a:'Absolutely. Complete the appointment request form above and our team will contact you to confirm a suitable date and time.'}].map((f,i)=><div className={`faq-item ${activeFaq===i?'active':''}`} key={f.q}><button onClick={()=>setActiveFaq(activeFaq===i?null:i)}><b>{f.q}</b><span>{activeFaq===i?<X size={17}/>:<Plus size={18}/>}</span></button>{activeFaq===i&&<p>{f.a}</p>}</div>)}</div></div></section>
    </main>

    <footer className="footer"><div className="container"><div className="footer-main"><div className="footer-brand"><Logo/><p>Exceptional dental care, thoughtful people and confident smiles. Welcome to a better dental experience.</p><div className="socials"><a href="#contact" aria-label="Instagram"><Instagram/></a><a href="#contact" aria-label="Facebook"><Facebook/></a><a href="#contact" aria-label="LinkedIn"><Linkedin/></a></div></div><div className="footer-col"><b>Explore</b><a href="#about">About us</a><a href="#services">Our services</a><a href="#our-team">Meet the team</a><a href="#gallery">Smile gallery</a></div><div className="footer-col"><b>Our services</b>{services.slice(0,5).map(s=><a href="#services" key={s.title}>{s.title}</a>)}</div><div className="footer-col footer-contact"><b>Say hello</b><span><MapPin/> 128 Wellness Avenue, New York</span><a href="tel:+15552486000"><Phone/> +1 (555) 248-6000</a><a href="mailto:hello@dentalia.com"><Mail/> hello@dentalia.com</a><button onClick={book}>Book your visit <ArrowUpRight size={16}/></button></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} DENTALIA. All rights reserved.</span><span>Made with care, for your smile.</span><a href="#home">Back to top ↑</a></div></div></footer>
  </div>
}
export default App
