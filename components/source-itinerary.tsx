type SourceItineraryProps = { text: string }

const sectionStart = /^(?:[^\p{L}\p{N}]*day\s*\d+\b|\d{1,2}[- ](?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)\b|(?:package\s+)?inclusions?\b|(?:package\s+)?exclusions?\b|important\s+(?:notes?|information)\b|accommodation\s+details\b)/iu

export function SourceItinerary({ text }: SourceItineraryProps) {
  const sections: { heading: string; content: string[] }[] = []
  let current = { heading: 'Trip overview and source notes', content: [] as string[] }

  for (const paragraph of text.split(/\n{2,}/)) {
    const trimmed = paragraph.trim()
    if (!trimmed) continue
    if (sectionStart.test(trimmed)) {
      if (current.content.length || current.heading !== 'Trip overview and source notes') sections.push(current)
      const [heading, ...rest] = trimmed.split('\n')
      current = { heading, content: rest.length ? [rest.join('\n')] : [] }
    } else {
      current.content.push(trimmed)
    }
  }
  if (current.content.length || current.heading !== 'Trip overview and source notes') sections.push(current)

  return <>
    <p className="sample-notice">The information below is transcribed from an original sample quotation. Dates, prices, policies and availability may be outdated or specific to that quotation; please confirm all details with our team.</p>
    <ol className="itinerary-list source-itinerary">{sections.map((section, index) => <li key={index}><details open={index === 0}><summary>{section.heading}<span>+</span></summary><div className="source-itinerary-content">{section.content.map((paragraph, paragraphIndex) => <p className="whitespace-pre-wrap break-words" key={paragraphIndex}>{paragraph}</p>)}</div></details></li>)}</ol>
  </>
}
