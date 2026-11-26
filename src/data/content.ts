import type { Locale } from '../i18n/translations';

export type EventStatus = 'on_sale' | 'sold_out' | 'free' | 'soon' | 'cancelled' | 'postponed';
export type SetType = 'solo' | 'b2b' | 'live';

export interface EventItem {
  id: string;
  date: string; // YYYY-MM-DD
  setTime?: string;
  timezone?: string;
  city: string;
  country: string;
  club: string;
  clubUrl?: string;
  eventName?: string;
  lineup: string[];
  setType: SetType;
  ticketsUrl?: string;
  status: EventStatus;
  featured?: boolean;
}

export interface MixItem {
  number: string;
  title: string;
  context: Record<Locale, string>;
  duration: string;
  platform: 'SoundCloud' | 'Mixcloud';
  url: string;
  embedUrl: string;
  waveformSeed: number;
}

export interface ReleaseItem {
  id: string;
  title: string;
  label: string;
  catalogNumber: string;
  year: number;
  accentTone: string;
  bandcampUrl?: string;
  beatportUrl?: string;
}

export interface VideoItem {
  id: string;
  title: string;
  venue: string;
  year: number;
  duration: string;
  youtubeId: string;
  featured?: boolean;
}

export interface PressQuoteItem {
  quote: Record<Locale, string>;
  outlet: string;
  year: number;
}

export interface ClubItem {
  name: string;
  city: string;
  year: string;
}

export interface PressKitFile {
  id: string;
  label: Record<Locale, string>;
  format: string;
  size: string;
  href: string;
}

export const siteData = {
  artistName: 'Hotape',
  bookingEmail: 'booking@hotape.com',
  archiveBaseCount: 140,
  bio: {
    en: 'Hotape is a DJ based in Terrassa and active in Barcelona’s underground techno circuit since 2021. His connection to the booth dates back to 1998, forging his sonic identity across a golden decade (1998–2008) shaped by the rhythmic punch, technical precision and raw energy of analogue techno.\n\nHis sound is built on tension, dynamism and mental depth: a fluid fusion of hypnotic techno, raw textures and driving propulsion. Influenced by faster, percussive contemporary techno, his sets stand out for rolling basslines, relentless rhythmic layers and millimetric progression designed to lock in the mind and keep the floor in constant physical motion.\n\nExpect a sonic journey where relentless percussion pulls you into the dark of the room, moving between deep hypnosis and pure physical release.',
    es: 'Hotape es un DJ afincado en Terrassa y activo en el circuito techno underground de Barcelona desde 2021. Su vínculo con las cabinas se remonta a 1998, forjando su identidad sonora durante una década dorada (1998–2008) impregnada por la contundencia rítmica, la precisión técnica y la energía cruda que definieron la era dorada del techno analógico.\n\nSu sonido se construye sobre la tensión, el dinamismo y la profundidad mental: una fusión fluida entre hypnotic techno, texturas raw y una marcada propulsión driving. Con una cuidada influencia del techno contemporáneo más rápido, percusivo y envolvente, sus sesiones destacan por líneas de bajo rodantes, capas rítmicas incesantes y una progresión milimétrica diseñada para atrapar la mente y mantener la pista en un estado constante de movimiento físico.\n\nPrepárate para un viaje sonoro donde la percusión implacable te sumergirá en la oscuridad de la pista, transitando entre la hipnosis más profunda y la descarga física absoluta.',
  },
  mixes: [
    {
      number: '01',
      title: 'PODCAST333 · 03.07.2025',
      context: { en: 'Podcast · 03.07.2025', es: 'Podcast · 03.07.2025' },
      duration: 'SET 01',
      platform: 'SoundCloud',
      url: 'https://soundcloud.com/hotape_music/01-rec-2025-07-03',
      embedUrl:
        'https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/soundcloud%253Atracks%253A2124239595&auto_play=true&hide_related=true&show_comments=false&show_user=false&show_reposts=false&show_teaser=false',
      waveformSeed: 14,
    },
    {
      number: '02',
      title: 'LIVE AT COS57 · 09.05.2025',
      context: { en: 'Club recording · COS57', es: 'Grabación en club · COS57' },
      duration: 'SET 02',
      platform: 'SoundCloud',
      url: 'https://soundcloud.com/hotape_music/hot-tape-9-5-25-mp3',
      embedUrl:
        'https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/soundcloud%253Atracks%253A2094931311&auto_play=true&hide_related=true&show_comments=false&show_user=false&show_reposts=false&show_teaser=false',
      waveformSeed: 29,
    },
    {
      number: '03',
      title: 'HOTAPE B2B DORA JEEN — XTRA RADI X GALÁCTICA',
      context: { en: 'Radio / B2B · 19.07', es: 'Radio / B2B · 19.07' },
      duration: 'SET 03',
      platform: 'SoundCloud',
      url: 'https://soundcloud.com/dblokk-music/hotape-b2b-dora-jeen-xtra-radi',
      embedUrl:
        'https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/soundcloud%253Atracks%253A2378406446&auto_play=true&hide_related=true&show_comments=false&show_user=false&show_reposts=false&show_teaser=false',
      waveformSeed: 47,
    },
  ] satisfies MixItem[],
  events: [
    {
      id: 'ev-2026-12-14',
      date: '2026-12-14',
      setTime: '02:30',
      timezone: 'Europe/Madrid',
      city: 'Barcelona',
      country: 'ES',
      club: 'Input Dance Club',
      clubUrl: 'https://inputbcn.com',
      eventName: 'Nacht / Tape Session',
      lineup: ['Hotape', 'Dasha Rush', 'Hitch'],
      setType: 'solo',
      ticketsUrl: 'https://ra.co',
      status: 'on_sale',
      featured: true,
    },
    {
      id: 'ev-2026-12-28',
      date: '2026-12-28',
      setTime: '03:00',
      timezone: 'Europe/Berlin',
      city: 'Berlin',
      country: 'DE',
      club: 'Tresor',
      eventName: 'Tresor Klubnacht',
      lineup: ['Hotape', 'Rene Wise', 'Matrixxman'],
      setType: 'solo',
      ticketsUrl: 'https://ra.co',
      status: 'on_sale',
    },
    {
      id: 'ev-2027-01-16',
      date: '2027-01-16',
      setTime: '01:30',
      timezone: 'Europe/Madrid',
      city: 'Madrid',
      country: 'ES',
      club: 'Laster Club',
      eventName: 'Laster Showcase',
      lineup: ['Hotape', 'Roll Dann'],
      setType: 'b2b',
      ticketsUrl: 'https://ra.co',
      status: 'sold_out',
    },
    {
      id: 'ev-2027-02-06',
      date: '2027-02-06',
      setTime: '00:00',
      timezone: 'Europe/Amsterdam',
      city: 'Rotterdam',
      country: 'NL',
      club: 'Perron',
      eventName: 'Raw Signal',
      lineup: ['Hotape', 'Tasha'],
      setType: 'solo',
      status: 'soon',
    },
    // Past archive samples (automatically moved after 08:00 next day)
    {
      id: 'ev-2025-11-08',
      date: '2025-11-08',
      city: 'Barcelona',
      country: 'ES',
      club: 'Moog',
      eventName: 'Moog Friday',
      lineup: ['Hotape', 'Uroz'],
      setType: 'solo',
      status: 'sold_out',
    },
    {
      id: 'ev-2025-07-19',
      date: '2025-07-19',
      city: 'Lisbon',
      country: 'PT',
      club: 'Lux Frágil',
      eventName: 'Subterranean',
      lineup: ['Hotape', 'Vil'],
      setType: 'solo',
      status: 'on_sale',
    },
    {
      id: 'ev-2024-10-12',
      date: '2024-10-12',
      city: 'Paris',
      country: 'FR',
      club: 'Rex Club',
      eventName: 'Concrete Tape',
      lineup: ['Hotape', 'Fadi Mohem'],
      setType: 'solo',
      status: 'sold_out',
    },
  ] satisfies EventItem[],
  clubs: [
    { name: 'Input Dance Club', city: 'Barcelona', year: '2022–26' },
    { name: 'Moog', city: 'Barcelona', year: '2019–25' },
    { name: 'Tresor', city: 'Berlin', year: '2024–26' },
    { name: 'Laster Club', city: 'Madrid', year: '2023–26' },
    { name: 'Lux Frágil', city: 'Lisbon', year: '2024–25' },
    { name: 'Rex Club', city: 'Paris', year: '2024' },
    { name: 'Razzmatazz', city: 'Barcelona', year: '2021–24' },
    { name: 'Radion', city: 'Amsterdam', year: '2023' },
    { name: 'Fold', city: 'London', year: '2024' },
    { name: 'Nitsa Club', city: 'Barcelona', year: '2020–25' },
    { name: 'Fuse', city: 'Brussels', year: '2023' },
    { name: 'Gare Porto', city: 'Porto', year: '2022–24' },
  ] satisfies ClubItem[],
  labels: ['PoleGroup (VA)', 'SK_eleven', 'Hayes', 'Mord (VA)', 'Warm Up', 'Hotape Editions'],
  releases: [
    {
      id: 'rel-01',
      title: 'Magnetic Drift EP',
      label: 'Hotape Editions',
      catalogNumber: 'HTP-004',
      year: 2026,
      accentTone: '#8A2B24',
      bandcampUrl: 'https://bandcamp.com',
      beatportUrl: 'https://beatport.com',
    },
    {
      id: 'rel-02',
      title: 'Concrete Loop 132',
      label: 'SK_eleven',
      catalogNumber: 'SK11-029',
      year: 2025,
      accentTone: '#2E4347',
      bandcampUrl: 'https://bandcamp.com',
      beatportUrl: 'https://beatport.com',
    },
    {
      id: 'rel-03',
      title: '05:00 Sector',
      label: 'Hayes',
      catalogNumber: 'HYS-018',
      year: 2024,
      accentTone: '#4A3C2C',
      bandcampUrl: 'https://bandcamp.com',
      beatportUrl: 'https://beatport.com',
    },
    {
      id: 'rel-04',
      title: 'Sub-Zero Signal',
      label: 'Warm Up',
      catalogNumber: 'WU-071',
      year: 2023,
      accentTone: '#323846',
      bandcampUrl: 'https://bandcamp.com',
      beatportUrl: 'https://beatport.com',
    },
  ] satisfies ReleaseItem[],
  videos: [
    {
      id: 'vid-01',
      title: 'HOTAPE — BOILER / WAREHOUSE SESSION BCN',
      venue: 'Barcelona',
      year: 2026,
      duration: '58:12',
      youtubeId: 'dQw4w9WgXcQ',
      featured: true,
    },
    {
      id: 'vid-02',
      title: 'CLOSING HOUR AT INPUT',
      venue: 'Input, Barcelona',
      year: 2025,
      duration: '14:30',
      youtubeId: 'dQw4w9WgXcQ',
    },
    {
      id: 'vid-03',
      title: 'ANALOGUE HYBRID LIVE EXCERPT',
      venue: 'Tresor, Berlin',
      year: 2025,
      duration: '09:45',
      youtubeId: 'dQw4w9WgXcQ',
    },
  ] satisfies VideoItem[],
  pressQuotes: [
    {
      quote: {
        en: 'Relentless, stripped-back tension that turns a concrete room into a single resonant body.',
        es: 'Una tensión implacable y desnuda que convierte cualquier sala de hormigón en un solo cuerpo resonante.',
      },
      outlet: 'Resident Advisor',
      year: 2025,
    },
    {
      quote: {
        en: 'Hotape treats 132 BPM not as speed, but as architectural weight.',
        es: 'Hotape entiende los 132 BPM no como velocidad, sino como peso arquitectónico.',
      },
      outlet: 'DJ Mag ES',
      year: 2025,
    },
    {
      quote: {
        en: 'Pure Barcelona underground discipline — zero filler, pure magnetic pressure.',
        es: 'Pura disciplina underground de Barcelona: cero relleno, pura presión magnética.',
      },
      outlet: 'XLR8R',
      year: 2024,
    },
  ] satisfies PressQuoteItem[],
  pressOutlets: ['Resident Advisor', 'DJ Mag ES', 'XLR8R', 'Groove', 'Clubbingspain'],
  pressKitFiles: [
    {
      id: 'epk',
      label: { en: 'EPK (Electronic Press Kit)', es: 'EPK (Press Kit)' },
      format: 'PDF',
      size: '3.2 MB',
      href: '#booking',
    },
    {
      id: 'photos',
      label: { en: 'HQ Press Photos + Credits', es: 'Fotos HQ + Créditos' },
      format: 'ZIP',
      size: '42 MB',
      href: '#booking',
    },
    {
      id: 'rider',
      label: { en: 'Technical Rider & Stage Plot', es: 'Rider Técnico' },
      format: 'PDF',
      size: '1.1 MB',
      href: '#booking',
    },
  ] satisfies PressKitFile[],
  socials: [
    { name: 'Instagram', url: 'https://instagram.com' },
    { name: 'SoundCloud', url: 'https://soundcloud.com/hotape_music' },
    { name: 'Resident Advisor', url: 'https://ra.co' },
    { name: 'Bandcamp', url: 'https://bandcamp.com' },
    { name: 'Spotify', url: 'https://open.spotify.com' },
    { name: 'Beatport', url: 'https://beatport.com' },
  ],
};

/**
 * Splits events into upcoming and archived by year.
 * Rule (06. Módulo de agenda): an event moves to the archive at 08:00 the day after its date.
 */
export function splitEventsByDate(events: EventItem[], now: Date = new Date()) {
  const upcoming: EventItem[] = [];
  const past: EventItem[] = [];

  for (const ev of events) {
    const [y, m, d] = ev.date.split('-').map(Number);
    // Cutoff: 08:00 local time on the day after the event date
    const cutoff = new Date(y, (m || 1) - 1, (d || 1) + 1, 8, 0, 0, 0);
    if (now >= cutoff) {
      past.push(ev);
    } else {
      upcoming.push(ev);
    }
  }

  upcoming.sort((a, b) => a.date.localeCompare(b.date));
  past.sort((a, b) => b.date.localeCompare(a.date));

  const archiveByYear = new Map<string, EventItem[]>();
  for (const ev of past) {
    const year = ev.date.slice(0, 4);
    const list = archiveByYear.get(year) ?? [];
    list.push(ev);
    archiveByYear.set(year, list);
  }

  const heroNextDate = upcoming.find((e) => e.featured) ?? upcoming[0] ?? null;

  return { upcoming, archiveByYear, heroNextDate };
}

export function formatShortDate(isoDate: string): string {
  const [, m, d] = isoDate.split('-');
  return `${d}.${m}`;
}
