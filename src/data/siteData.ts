export const photo = (id: string, width = 1000) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`

export const clinicPhotos = {
  dentistWoman: photo('photo-1629909615957-be38d48fbbe6', 1200),
  clinicInterior: photo('photo-1600566753086-00f18fb6b3ea', 1000),
  dentistMan: photo('photo-1609840114035-3c981b782dfe', 1000),
  whyDentist: photo('photo-1629909613654-28e377c37b09', 1000),
}

export const services = [
  { title: 'General Dentistry', text: 'Thoughtful preventive care to keep your smile healthy at every stage.', image: 'photo-1609840114035-3c981b782dfe', tag: 'Everyday care' },
  { title: 'Cosmetic Dentistry', text: 'Subtle, beautiful enhancements designed around your natural features.', image: 'photo-1606811971618-4486d14f3f99', tag: 'Confidence, refined' },
  { title: 'Teeth Whitening', text: 'A brighter smile with professional treatments tailored to you.', image: 'photo-1606811841689-23dfddce3e95', tag: 'A brighter you' },
  { title: 'Dental Implants', text: 'Long-lasting, natural-looking solutions that feel like your own teeth.', image: 'photo-1629909613654-28e377c37b09', tag: 'Restore your smile' },
  { title: 'Orthodontics', text: 'Modern alignment options for a smile that feels as good as it looks.', image: 'photo-1600607687939-ce8a6c25118c', tag: 'Beautifully aligned' },
  { title: 'Professional Cleaning', text: 'A fresh, healthy feeling with gentle, detailed hygiene care.', image: 'photo-1600566753086-00f18fb6b3ea', tag: 'Feel refreshed' },
  { title: 'Porcelain Veneers', text: 'Carefully crafted details for a naturally harmonious smile.', image: 'photo-1600585154340-be6161a56a0c', tag: 'The finishing touch' },
  { title: 'Root Canal Treatment', text: 'Comfort-focused treatment to protect your natural tooth.', image: 'photo-1600607687920-4e2a09cf159d', tag: 'Save your tooth' },
]
export const doctors = [
  { name: 'Dr. Amelia Hart', role: 'Cosmetic Dentist', years: '12 years experience', image: 'photo-1559839734-2b71ea197ec2', bio: 'Known for her thoughtful eye for detail and naturally beautiful smile transformations.' },
  { name: 'Dr. Ethan Brooks', role: 'Implantologist', years: '15 years experience', image: 'photo-1612349317150-e413f6a5b16d', bio: 'Combines advanced implant techniques with a calm, reassuring approach to care.' },
  { name: 'Dr. Olivia Chen', role: 'Orthodontist', years: '10 years experience', image: 'photo-1594824476967-48c8b964273f', bio: 'Helps patients of all ages feel confident through modern, individualised orthodontics.' },
  { name: 'Dr. Noah Bennett', role: 'General Dentist', years: '9 years experience', image: 'photo-1622253692010-333f2da6031d', bio: 'Passionate about prevention, clear communication and making every visit comfortable.' },
]
export const gallery = [
  { label: 'Whitening', image: 'photo-1559650656-5d1d361ad10e' },
  { label: 'Smile makeover', image: 'photo-1522992319-0365e5f11656' },
  { label: 'Veneers', image: 'photo-1559650656-5d1d361ad10e' },
  { label: 'Orthodontics', image: 'photo-1530026405186-ed1f139313f8' },
]
export const testimonials = [
  { name: 'Sophie M.', text: 'From the first hello, I felt completely at ease. The team explained every step and the result is better than I imagined.', service: 'Cosmetic dentistry' },
  { name: 'James R.', text: 'A genuinely lovely experience. Modern clinic, kind people and absolutely no rushing. I finally look forward to my check-ups.', service: 'General dentistry' },
  { name: 'Priya K.', text: 'The attention to detail was incredible. My smile looks natural, and I felt listened to throughout the whole process.', service: 'Smile makeover' },
]
