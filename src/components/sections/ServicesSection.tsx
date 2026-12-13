import { ArrowUpRight } from 'lucide-react'
import { services, photo } from '../../data/siteData'
type Props = { onBook: () => void }
export default function ServicesSection({ onBook }: Props) { return (
<section className="section services-section" id="services">
  <div className="container"><div className="section-heading reveal"><div><div className="eyebrow"><span/> WHAT WE DO</div><h2>Complete care for<br/><em>every kind of smile.</em></h2></div><p>From your routine check-up to a complete smile transformation, discover care that is considered, comprehensive and all about you.</p></div>
    <div className="services-grid">{services.map((s,i)=><article className="service-card reveal" key={s.title}><div className="service-photo"><img src={photo(s.image,700)} alt={s.title}/><span className="service-number">0{i+1}</span></div><div className="service-content"><small>{s.tag}</small><h3>{s.title}</h3><p>{s.text}</p><a href="#appointment" onClick={onBook}>Discover treatment <ArrowUpRight size={16}/></a></div></article>)}</div>
  </div>
</section>
) }
