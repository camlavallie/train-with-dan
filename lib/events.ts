// Single source of truth for Train with Dan / Power + Love events.
// The hero, the Upcoming Events cards and the map all read from this list.
// Past events drop off automatically once `endsAt` has passed.

export type ScheduleItem = { time: string; title: string }
export type ScheduleDay = { day: string; items: ScheduleItem[] }

export type DanEvent = {
  id: string
  name: string
  city: string // marketed city, e.g. "Fort Worth, TX"
  venue: string
  address?: string
  cityState?: string
  date: string
  time: string
  kids?: boolean // includes Power + Love Kids
  href: string
  status?: string
  startsAt: string
  endsAt: string
  coords: [longitude: number, latitude: number]
  schedule: ScheduleDay[]
}

const fridayItems: ScheduleItem[] = [
  { time: '8:00 AM', title: 'Doors Open' },
  { time: '9:00 AM', title: 'Morning Session' },
  { time: '11:30 AM', title: 'Outreach' },
  { time: '2:00 PM', title: 'Afternoon Session' },
  { time: '4:00 PM', title: 'Outreach' },
  { time: '7:00 PM', title: 'Evening Session' },
]

const saturdayItems: ScheduleItem[] = [
  { time: '7:00 AM', title: 'Vision Breakfast (separate ticket)' },
  { time: '9:30 AM', title: 'Morning Session' },
  { time: '11:30 AM', title: 'Outreach' },
  { time: '2:00 PM', title: 'Afternoon Session' },
  { time: '4:00 PM', title: 'Outreach' },
  { time: '7:00 PM', title: 'Evening Session' },
]

const schedule = (friday: string, saturday: string): ScheduleDay[] => [
  { day: friday, items: fridayItems },
  { day: saturday, items: saturdayItems },
]

const time = (tz: string) =>
  `Friday 8:00 AM doors • Final session Saturday 7:00 PM ${tz}`

const FORT_WORTH = {
  city: 'Fort Worth, TX',
  venue: 'Lifestyle Christianity Training Center',
  address: '7200 Denton Hwy',
  cityState: 'Watauga, TX 76148',
  coords: [-97.2547, 32.8579] as [number, number],
}

export const danEvents: DanEvent[] = [
  {
    id: 'fort-worth-mar-2027',
    name: 'Power + Love Fort Worth',
    ...FORT_WORTH,
    date: 'Mar 5–6, 2027',
    time: time('CST'),
    kids: true,
    href: 'https://lifestylechristianity.ticketspice.com/power-love-fort-worth-tx-mar-2027',
    status: 'Open Registration',
    startsAt: '2027-03-05T08:00:00-06:00',
    endsAt: '2027-03-06T23:00:00-06:00',
    schedule: schedule('Friday, Mar 5', 'Saturday, Mar 6'),
  },
  {
    id: 'atlanta-may-2027',
    name: 'Power + Love Atlanta',
    city: 'Atlanta, GA',
    venue: 'Lagoinha Atlanta Church',
    address: '2060 Lower Roswell Rd, Unit 300',
    cityState: 'Marietta, GA 30068',
    date: 'May 7–8, 2027',
    time: time('EDT'),
    href: 'https://lifestylechristianity.ticketspice.com/power-love-atlanta-ga-27',
    status: 'Open Registration',
    startsAt: '2027-05-07T08:00:00-04:00',
    endsAt: '2027-05-08T23:00:00-04:00',
    coords: [-84.45, 33.97],
    schedule: schedule('Friday, May 7', 'Saturday, May 8'),
  },
  {
    id: 'greensburg-jun-2027',
    name: 'Power + Love Greensburg',
    city: 'Greensburg, PA',
    venue: 'Word of Life Church',
    address: '4497 PA-136',
    cityState: 'Greensburg, PA 15601',
    date: 'Jun 25–26, 2027',
    time: time('EDT'),
    href: 'https://lifestylechristianity.ticketspice.com/power-love-greensburg-pa-27',
    status: 'Open Registration',
    startsAt: '2027-06-25T08:00:00-04:00',
    endsAt: '2027-06-26T23:00:00-04:00',
    coords: [-79.539, 40.301],
    schedule: schedule('Friday, Jun 25', 'Saturday, Jun 26'),
  },
  {
    id: 'missoula-aug-2027',
    name: 'Power + Love Missoula',
    city: 'Missoula, MT',
    venue: 'Venue TBA',
    cityState: 'Missoula, MT',
    date: 'Aug 13–14, 2027',
    time: time('MDT'),
    href: 'https://lifestylechristianity.ticketspice.com/power-love-missoula-mt-27',
    status: 'Open Registration',
    startsAt: '2027-08-13T08:00:00-06:00',
    endsAt: '2027-08-14T23:00:00-06:00',
    coords: [-113.994, 46.872],
    schedule: schedule('Friday, Aug 13', 'Saturday, Aug 14'),
  },
  {
    id: 'fort-worth-sep-2027',
    name: 'Power + Love Fort Worth',
    ...FORT_WORTH,
    date: 'Sep 10–11, 2027',
    time: time('CDT'),
    kids: true,
    href: 'https://lifestylechristianity.ticketspice.com/power-love-fort-worth-tx-sep-2027',
    status: 'Open Registration',
    startsAt: '2027-09-10T08:00:00-05:00',
    endsAt: '2027-09-11T23:00:00-05:00',
    schedule: schedule('Friday, Sep 10', 'Saturday, Sep 11'),
  },
  {
    id: 'adel-oct-2027',
    name: 'Power + Love Adel',
    city: 'Adel, GA',
    venue: 'Adel Church of God',
    address: '9208 Val Del Rd',
    cityState: 'Adel, GA 31620',
    date: 'Oct 22–23, 2027',
    time: time('EDT'),
    href: 'https://lifestylechristianity.ticketspice.com/power-love-adel-ga-27',
    status: 'Open Registration',
    startsAt: '2027-10-22T08:00:00-04:00',
    endsAt: '2027-10-23T23:00:00-04:00',
    coords: [-83.424, 31.137],
    schedule: schedule('Friday, Oct 22', 'Saturday, Oct 23'),
  },
]

export const getUpcomingEvents = (now = new Date()) =>
  danEvents
    .filter((event) => new Date(event.endsAt) >= now)
    .sort((a, b) => new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime())

// Next event, or the last one on the list once everything has passed.
export const getActiveEvent = (now = new Date()) =>
  getUpcomingEvents(now)[0] ?? danEvents[danEvents.length - 1]
