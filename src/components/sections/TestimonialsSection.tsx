import { testimonials } from '../../data/siteData'
export default function TestimonialsSection() { return (
<section className="testimonial-section"><div className="container"><div className="testimonial-head reveal"><div className="eyebrow"><span/> KIND WORDS</div><h2>Smiles speak <em>for themselves.</em></h2><div className="stars big-stars">★★★★★ <b>4.9 out of 5</b></div></div><div className="testimonial-grid">{testimonials.map((t,i)=><article className="quote-card reveal" key={t.name}><div className="quote-stars">★★★★★</div><p>“{t.text}”</p><div className="quote-person"><div className="quote-avatar">{t.name.slice(0,1)}</div><div><b>{t.name}</b><small>{t.service}</small></div><span>Verified patient</span></div></article>)}</div></div></section>
) }
