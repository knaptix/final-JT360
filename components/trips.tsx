import Link from 'next/link'
import { ArrowRight, Clock3, MapPin } from 'lucide-react'
import { getTrips } from '@/lib/cms'

type Trip = Awaited<ReturnType<typeof getTrips>>[number]
export function TripCard({ trip }: { trip: Trip }) { const t = trip.data; return <article className="trip-card"><Link href={`/trips/${trip.slug}`} className="trip-image" style={{backgroundImage:`url(${t.image})`}} aria-label={`Explore ${t.title}`}><span className="sample-tag">SAMPLE JOURNEY</span><span className="image-arrow"><ArrowRight size={18}/></span></Link><div className="trip-info"><div className="trip-location"><MapPin size={14}/> {t.location}</div><h3><Link href={`/trips/${trip.slug}`}>{t.title}</Link></h3><p className="trip-categories">{t.category}</p><p className="trip-availability">Availability not confirmed</p><div className="trip-bottom"><span><Clock3 size={15}/> {t.duration}</span><span>Example <strong>₹{t.price.toLocaleString('en-IN')}</strong><small> / person</small></span></div></div></article> }
export function TripGrid({ trips }: { trips: Trip[] }) { return <div className="trip-grid">{trips.map(trip => <TripCard trip={trip} key={trip.slug}/>)}</div> }
