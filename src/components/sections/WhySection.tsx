import { ArrowUpRight, Check, HeartHandshake, Microscope, Star } from 'lucide-react'
import { clinicPhotos } from '../../data/siteData'
type Props = { onBook: () => void }
export default function WhySection({ onBook }: Props) { return (
<section className="why-section">
  <div className="container why-grid"><div className="why-photo reveal"><img src={clinicPhotos.whyDentist} alt="Dentist treating a patient in a modern clinic"/><div className="photo-label"><span>THE DENTALIA DIFFERENCE</span><b>Thoughtful care.<br/>Beautiful outcomes.</b></div></div><div className="why-copy reveal"><div className="eyebrow"><span/> WHY DENTALIA</div><h2>Feel good about<br/><em>your dental care.</em></h2><p>We’ve reimagined the dental visit around what matters most: you. Every detail is designed to make your experience easier, calmer and more rewarding.</p><div className="why-points"><div><span><Microscope/></span><div><b>Modern equipment</b><small>Precision-led technology for confident care.</small></div></div><div><span><Star/></span><div><b>Experienced specialists</b><small>A skilled team with a shared standard of excellence.</small></div></div><div><span><HeartHandshake/></span><div><b>Comfort comes first</b><small>A warm environment and a gentle approach.</small></div></div><div><span><Check/></span><div><b>Plans made for you</b><small>Clear options, honest advice and no surprises.</small></div></div></div><button className="btn btn-primary" onClick={onBook}>Let’s talk about your smile <ArrowUpRight size={18}/></button></div></div>
</section>
) }
