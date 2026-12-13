import { ArrowUpRight } from 'lucide-react'
import { gallery, photo } from '../../data/siteData'
export default function GallerySection() { return (
<section className="gallery-section" id="gallery"><div className="container"><div className="section-heading reveal"><div><div className="eyebrow"><span/> REAL PEOPLE. REAL SMILES.</div><h2>A little more <em>confidence.</em></h2></div><p>Every smile has its own story. Here’s a glimpse of what thoughtful dental care can make possible.</p></div><div className="gallery-grid">{gallery.map((g,i)=><div className={`gallery-item gallery-${i+1} reveal`} key={g.label}><img src={photo(g.image,900)} alt={`${g.label} smile transformation`}/><div className="gallery-overlay"><span>SMILE STORIES</span><b>{g.label}</b><ArrowUpRight/></div></div>)}</div><p className="gallery-disclaimer">Individual results vary. Your dentist will discuss suitable treatment options during a consultation.</p></div></section>
) }
