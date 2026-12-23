import { useState } from 'react'
import { Link } from 'react-router-dom'
import hoaGuides, { type Amenity, type HoaGuide, type VillageGuide } from '../data/hoaGuides'
import { saveLead, validateEmail } from '../lib/leads'
import { usePageMeta } from '../hooks/usePageMeta'

const latest = hoaGuides[0]

function post(name: string, body: Record<string, unknown>) {
  return fetch(`/.netlify/functions/${name}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
}

function DownloadForm({ year }: { year: number }) {
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')

  async function handleSubmit(ev: React.FormEvent) {
    ev.preventDefault()
    if (!firstName.trim() || !lastName.trim() || !validateEmail(email)) {
      setError('Please enter your first name, last name and a valid email.')
      return
    }
    setError('')
    setStatus('sending')
    const contact = { firstName: firstName.trim(), lastName: lastName.trim(), email: email.trim() }
    const source = `Website - ${year} HOA Guide Download`

    try {
      const res = await post('send-hoa-guide', { ...contact, year })
      if (!res.ok) throw new Error(`send-hoa-guide returned ${res.status}`)
    } catch (err) {
      console.error(err)
      setStatus('idle')
      setError('The guide did not send. Please try again, or text me at 801-580-0647 and I will send it to you.')
      return
    }

    // The guide is on its way. Newsletter and CRM problems should not show the visitor an error.
    post('subscribe-newsletter', { ...contact, source }).catch(err => console.error(err))
    post('send-lead', {
      ...contact,
      source,
      message: `Requested the ${year} Daybreak HOA and Amenities Guide.`,
    }).catch(err => console.error(err))
    try {
      saveLead({ ...contact, source: 'hoa-guide-download', isNewsletter: true })
    } catch (err) {
      console.error(err)
    }
    setStatus('sent')
  }

  if (status === 'sent') {
    return (
      <p role="status" className="hoa-form-sent">
        Your guide is on its way to {email.trim()}. If you don't see it in a few minutes, check your spam folder.
      </p>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="hoa-form-fields">
        <div>
          <label className="form-label" htmlFor="hoa-first">First name</label>
          <input id="hoa-first" className="form-input--dark" autoComplete="given-name" value={firstName} onChange={e => setFirstName(e.target.value)} />
        </div>
        <div>
          <label className="form-label" htmlFor="hoa-last">Last name</label>
          <input id="hoa-last" className="form-input--dark" autoComplete="family-name" value={lastName} onChange={e => setLastName(e.target.value)} />
        </div>
        <div>
          <label className="form-label" htmlFor="hoa-email">Email</label>
          <input id="hoa-email" type="email" className="form-input--dark" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} />
        </div>
      </div>
      {error && <p role="alert" className="hoa-form-error">{error}</p>}
      <button type="submit" className="btn-gold" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending...' : `Email me the ${year} guide`}
      </button>
      <p className="hoa-form-note">
        I'll email you the PDF and add you to my Daybreak newsletter. Unsubscribe any time.
      </p>
    </form>
  )
}

function AmenityList({ items }: { items: Amenity[] }) {
  return (
    <ul className="hoa-list">
      {items.map((item, i) => (
        <li key={i}>
          {item.name && <strong>{item.name} </strong>}
          {item.text}
        </li>
      ))}
    </ul>
  )
}

function Change({ value = '' }: { value?: string }) {
  const color = value.startsWith('+') ? '#8B2A1E' : value.startsWith('-') ? '#1F6B3A' : undefined
  return <td style={{ color }}>{value}</td>
}

function Village({ village, year }: { village: VillageGuide; year: number }) {
  return (
    <section id={`${year}-${village.id}`} className="hoa-village">
      {village.image && (
        <figure className="hoa-figure">
          <img
            src={`/guides/${year}/${village.image}`}
            alt={`Illustration of ${village.name} in Daybreak, South Jordan, Utah`}
            width={1200}
            height={900}
            loading="lazy"
          />
          <figcaption>Illustration</figcaption>
        </figure>
      )}
      <h3>{village.name}</h3>
      {village.summary && <p>{village.summary}</p>}

      <h4>{year} HOA costs</h4>
      <table className="hoa-table">
        <thead>
          <tr>
            <th scope="col">Home type</th>
            <th scope="col">Added to base</th>
            <th scope="col">{year} total / month</th>
            <th scope="col">Change from {year - 1}</th>
          </tr>
        </thead>
        <tbody>
          {village.costs.map(row => (
            <tr key={row.type}>
              <th scope="row">{row.type}</th>
              {row.mls ? (
                <td colSpan={3}>MLS-reported {row.mls}</td>
              ) : (
                <>
                  <td>{row.added}</td>
                  <td><strong>{row.total}</strong></td>
                  <Change value={row.change} />
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
      {village.note && <p className="hoa-note">{village.note}</p>}

      {village.amenityGroups.map(group => (
        <div key={group.title}>
          <h4>{group.title}</h4>
          <AmenityList items={group.items} />
        </div>
      ))}

      {village.whatsNew && (
        <p className="hoa-new"><strong>New for {year}:</strong> {village.whatsNew}</p>
      )}
      {village.pageSlug && (
        <Link className="hoa-link" to={`/service-areas/daybreak/neighborhoods/${village.pageSlug}`}>
          Read the {village.name} neighborhood guide →
        </Link>
      )}
    </section>
  )
}

function GuideContent({ guide }: { guide: HoaGuide }) {
  const { year } = guide
  return (
    <div className="hoa-guide">
      <section>
        <h2>What changed for {year}</h2>
        <div className="hoa-base">
          <span>{guide.baseMonthly}</span>
          <p>{guide.baseSummary}</p>
        </div>

        <h4>What makes up the base fee</h4>
        <table className="hoa-table">
          <thead>
            <tr>
              <th scope="col">Charge</th>
              <th scope="col">{year - 1} / month</th>
              <th scope="col">{year} / month</th>
              <th scope="col">Change</th>
            </tr>
          </thead>
          <tbody>
            {guide.baseFee.map(row => (
              <tr key={row.charge}>
                <th scope="row">{row.charge}</th>
                <td>{row.before}</td>
                <td><strong>{row.now}</strong></td>
                <Change value={row.change} />
              </tr>
            ))}
          </tbody>
        </table>
        <p className="hoa-note">{guide.billingNote}</p>

        <h4>Why it went up</h4>
        <p>{guide.whyItChanged}</p>

        <h4>New amenities planned for {year}</h4>
        <AmenityList items={guide.newAmenities} />
        <p className="hoa-note">{guide.newAmenitiesNote}</p>

        <h4>Biggest moves in total monthly cost</h4>
        <table className="hoa-table">
          <thead>
            <tr>
              <th scope="col">Association</th>
              <th scope="col">{year} total</th>
              <th scope="col">Change</th>
            </tr>
          </thead>
          <tbody>
            {guide.biggestMoves.map(row => (
              <tr key={row.name}>
                <th scope="row">{row.name}</th>
                <td><strong>{row.total}</strong></td>
                <Change value={row.change} />
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section>
        <h2>{year} cost comparison</h2>
        <p>Total per month, including the {guide.baseMonthly} base and any village or townhome fee.</p>
        <table className="hoa-table hoa-table--compare">
          <thead>
            <tr>
              <th scope="col">Association or home type</th>
              <th scope="col">Neighborhood</th>
              <th scope="col">{year} total</th>
              <th scope="col">Change</th>
            </tr>
          </thead>
          <tbody>
            {guide.comparison.map(row => (
              <tr key={row.name}>
                <th scope="row">{row.name}</th>
                <td>{row.neighborhood}</td>
                <td><strong>{row.total}</strong></td>
                <Change value={row.change} />
              </tr>
            ))}
          </tbody>
        </table>
        <p className="hoa-note">{guide.comparisonNote}</p>
      </section>

      <section>
        <h2>Included with every home</h2>
        <p>Every Daybreak resident gets these through the base fee, no matter the neighborhood.</p>
        {guide.included.map(group => (
          <div key={group.title}>
            <h4>{group.title}</h4>
            <AmenityList items={group.items} />
          </div>
        ))}
        <h4>What townhome and condo fees add</h4>
        <p>{guide.townhomeFeesAdd}</p>
        <p className="hoa-note">{guide.includedNote}</p>
      </section>

      <section>
        <h2>HOA costs and amenities by neighborhood</h2>
        <nav className="hoa-jump" aria-label="Jump to a neighborhood">
          {guide.villages.map(v => <a key={v.id} href={`#${year}-${v.id}`}>{v.name}</a>)}
        </nav>
        {guide.villages.map(v => <Village key={v.id} village={v} year={year} />)}
      </section>

      <section>
        <h2>Before you buy</h2>
        <AmenityList items={guide.beforeYouBuy} />
        <h4>Where these numbers come from</h4>
        <AmenityList items={guide.sources} />
        <p className="hoa-note">{guide.disclaimer}</p>
      </section>
    </div>
  )
}

export default function DaybreakHoaFees() {
  usePageMeta(latest.metaTitle, latest.metaDescription)
  const [year, setYear] = useState(latest.year)
  const guide = hoaGuides.find(g => g.year === year) ?? latest

  return (
    <main>
      {/* HERO */}
      <section className="section section--primary" style={{ textAlign: 'center' }}>
        <div className="content-wrap" style={{ maxWidth: '820px' }}>
          <p className="eyebrow" style={{ marginBottom: '16px' }}>{latest.year} Cost Guide</p>
          <h1 style={{ fontSize: 'clamp(34px,5vw,56px)', color: '#fff', marginBottom: '20px' }}>
            Daybreak HOA Fees and Amenities by Neighborhood
          </h1>
          <p style={{ fontSize: '18px', fontWeight: 300, color: '#ccc' }}>
            What each village costs per month, what you get for it, and what changed this year.
          </p>
        </div>
      </section>
      <div className="gold-rule-full" />

      {/* INTRO */}
      <section className="section section--light">
        <div className="content-wrap hoa-intro">
          <div>
            <h2>How much are Daybreak HOA fees in {latest.year}?</h2>
            <p>
              Daybreak HOA fees in {latest.year} start at {latest.baseMonthly} a month, or {latest.baseQuarterly} a
              quarter, for most homes. That base fee pays for the Daybreak Community Association and Quantum Fiber
              internet. Daybreak townhomes and condos usually add a second fee for exterior maintenance, landscaping,
              building insurance and reserves. With both fees, published townhome and condo totals run
              from {latest.attachedRange} a month.
            </p>
            <p>
              Check the HOA cost before you compare homes for sale in Daybreak Utah, because it changes what you can
              afford. That matters most with Daybreak townhomes for sale and Daybreak condos for sale. Sellers should
              know it too, since monthly dues shape how buyers weigh Daybreak home values.
            </p>
          </div>
          <div>
            <h2>What amenities does Daybreak have?</h2>
            <p>
              Every home gets the same core Daybreak amenities through the base fee: five pools, free boat rentals on
              Oquirrh Lake, a fitness center, sports courts, dozens of parks and 50+ miles of trails. Garden Park,
              SpringHouse, Lake Village and The Island add residents-only amenities. SoDa Row puts shops and
              restaurants within walking distance.
            </p>
            <p>
              Moving to Daybreak Utah? Use this as a Daybreak neighborhood guide to cost and amenities, whether you
              want resale or Daybreak new construction homes. The best neighborhoods in Daybreak depend on your budget
              and what you'll use. I live in Garden Park, so if you're buying a home in Daybreak, ask me what living
              here is like.
            </p>
          </div>
        </div>
      </section>

      {/* DOWNLOAD */}
      <section id="download" className="section section--dark">
        <div className="content-wrap" style={{ maxWidth: '860px' }}>
          <p className="eyebrow" style={{ marginBottom: '12px' }}>Free PDF</p>
          <h2 style={{ fontSize: 'clamp(26px,3vw,40px)', color: '#fff', marginBottom: '12px' }}>
            Get the {latest.year} Daybreak HOA and Amenities Guide
          </h2>
          <p style={{ fontSize: '16px', fontWeight: 300, color: '#ccc', marginBottom: '28px' }}>
            The full guide as a PDF you can save, print or take on home tours.
          </p>
          <DownloadForm year={latest.year} />
        </div>
      </section>

      {/* GUIDE */}
      <section className="section section--light">
        <div className="content-wrap" style={{ maxWidth: '960px' }}>
          <div role="tablist" aria-label="Guide year" className="hoa-tabs">
            {hoaGuides.map(g => (
              <button
                key={g.year}
                id={`hoa-tab-${g.year}`}
                role="tab"
                aria-selected={g.year === year}
                aria-controls="hoa-panel"
                onClick={() => setYear(g.year)}
              >
                {g.year}
              </button>
            ))}
          </div>
          <div id="hoa-panel" role="tabpanel" aria-labelledby={`hoa-tab-${year}`}>
            <GuideContent guide={guide} />
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="section section--primary" style={{ textAlign: 'center' }}>
        <div className="content-wrap" style={{ maxWidth: '600px' }}>
          <h2 style={{ fontSize: 'clamp(26px,3vw,40px)', color: '#fff', marginBottom: '16px' }}>
            Questions about a specific address?
          </h2>
          <p style={{ fontSize: '16px', color: '#aaa', marginBottom: '8px' }}>
            Send it to me and I'll look up its HOA costs.
          </p>
          <p style={{ fontSize: '14px', color: '#aaa', marginBottom: '32px' }}>
            Tommy Wolf, REALTOR® | <a href="tel:8015800647">801-580-0647</a><br />
            The Lawson Team at eXp Realty | Utah license 13741842-SA00
          </p>
          <Link to="/contact" className="btn-gold">Ask Tommy</Link>
        </div>
      </section>
    </main>
  )
}
