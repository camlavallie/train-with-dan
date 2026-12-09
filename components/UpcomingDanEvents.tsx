import { getUpcomingEvents, type DanEvent } from '@/lib/events'

// "Mar 5–6, 2027" -> { month: 'Mar', days: '5–6', year: '2027' }
const splitDate = (date: string) => {
  const match = date.match(/^(\w+)\s+([\d–-]+),\s*(\d{4})$/)
  return match
    ? { month: match[1], days: match[2], year: match[3] }
    : { month: '', days: date, year: '' }
}

function EventCard({ event }: { event: DanEvent }) {
  const { month, days, year } = splitDate(event.date)
  const venueTba = event.venue === 'Venue TBA'

  return (
    <article className="group flex h-full flex-col rounded-[2rem] border border-black/5 bg-white p-7 shadow-[0_20px_50px_rgba(0,0,0,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_28px_60px_rgba(0,0,0,0.12)]">
      {/* Date block */}
      <div className="flex w-fit items-stretch overflow-hidden whitespace-nowrap rounded-2xl bg-neutral-950 text-white">
        <div className="flex items-center bg-amber-400 px-4 text-black">
          <span className="text-sm font-black uppercase tracking-[0.2em]">{month}</span>
        </div>
        <div className="flex items-center gap-3 px-4 py-3">
          <span className="text-3xl font-black leading-none tracking-tight">{days}</span>
          <span className="border-l border-white/20 pl-3 text-[11px] font-semibold leading-4 tracking-[0.16em] text-white/60">
            FRI–SAT
            <br />
            {year}
          </span>
        </div>
      </div>

      {/* Name */}
      <p className="mt-7 text-xs font-bold uppercase tracking-[0.24em] text-amber-600">
        Power + Love
      </p>
      <h3 className="mt-2 text-3xl font-black leading-tight tracking-tight text-neutral-950">
        {event.city}
      </h3>

      {/* Location */}
      <div className="mt-5 flex gap-3 text-neutral-600">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="mt-1 h-4 w-4 shrink-0 fill-none stroke-amber-500 stroke-2"
        >
          <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
          <circle cx="12" cy="9.5" r="2.5" />
        </svg>
        <p className="text-base leading-6">
          {venueTba ? (
            <>
              <span className="font-semibold text-neutral-900">Venue to be announced</span>
              <br />
              {event.city}
            </>
          ) : (
            <>
              <span className="font-semibold text-neutral-900">{event.venue}</span>
              {event.address && (
                <>
                  <br />
                  {event.address}
                </>
              )}
              {event.cityState && (
                <>
                  <br />
                  {event.cityState}
                </>
              )}
            </>
          )}
        </p>
      </div>

      {venueTba && (
        <p className="mt-5 rounded-2xl border border-dashed border-amber-300 bg-amber-50/60 px-4 py-3 text-sm leading-6 text-amber-800">
          Venue details coming soon. Registration is open now.
        </p>
      )}

      {event.kids && (
        <p className="mt-5 inline-flex w-fit items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-amber-700">
          <span aria-hidden="true">★</span> Includes Power + Love Kids
        </p>
      )}

      {/* Pinned to the bottom so every card lines up */}
      <div className="mt-auto pt-8">
      <a
        href={event.href}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-neutral-950 px-6 py-4 text-sm font-bold uppercase tracking-[0.18em] text-white transition group-hover:bg-amber-400 group-hover:text-black"
      >
        Register Now
        <span aria-hidden="true">&rarr;</span>
      </a>
      </div>
    </article>
  )
}

export default function UpcomingDanEvents() {
  const visibleEvents = getUpcomingEvents()

  if (visibleEvents.length === 0) {
    return null
  }

  return (
    <section
      id="upcoming-events"
      className="scroll-mt-20 bg-[#f5f1ea] py-24 text-neutral-950"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.28em] text-amber-500">
            2027 Training Events
          </p>

          <h2 className="mt-4 text-4xl font-black uppercase tracking-tight sm:text-5xl lg:text-6xl">
            Upcoming Dan Mohler
            <br />
            Training Events
          </h2>

          <p className="mt-6 text-lg leading-8 text-neutral-600">
            Find an upcoming training event near you and join us for worship,
            identity, freedom, and practical equipping.
          </p>

          <p className="mx-auto mt-6 inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-full border border-black/10 bg-white/70 px-5 py-2.5 text-sm font-semibold text-neutral-700">
            <span>Every event runs Friday–Saturday</span>
            <span aria-hidden="true" className="hidden text-amber-500 sm:inline">•</span>
            <span>Doors 8:00 AM Friday</span>
            <span aria-hidden="true" className="hidden text-amber-500 sm:inline">•</span>
            <span>Final session 7:00 PM Saturday (local time)</span>
          </p>
        </div>

        <div
          className={`mx-auto mt-14 grid gap-6 sm:auto-rows-fr lg:gap-8 ${
            visibleEvents.length === 1
              ? 'max-w-xl'
              : visibleEvents.length === 2
                ? 'max-w-4xl sm:grid-cols-2'
                : 'sm:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {visibleEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </div>
    </section>
  )
}
