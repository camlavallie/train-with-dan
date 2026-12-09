import Image, { StaticImageData } from 'next/image'
import dan1 from '@/assets/images/dan1.jpg'
import dan3 from '@/assets/images/dan3.jpg'
import dan4 from '@/assets/images/dan4.jpg'
import dan5 from '@/assets/images/dan5.jpg'
import dan6 from '@/assets/images/dan6.jpg'
import dan7 from '@/assets/images/dan7.jpg'
import { getActiveEvent } from '@/lib/events'
import HeroCountdown from '@/components/HeroCountdown'

type DetailCard = {
  title: string
  description: string
}

const detailCards: DetailCard[] = [
  {
    title: 'Identity',
    description:
      'Be strengthened in who you are in Christ and what it means to live from freedom, not striving.',
  },
  {
    title: 'Teaching',
    description:
      'Receive clear, life-giving teaching centered on Jesus, transformation, and everyday faith.',
  },
  {
    title: 'Activation',
    description:
      'Move beyond inspiration into response, obedience, and practical kingdom living.',
  },
]

const galleryImages: StaticImageData[] = [dan1, dan3, dan4, dan5, dan6, dan7]

export default function TrainWithDan() {
  const activeEvent = getActiveEvent()

  return (
    <main className="bg-black text-white">
      <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-black">
        {/* Background video (poster image for reduced-motion users and while loading) */}
        <div className="absolute inset-0 -z-10 bg-[url('/videos/trainwithdan-hero-poster.jpg')] bg-cover bg-[position:60%_center]">
          <video
            className="h-full w-full object-cover object-[60%_center] motion-reduce:hidden"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster="/videos/trainwithdan-hero-poster.jpg"
            aria-hidden="true"
          >
            <source src="/videos/trainwithdan-hero.mp4" type="video/mp4" />
          </video>
          {/* Readability + warmth overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/35 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/5 to-black/25" />
          {/* Extra shade on phones, where centered text sits over the busiest part of the video */}
          <div className="absolute inset-0 bg-black/30 md:hidden" />
        </div>

        <div className="relative w-full px-6 pb-14 pt-32 text-center sm:px-10 sm:pb-20 md:text-left lg:px-16 lg:pb-24 xl:px-24 2xl:px-32">
          <div className="mx-auto max-w-3xl md:mx-0">
            <p className="inline-flex items-center gap-2.5 rounded-full border border-amber-300/30 bg-black/40 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-amber-200 backdrop-blur-md sm:text-xs sm:tracking-[0.28em]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75 motion-reduce:hidden" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-400" />
              </span>
              Next Up • {activeEvent.name}
            </p>

            <h1 className="mt-6 text-[3.4rem] font-black uppercase leading-[0.88] tracking-[-0.03em] text-white sm:text-7xl lg:text-[5.5rem] xl:text-[6.25rem]">
              Train with
              <br />
              <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-orange-500 bg-clip-text text-transparent sm:whitespace-nowrap">
                Dan Mohler
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-white/80 md:mx-0 sm:text-lg sm:leading-8">
              Freedom and knowing who you are in Christ is just the beginning.
              Two days of worship, identity, practical teaching, and activation
              for everyday life with Jesus.
            </p>

            {/* Event facts */}
            <dl className="mx-auto mt-8 grid max-w-2xl md:mx-0 grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 backdrop-blur-md sm:grid-cols-3">
              <div className="bg-black/55 px-5 py-4">
                <dt className="text-[10px] font-bold uppercase tracking-[0.24em] text-amber-300/90">
                  When
                </dt>
                <dd className="mt-1 text-base font-bold text-white sm:text-lg">
                  {activeEvent.date}
                </dd>
              </div>
              <div className="bg-black/55 px-5 py-4">
                <dt className="text-[10px] font-bold uppercase tracking-[0.24em] text-amber-300/90">
                  Where
                </dt>
                <dd className="mt-1 text-base font-bold text-white sm:text-lg">
                  {activeEvent.city}
                </dd>
              </div>
              <div className="col-span-2 bg-black/55 px-5 py-4 sm:col-span-1">
                <dt className="text-[10px] font-bold uppercase tracking-[0.24em] text-amber-300/90">
                  {activeEvent.kids ? 'For the family' : 'Venue'}
                </dt>
                <dd className="mt-1 text-base font-bold text-white sm:text-lg">
                  {activeEvent.kids ? 'Power + Love Kids' : activeEvent.venue}
                </dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-col items-center gap-6 md:items-start lg:flex-row lg:items-center lg:gap-8">
              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:gap-4">
                <a
                  href={activeEvent.href}
                  className="group inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-full bg-amber-400 px-8 py-4 text-sm font-black uppercase tracking-[0.18em] text-black transition hover:-translate-y-0.5 hover:bg-amber-300"
                >
                  Register Now
                  <span aria-hidden="true" className="transition group-hover:translate-x-1">
                    &rarr;
                  </span>
                </a>
                <a
                  href="#upcoming-events"
                  className="inline-flex items-center justify-center whitespace-nowrap rounded-full border border-white/25 bg-white/5 px-8 py-4 text-sm font-bold uppercase tracking-[0.18em] text-white backdrop-blur-md transition hover:bg-white/15"
                >
                  All 2027 Dates
                </a>
              </div>

              <HeroCountdown startsAt={activeEvent.startsAt} />
            </div>
          </div>
        </div>

        <a
          href="#event-info"
          aria-label="Scroll to event info"
          className="absolute bottom-6 right-6 hidden h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white/70 transition hover:border-amber-300 hover:text-amber-300 sm:flex lg:right-12"
        >
          <span className="animate-bounce motion-reduce:animate-none" aria-hidden="true">
            &darr;
          </span>
        </a>
      </section>

      <section className="border-y border-white/10 bg-neutral-950/70">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-300/90">
              {activeEvent.date} • {activeEvent.city}
            </p>

            <h2 className="mt-5 text-4xl font-black uppercase leading-[0.95] tracking-tight sm:text-5xl lg:text-6xl">
              Identity.
              <br />
              Freedom.
              <br />
              Activation.
            </h2>

            <p className="mx-auto mt-6 max-w-3xl text-base leading-7 text-white/70 sm:text-lg sm:leading-8">
              This is a gathering for believers hungry to know Him more deeply,
              walk in freedom, and live the gospel with clarity, boldness, and
              love.
            </p>
          </div>
        </div>
      </section>

      <section
        id="event-info"
        className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-12 lg:py-24"
      >
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03]">
            <div className="relative aspect-[4/3] w-full">
              <Image
                src={dan1}
                alt="Train with Dan"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10" />
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-amber-300/90">
              What Is Train with Dan?
            </p>

            <h2 className="mt-5 text-4xl font-black uppercase leading-[0.95] tracking-tight sm:text-5xl lg:text-6xl">
              A life-giving
              <br />
              training event
            </h2>

            <div className="mt-8 space-y-5 text-base leading-7 text-white/72 sm:text-lg sm:leading-8">
              <p>
                Train with Dan Mohler is a focused event built to encourage,
                awaken, and equip believers through Christ-centered teaching and
                worship.
              </p>
              <p>
                Join us for {activeEvent.name}
                {activeEvent.venue === 'Venue TBA' ? (
                  <> in {activeEvent.city} (venue to be announced)</>
                ) : (
                  <>
                    {' '}at {activeEvent.venue}
                    {activeEvent.address ? <>, {activeEvent.address}</> : null}
                    {activeEvent.cityState ? <>, {activeEvent.cityState}</> : null}
                  </>
                )}
                , on{' '}
                {activeEvent.date}.
                {activeEvent.kids ? (
                  <> Bring the whole family: Power + Love Kids runs alongside the main event for ages 0–12.</>
                ) : null}
              </p>
              <p>
                Come ready to be refreshed, challenged, and called higher in
                your walk with Jesus.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="details"
        className="mx-auto max-w-7xl px-6 pb-6 sm:px-8 lg:px-12 lg:pb-10"
      >
        <div className="grid gap-5 md:grid-cols-3">
          {detailCards.map((card) => (
            <div
              key={card.title}
              className="rounded-[1.5rem] border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-7 backdrop-blur-sm"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-300/90">
                {card.title}
              </p>
              <p className="mt-4 text-base leading-7 text-white/72 sm:text-lg sm:leading-8">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-amber-300/90">
            Schedule
          </p>

          <h2 className="mt-5 text-5xl font-black uppercase leading-[0.9] tracking-tight sm:text-6xl lg:text-7xl">
            Event
            <br />
            Schedule
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-white/70 sm:text-lg sm:leading-8 lg:text-xl">
            A simple rhythm of worship, teaching, and response across two days
            in {activeEvent.city}.
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-white/55 sm:text-base">
            Doors reopen 15 minutes before each afternoon session and 30 minutes before each evening session. Schedule subject to change.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {activeEvent.schedule.map((group, groupIndex) => (
            <div
              key={group.day}
              className="rounded-[2rem] border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.02)] backdrop-blur-sm sm:p-7"
            >
              <div className="border-b border-white/10 pb-5 text-center sm:text-left">
                <p className="text-xs font-semibold uppercase tracking-[0.32em] text-amber-300/90">
                  {group.day}
                </p>
                <h3 className="mt-3 text-2xl font-black uppercase tracking-tight text-white sm:text-3xl">
                  {groupIndex === 0 ? 'Day One' : 'Day Two'}
                </h3>
              </div>

              <div className="mt-5 space-y-3">
                {group.items.map((item) => (
                  <div
                    key={`${group.day}-${item.time}-${item.title}`}
                    className="flex items-center justify-between gap-4 rounded-[1.25rem] border border-white/8 bg-black/30 px-4 py-4 sm:px-5"
                  >
                    <div className="min-w-0">
                      <p className="text-base font-semibold leading-tight text-white sm:text-lg">
                        {item.title}
                      </p>
                    </div>

                    <div className="shrink-0 rounded-full border border-amber-300/20 bg-amber-300/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.08em] text-amber-300 sm:text-sm">
                      {item.time}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </section>

      <section className="mx-auto max-w-7xl px-6 pb-8 sm:px-8 lg:px-12 lg:pb-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {galleryImages.map((image, index) => (
            <div
              key={`${image.src}-${index}`}
              className={`relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[0.03] ${
                index === 0 || index === 5 ? 'sm:col-span-2' : ''
              }`}
            >
              <div
                className={`relative w-full ${
                  index === 0 || index === 5
                    ? 'aspect-[16/10]'
                    : 'aspect-[4/5]'
                }`}
              >
                <Image
                  src={image}
                  alt={`Train with Dan gallery image ${index + 1}`}
                  fill
                  sizes={
                    index === 0 || index === 5
                      ? '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 50vw'
                      : '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw'
                  }
                  className="object-cover transition duration-500 hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section
        id="register"
        className="mx-auto max-w-5xl px-6 py-20 text-center sm:px-8 lg:px-12 lg:py-24"
      >
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-300/90">
          Reserve Your Seat
        </p>

        <h2 className="mt-5 text-4xl font-black uppercase leading-[0.95] tracking-tight sm:text-5xl lg:text-6xl">
          Join us in
          <br />
          {activeEvent.city}
        </h2>

        <p className="mx-auto mt-6 max-w-3xl text-base leading-7 text-white/72 sm:text-lg sm:leading-8">
          Make plans to be in the room
          {activeEvent.venue === 'Venue TBA' ? <> in {activeEvent.city}</> : <> at {activeEvent.venue}</>} for{' '}
          {activeEvent.date}, centered on identity, freedom, worship, and
          practical equipping.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
          <a
            href={activeEvent.href}
            className="inline-flex min-w-[220px] items-center justify-center rounded-full bg-white px-7 py-3.5 text-sm font-bold uppercase tracking-[0.18em] text-black transition hover:bg-neutral-200"
          >
            Register Now
          </a>
          <a
            href="#event-info"
            className="inline-flex min-w-[220px] items-center justify-center rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-bold uppercase tracking-[0.18em] text-white transition hover:bg-white/10"
          >
            Learn More
          </a>
        </div>
      </section>
    </main>
  )
}
