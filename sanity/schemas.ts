/**
 * Sanity CMS Schema Definitions — Hotape
 * Matches section 06 & 02 of PLAN.md.
 * Ready to import into Sanity Studio without adding extra runtime packages.
 */

export const eventSchema = {
  name: 'event',
  title: 'Events / Fechas',
  type: 'document',
  fields: [
    { name: 'date', title: 'Date (YYYY-MM-DD)', type: 'date', validation: (Rule: any) => Rule.required() },
    { name: 'setTime', title: 'Set Time (e.g. 02:30)', type: 'string' },
    { name: 'timezone', title: 'Timezone (IANA, e.g. Europe/Madrid)', type: 'string', initialValue: 'Europe/Madrid' },
    { name: 'city', title: 'City', type: 'string', validation: (Rule: any) => Rule.required() },
    { name: 'country', title: 'Country (ISO 2, e.g. ES)', type: 'string', validation: (Rule: any) => Rule.required() },
    { name: 'club', title: 'Club / Festival', type: 'string', validation: (Rule: any) => Rule.required() },
    { name: 'clubUrl', title: 'Club URL', type: 'url' },
    { name: 'eventName', title: 'Event Name', type: 'string' },
    { name: 'lineup', title: 'Line-up', type: 'array', of: [{ type: 'string' }] },
    {
      name: 'setType',
      title: 'Set Type',
      type: 'string',
      options: { list: ['solo', 'b2b', 'live'], layout: 'radio' },
      initialValue: 'solo',
    },
    { name: 'ticketsUrl', title: 'Tickets URL', type: 'url' },
    {
      name: 'status',
      title: 'Status',
      type: 'string',
      options: {
        list: [
          { title: 'On Sale', value: 'on_sale' },
          { title: 'Sold Out', value: 'sold_out' },
          { title: 'Free', value: 'free' },
          { title: 'Soon', value: 'soon' },
          { title: 'Cancelled', value: 'cancelled' },
          { title: 'Postponed', value: 'postponed' },
        ],
      },
      initialValue: 'on_sale',
    },
    { name: 'featured', title: 'Featured in Hero (Next Date)', type: 'boolean', initialValue: false },
    { name: 'flyer', title: 'Flyer (optional)', type: 'image' },
  ],
};

export const mixSchema = {
  name: 'mix',
  title: 'Mixes',
  type: 'document',
  fields: [
    { name: 'order', title: 'Track Number (01, 02, 03)', type: 'number' },
    { name: 'title', title: 'Title', type: 'string' },
    { name: 'contextEn', title: 'Context (EN)', type: 'string' },
    { name: 'contextEs', title: 'Context (ES)', type: 'string' },
    { name: 'duration', title: 'Duration (MM:SS)', type: 'string' },
    { name: 'platform', title: 'Platform (SoundCloud / Mixcloud)', type: 'string' },
    { name: 'url', title: 'External URL', type: 'url' },
  ],
};

export const releaseSchema = {
  name: 'release',
  title: 'Releases',
  type: 'document',
  fields: [
    { name: 'title', title: 'Release Title', type: 'string' },
    { name: 'label', title: 'Label', type: 'string' },
    { name: 'catalogNumber', title: 'Catalog Number', type: 'string' },
    { name: 'year', title: 'Year', type: 'number' },
    { name: 'cover', title: 'Cover Art', type: 'image' },
    { name: 'bandcampUrl', title: 'Bandcamp URL', type: 'url' },
    { name: 'beatportUrl', title: 'Beatport URL', type: 'url' },
  ],
};

export const pressQuoteSchema = {
  name: 'pressQuote',
  title: 'Press Quotes',
  type: 'document',
  fields: [
    { name: 'quoteEn', title: 'Quote (EN)', type: 'text' },
    { name: 'quoteEs', title: 'Quote (ES)', type: 'text' },
    { name: 'outlet', title: 'Media Outlet', type: 'string' },
    { name: 'year', title: 'Year', type: 'number' },
  ],
};

export const profileSchema = {
  name: 'profile',
  title: 'Artist Profile',
  type: 'document',
  fields: [
    { name: 'bioEn', title: 'Bio (EN, ~50 words)', type: 'text' },
    { name: 'bioEs', title: 'Bio (ES, ~50 words)', type: 'text' },
    { name: 'portrait', title: 'Portrait Photo', type: 'image' },
    { name: 'bookingEmail', title: 'Booking Email', type: 'string' },
    { name: 'archiveBaseCount', title: 'Historical Dates Base Count (since 2019)', type: 'number' },
    {
      name: 'clubs',
      title: 'Played At (Clubs & Festivals)',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'name', type: 'string' },
            { name: 'city', type: 'string' },
            { name: 'year', type: 'string' },
          ],
        },
      ],
    },
    { name: 'labels', title: 'Labels', type: 'array', of: [{ type: 'string' }] },
  ],
};

export const sanitySchemas = [eventSchema, mixSchema, releaseSchema, pressQuoteSchema, profileSchema];
