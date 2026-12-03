import { useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { photos, type Trip } from '../lib/trips'
import { TripCard } from '../components/TripCard'

const emptyFilters = { destination: '', category: '' }

export function HomePage({ trips }: { trips: readonly Trip[] }) {
  const tripTypes = [...new Set(trips.map((trip) => trip.category))]
  const [draft, setDraft] = useState(emptyFilters)
  const [filters, setFilters] = useState(emptyFilters)
  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null)
  const resultsHeading = useRef<HTMLHeadingElement>(null)
  const tripDialog = useRef<HTMLDialogElement>(null)

  const results = trips.filter((trip) =>
    (!filters.destination || trip.destination === filters.destination) &&
    (!filters.category || trip.category === filters.category),
  )

  function findTrips(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFilters(draft)
    resultsHeading.current?.focus()
  }

  function filterByCategory(category: string) {
    setDraft((currentDraft) => ({ ...currentDraft, category }))
    setFilters((currentFilters) => ({ ...currentFilters, category }))
  }

  function resetFilters() {
    setDraft(emptyFilters)
    setFilters(emptyFilters)
    resultsHeading.current?.focus()
  }

  return (
    <>
        <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-ink text-white">
          <img
            src={photos + 'bacuit-bay.jpg'}
            alt=""
            width={1280}
            height={853}
            fetchPriority="high"
            className="absolute inset-0 -z-20 size-full object-cover object-[57%_center] sm:object-[center_54%]"
          />
          <div className="hero-shade absolute inset-0 -z-10" aria-hidden="true" />
          <div className="pointer-events-none absolute -top-24 right-0 -z-10 h-96 w-96 rounded-full bg-ocean/20 blur-3xl" aria-hidden="true" />
          <div className="page-width flex min-h-[500px] items-center py-20 sm:min-h-[540px] sm:pb-28 lg:min-h-[560px]">
            <div className="max-w-2xl">
              <p className="mb-5 inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold tracking-[0.18em] text-sky-100 uppercase backdrop-blur-md">
                <span className="size-2 rounded-full bg-ocean" aria-hidden="true" />
                Explore the Philippines
              </p>
              <h1 id="hero-title" className="font-display text-[clamp(3.65rem,9vw,7.4rem)] leading-[0.9] tracking-[-0.06em]">
                Find your
                <br />
                <em className="pr-3 font-normal text-sky-200">next island.</em>
              </h1>
              <p className="mt-6 max-w-[27rem] text-base leading-relaxed text-white/90 sm:text-lg">
                Island-hop through Palawan, follow the hills of Bohol, or slow down on Siargao—curated routes built around your pace.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href="#trips" className="primary-button min-h-12 gap-2">
                  Browse itineraries <span aria-hidden="true">↓</span>
                </a>
                <Link to="/tours" className="inline-flex min-h-12 items-center rounded-xl border border-white/25 bg-white/10 px-5 text-sm font-bold text-white backdrop-blur-md transition-colors hover:bg-white/20">
                  Full catalog
                </Link>
              </div>
            </div>
          </div>
          <p className="absolute right-8 bottom-14 hidden items-center gap-2 rounded-full border border-white/25 bg-ink/70 px-4 py-2 text-xs font-semibold tracking-wide text-white backdrop-blur-md lg:inline-flex xl:right-[max(2rem,calc((100vw-76rem)/2))]">
            <span className="size-1.5 rounded-full bg-sky-300" aria-hidden="true" />
            Bacuit Bay, El Nido
          </p>
        </section>

        <div className="page-width relative z-10 -mt-8 sm:-mt-11">
          <form onSubmit={findTrips} aria-label="Trip finder" className="grid gap-3 rounded-[1.5rem] border border-white/80 bg-white/95 p-4 shadow-[0_20px_50px_#0c4a6e1f] backdrop-blur-md sm:grid-cols-2 sm:gap-4 sm:p-5 lg:grid-cols-[1fr_1fr_auto]">
            <label htmlFor="destination" className="rounded-xl bg-mist px-4 pt-2.5 pb-1">
              <span className="block text-xs font-bold text-muted">Where to?</span>
              <select id="destination" value={draft.destination} onChange={(event) => setDraft({ ...draft, destination: event.target.value })} className="min-h-11 w-full cursor-pointer rounded-sm bg-transparent pr-2 font-bold text-ink">
                <option value="">Any destination</option>
                {trips.map(({ destination }) => <option key={destination}>{destination}</option>)}
              </select>
            </label>
            <label htmlFor="trip-category" className="rounded-xl bg-mist px-4 pt-2.5 pb-1">
              <span className="block text-xs font-bold text-muted">Trip style</span>
              <select id="trip-category" value={draft.category} onChange={(event) => setDraft({ ...draft, category: event.target.value })} className="min-h-11 w-full cursor-pointer rounded-sm bg-transparent pr-2 font-bold text-ink">
                <option value="">Any trip style</option>
                {tripTypes.map((category) => <option key={category}>{category}</option>)}
              </select>
            </label>
            <button type="submit" className="primary-button min-h-13 gap-6 sm:col-span-2 lg:col-span-1 lg:px-8">
              Find trips <span aria-hidden="true">→</span>
            </button>
          </form>
        </div>

        <section id="trips" aria-labelledby="trip-heading" className="page-width scroll-mt-8 pt-14 pb-20 sm:pt-20 sm:pb-24">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
            <div>
              <h2 ref={resultsHeading} id="trip-heading" tabIndex={-1} className="w-fit rounded-sm font-display text-[clamp(2.6rem,6vw,4.1rem)] leading-none tracking-[-0.06em] text-ink">Explore the islands</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">Sample itineraries for three ways to see the Philippines.</p>
            </div>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by trip style">
              {['', ...tripTypes].map((category) => (
                <button
                  key={category}
                  type="button"
                  aria-pressed={category === filters.category}
                  onClick={() => filterByCategory(category)}
                  className="min-h-11 cursor-pointer rounded-full border border-line bg-white px-4 text-sm font-semibold text-ink transition-all duration-200 hover:border-deep-blue/50 hover:bg-mist aria-pressed:border-deep-blue aria-pressed:bg-deep-blue aria-pressed:text-white aria-pressed:shadow-sm"
                >
                  {category || 'All styles'}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex min-h-11 items-center justify-between gap-4">
            <p role="status" className="text-sm font-medium text-muted">
              {results.length} {results.length === 1 ? 'trip' : 'trips'}{filters.destination && ' in ' + filters.destination}
            </p>
            {(filters.destination || filters.category) && (
              <button type="button" onClick={resetFilters} className="min-h-11 cursor-pointer rounded-sm text-sm font-bold text-deep-blue underline underline-offset-4">Clear filters</button>
            )}
          </div>

          {results.length === 0 ? (
            <div className="rounded-2xl border border-line bg-white px-6 py-10 text-center sm:py-14">
              <h3 className="font-display text-2xl text-ink">No trips match these filters</h3>
              <p className="mt-2 text-sm text-muted">Choose a different destination or trip style to see more itineraries.</p>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((trip) => (
                <TripCard key={trip.slug} trip={trip} onPreview={(selected) => {
                  setSelectedTrip(selected)
                  tripDialog.current?.showModal()
                }} />
              ))}
            </div>
          )}
          <Link to="/tours" className="mt-8 inline-flex min-h-11 items-center rounded-sm text-sm font-bold text-deep-blue underline underline-offset-4">Browse the full catalog <span aria-hidden="true" className="ml-2">→</span></Link>
        </section>

        <section aria-labelledby="bento-heading" className="border-t border-line bg-mist/60 py-16 sm:py-20">
          <div className="page-width">
            <div className="max-w-xl">
              <p className="text-xs font-extrabold tracking-[0.16em] text-deep-blue uppercase">Travel at your pace</p>
              <h2 id="bento-heading" className="mt-2 font-display text-[clamp(2rem,4.5vw,3rem)] leading-tight tracking-[-0.04em] text-ink">
                Designed for unhurried island days.
              </h2>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-3">
              <div className="flex flex-col justify-between rounded-[1.5rem] border border-line bg-white p-6 shadow-[0_6px_24px_#15242d08]">
                <div className="inline-flex size-11 items-center justify-center rounded-xl bg-mist text-deep-blue" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10Z" />
                    <circle cx="12" cy="11" r="2.2" />
                  </svg>
                </div>
                <div className="mt-6">
                  <h3 className="font-display text-xl text-ink">Curated island routes</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    Handpicked lagoons, countryside viewpoints, and coastal stays across Palawan, Bohol, and Siargao.
                  </p>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-[1.5rem] border border-line bg-white p-6 shadow-[0_6px_24px_#15242d08]">
                <div className="inline-flex size-11 items-center justify-center rounded-xl bg-mist text-deep-blue" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-5">
                    <rect x="3" y="5" width="18" height="16" rx="2.5" />
                    <path strokeLinecap="round" d="M8 3v4M16 3v4M3 10h18" />
                  </svg>
                </div>
                <div className="mt-6">
                  <h3 className="font-display text-xl text-ink">Flexible trip requests</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    Choose your preferred dates and group size in minutes, then track your booking status in your account.
                  </p>
                </div>
              </div>

              <div className="relative flex flex-col justify-between overflow-hidden rounded-[1.5rem] bg-ink p-6 text-white shadow-[0_14px_34px_#15242d26]">
                <div className="pointer-events-none absolute -top-12 -right-12 size-44 rounded-full bg-ocean/30 blur-2xl" aria-hidden="true" />
                <div className="relative">
                  <p className="text-xs font-bold tracking-[0.14em] text-sky-200 uppercase">Start planning</p>
                  <h3 className="mt-2 font-display text-2xl leading-snug">Ready for your next island?</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/80">
                    Compare all itineraries or sign in to view your saved requests.
                  </p>
                </div>
                <div className="relative mt-6 flex flex-wrap gap-3">
                  <Link to="/tours" className="primary-button min-h-11 px-5 text-sm">
                    Explore all tours <span aria-hidden="true" className="ml-2">→</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      <dialog ref={tripDialog} aria-labelledby="itinerary-title" className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-[1.5rem] border border-line bg-white p-6 text-ink shadow-2xl backdrop:bg-ink/70 sm:p-8">
        {selectedTrip && <>
        <div className="flex flex-wrap items-center justify-between gap-x-4">
          <p className="text-xs font-extrabold tracking-[0.12em] text-deep-blue uppercase">Sample itinerary · {selectedTrip.duration}</p>
          <form method="dialog">
            <button type="submit" className="min-h-11 cursor-pointer rounded-sm px-2 text-sm font-bold text-deep-blue hover:underline hover:underline-offset-4">Close</button>
          </form>
        </div>
        <h2 id="itinerary-title" className="mt-2 font-display text-4xl leading-none tracking-[-0.055em]">{selectedTrip.title}</h2>
        <p className="mt-4 leading-relaxed text-muted">{selectedTrip.description}</p>
        <ul className="mt-5 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink">
          {selectedTrip.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
        </ul>
        <Link className="primary-button mt-6 min-h-11" to={'/tours/' + selectedTrip.slug} onClick={() => tripDialog.current?.close()}>Full trip details</Link>
        </>}
      </dialog>
    </>
  )
}
