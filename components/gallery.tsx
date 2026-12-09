'use client'

import { useEffect, useState } from 'react'
import { X, ArrowLeft, ArrowRight } from 'lucide-react'

const photos = [
  { src: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=80', alt: 'Friends spending time together outdoors', category: 'Together' },
  { src: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80', alt: 'Mountain peaks in the distance', category: 'Mountains' },
  { src: 'https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=1200&q=80', alt: 'Friends enjoying a day outside', category: 'Together' },
  { src: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80', alt: 'A traveller taking in a mountain view', category: 'Adventure' },
  { src: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1200&q=80', alt: 'A lake surrounded by mountains', category: 'Mountains' },
  { src: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=80', alt: 'A scenic landscape on the road', category: 'Adventure' },
]

export function Gallery() {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState<number | null>(null)
  const visible = photos.filter(photo => filter === 'All' || photo.category === filter)
  useEffect(() => {
    if (selected === null) return
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setSelected(null); if (event.key === 'ArrowRight') setSelected(i => i === null ? null : (i + 1) % visible.length); if (event.key === 'ArrowLeft') setSelected(i => i === null ? null : (i - 1 + visible.length) % visible.length) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selected, visible.length])
  return <><section className="gallery-hero"><div className="wrap"><span className="eyebrow light">THE WORLD, TOGETHER</span><h1>Collect moments.<br/><em>Not things.</em></h1><p>A little inspiration for the journeys and connections still to come.</p></div></section><section className="section wrap"><div className="section-heading"><div><span className="eyebrow">A WINDOW INTO THE WORLD</span><h2>Seen along the way.</h2></div><p>Inspirational photography. Images are not presented as photos from our trips.</p></div><div className="gallery-filters" aria-label="Filter gallery">{['All', 'Together', 'Mountains', 'Adventure'].map(item => <button type="button" key={item} aria-pressed={filter === item} onClick={() => { setFilter(item); setSelected(null) }}>{item}</button>)}</div><div className="gallery-grid">{visible.map((photo, index) => <button type="button" className="gallery-item" key={photo.src} onClick={() => setSelected(index)} aria-label={`View image: ${photo.alt}`}><img src={photo.src} alt={photo.alt} loading="lazy"/><span>{photo.category} <ArrowRight size={17}/></span></button>)}</div></section>{selected !== null && <div className="gallery-modal" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={() => setSelected(null)}><button className="gallery-close" onClick={() => setSelected(null)} aria-label="Close photo viewer"><X/></button><button className="gallery-prev" onClick={event => { event.stopPropagation(); setSelected((selected - 1 + visible.length) % visible.length) }} aria-label="Previous photo"><ArrowLeft/></button><figure onClick={event => event.stopPropagation()}><img src={visible[selected].src} alt={visible[selected].alt}/><figcaption>{visible[selected].alt}</figcaption></figure><button className="gallery-next" onClick={event => { event.stopPropagation(); setSelected((selected + 1) % visible.length) }} aria-label="Next photo"><ArrowRight/></button></div>}</>
}
