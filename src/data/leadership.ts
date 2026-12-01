import type { ImageMetadata } from 'astro';
import michaelStone from '../assets/leadership/michael-stone.jpg';

export type Leader = {
  slug: string;
  name: string;
  /** Short title shown as the badge */
  role: string;
  /** Long-form title */
  title: string;
  /** Headshot. Leave undefined to render the monogram placeholder until a photo is supplied. */
  photo?: ImageMetadata;
  bio: string[];
};

/*
 * ⚠️  CLIENT CONTENT NEEDED
 * Bios below are DRAFT placeholders written from what is publicly known about the firm.
 * They make no claims about individual credentials. Replace with client-approved bios,
 * and add headshots for Greg Bland and Brandon Hatmaker (drop the files into
 * src/assets/leadership/ and import them here). Also confirm the long form of "CMCO".
 */
export const leaders: Leader[] = [
  {
    slug: 'michael-stone',
    name: 'Michael Stone',
    role: 'CEO',
    title: 'Chief Executive Officer',
    photo: michaelStone,
    bio: [
      'Michael Stone leads Frontera Capital Partners as Chief Executive Officer, setting the firm’s investment strategy and guiding every acquisition and development it pursues.',
      'He is also President and CEO of The Stone Group, the corporate real estate services firm that has partnered with Frontera since 2019. Together the two firms take a boots-on-the-ground approach — personally investing in every deal — with a focus on industrial, residential and commercial opportunities along the I-10 and I-35 corridors.',
    ],
  },
  {
    slug: 'greg-bland',
    name: 'Greg Bland',
    role: 'COO',
    title: 'Chief Operating Officer',
    bio: [
      'As Chief Operating Officer, Greg Bland oversees the operating platform behind Frontera’s portfolio — from underwriting discipline and project execution to asset performance and investor reporting.',
      'He works to ensure every property is managed with the same rigor, accountability and transparency that Frontera promises its partners from the first conversation to the final distribution.',
    ],
  },
  {
    slug: 'brandon-hatmaker',
    name: 'Brandon Hatmaker',
    role: 'CMCO',
    title: 'CMCO',
    bio: [
      'Brandon Hatmaker leads how Frontera tells its story — shaping the firm’s brand, marketing and partner communications across every project and market.',
      'He connects investors, tenants and communities with the opportunities behind each development, and keeps partners informed with the clarity that defines the Frontera approach.',
    ],
  },
];

export const initials = (name: string) =>
  name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2);
