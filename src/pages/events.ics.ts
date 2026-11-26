import type { APIRoute } from 'astro';
import { siteData, splitEventsByDate } from '../data/content';

export const prerender = true;

function toIcsDate(isoDate: string, setTime = '23:59'): string {
  const cleanDate = isoDate.replace(/-/g, '');
  const cleanTime = setTime.replace(':', '') + '00';
  return `${cleanDate}T${cleanTime}`;
}

export const GET: APIRoute = () => {
  const { upcoming } = splitEventsByDate(siteData.events);

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Hotape//Tour Dates//EN',
    'CALSCALE:GREGORIAN',
    'X-WR-CALNAME:HOTAPE — Upcoming Dates',
  ];

  for (const ev of upcoming) {
    const start = toIcsDate(ev.date, ev.setTime || '23:59');
    lines.push(
      'BEGIN:VEVENT',
      `UID:${ev.id}@hotape.com`,
      `DTSTART:${start}`,
      `SUMMARY:HOTAPE @ ${ev.club} (${ev.city})`,
      `LOCATION:${ev.club}, ${ev.city}, ${ev.country}`,
      `DESCRIPTION:${ev.eventName || 'Techno Set'}${ev.ticketsUrl ? ` — Tickets: ${ev.ticketsUrl}` : ''}`,
      'END:VEVENT',
    );
  }

  lines.push('END:VCALENDAR');

  return new Response(lines.join('\r\n'), {
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': 'inline; filename="hotape-dates.ics"',
    },
  });
};
