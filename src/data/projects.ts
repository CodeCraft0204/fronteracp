import type { ImageMetadata } from 'astro';

import wfEntrance from '../assets/projects/wayforest/entrance.jpg';
import wfAerial from '../assets/projects/wayforest/aerial-night.jpg';
import wfDocks from '../assets/projects/wayforest/loading-docks.jpg';
import wfMap from '../assets/projects/wayforest/location-map.jpg';

import rmCover from '../assets/projects/round-mountain/cover.jpg';
import rmMeadow from '../assets/projects/round-mountain/meadow.jpg';
import rmOak from '../assets/projects/round-mountain/oak.jpg';
import rmRainbow from '../assets/projects/round-mountain/rainbow.jpg';
import rmDusk from '../assets/projects/round-mountain/dusk.jpg';
import rmSunset from '../assets/projects/round-mountain/sunset.jpg';

import hoCover from '../assets/projects/hollister/cover.jpg';
import hoExterior from '../assets/projects/hollister/exterior.jpg';
import hoInterior1 from '../assets/projects/hollister/interior-1.jpg';
import hoInterior2 from '../assets/projects/hollister/interior-2.jpg';

import stCover from '../assets/projects/stagecoach/cover.jpg';
import anCover from '../assets/projects/anaya/cover.jpg';
import trCover from '../assets/projects/trinity/cover.jpg';
import meCover from '../assets/projects/medtron/cover.jpg';
import saCover from '../assets/projects/saltillo/cover.jpg';

export type Category = 'Industrial' | 'Residential' | 'Retail';

export type Project = {
  slug: string;
  name: string;
  /** Asset class / product line, e.g. "Industrial Class-B" */
  assetType: string;
  category: Category;
  /** Short status badge */
  status: string;
  city: string;
  state: string;
  address?: string;
  market: string;
  cover: ImageMetadata;
  coverAlt: string;
  gallery: { src: ImageMetadata; alt: string }[];
  summary: string;
  body?: string[];
  facts: { label: string; value: string }[];
  features?: string[];
  links?: { label: string; href: string }[];
  note?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: 'wayforest-industrial-park',
    name: 'Wayforest Industrial Park',
    assetType: 'Crane-Ready Industrial Park',
    category: 'Industrial',
    status: 'Delivering Q1 2027',
    city: 'Houston',
    state: 'TX',
    address: 'Harvest Time Lane',
    market: 'North Houston',
    cover: wfEntrance,
    coverAlt: 'Rendering of the Wayforest Park entrance monument with industrial buildings and trucks behind',
    gallery: [
      { src: wfEntrance, alt: 'Wayforest Park entrance and monument sign (rendering)' },
      { src: wfAerial, alt: 'Night aerial of the eight-building industrial park (rendering)' },
      { src: wfDocks, alt: 'Trucks and vans at the loading docks (rendering)' },
      { src: wfMap, alt: 'Aerial map of the strategic North Houston location' },
    ],
    summary:
      'A new eight-building industrial park in North Houston offering crane-ready, modern industrial space — available for sale or lease, with delivery scheduled for Q1 2027.',
    body: [
      'Wayforest Industrial Park brings eight new buildings, ranging from 13,125 to 27,715 square feet, to Harvest Time Lane in North Houston. Each is designed as crane-ready, modern industrial space, with manufacturing-ready loading docks for operators who need to make, move and store product efficiently.',
      'The park’s strategic North Houston location offers unparalleled highway access, putting tenants and owner-users minutes from the region’s major freight routes, distribution hubs and labor base.',
    ],
    facts: [
      { label: 'Buildings', value: '8' },
      { label: 'Building sizes', value: '13,125 – 27,715 SF' },
      { label: 'Availability', value: 'For sale or lease' },
      { label: 'Delivery', value: 'Q1 2027' },
      { label: 'Location', value: 'North Houston, TX 77060' },
    ],
    features: [
      'Crane-ready modern industrial space',
      'Manufacturing space with loading docks',
      'Unparalleled highway access',
      'Strategic North Houston location',
    ],
    links: [
      { label: 'Visit wayforestindustrial.com', href: 'https://wayforestindustrial.com' },
      { label: 'Leasing · 832.226.6726', href: 'tel:+18322266726' },
    ],
    note: 'Images are architectural renderings for illustrative purposes only.',
    featured: true,
  },
  {
    slug: 'round-mountain-reserve',
    name: 'Round Mountain Reserve',
    assetType: 'Luxury Residential Ranch Development',
    category: 'Residential',
    status: 'Five-Phase Development',
    city: 'Round Mountain',
    state: 'TX',
    market: 'Texas Hill Country',
    cover: rmCover,
    coverAlt: 'Limestone ranch home with a reflecting pool at Round Mountain Reserve',
    gallery: [
      { src: rmCover, alt: 'Ranch home and pool at golden hour' },
      { src: rmSunset, alt: 'Sunset over the Hill Country' },
      { src: rmMeadow, alt: 'Native grasses and wildflowers' },
      { src: rmOak, alt: 'Live oak on the property' },
      { src: rmRainbow, alt: 'Rainbow over open pasture' },
      { src: rmDusk, alt: 'Dusk view across the ranch' },
    ],
    summary:
      'A 2,000-acre luxury residential ranch development in the Texas Hill Country, planned as a conservation-based community delivered across five phases.',
    body: [
      'Round Mountain Reserve is a conservation-based luxury ranch community set across 2,000 acres of Texas Hill Country. Planned in five phases, the development pairs generous homesites with the preserved native landscape that defines the region — live oaks, open meadows and long views to the horizon.',
    ],
    facts: [
      { label: 'Land', value: '2,000 acres' },
      { label: 'Phasing', value: '5 phases' },
      { label: 'Concept', value: 'Conservation-based community' },
      { label: 'Est. value', value: '$140M' },
    ],
    links: [{ label: 'Visit roundmountainreserve.com', href: 'https://www.roundmountainreserve.com/' }],
  },
  {
    slug: 'hollister',
    name: 'Hollister',
    assetType: 'Industrial Class-B',
    category: 'Industrial',
    status: 'Acquired 2021',
    city: 'Houston',
    state: 'TX',
    address: '4414 Hollister Road',
    market: 'Houston',
    cover: hoCover,
    coverAlt: 'Hollister industrial building with dock-high loading',
    gallery: [
      { src: hoCover, alt: 'Dock-high loading along the building' },
      { src: hoExterior, alt: 'Office frontage at 4414 Hollister' },
      { src: hoInterior1, alt: 'Renovated office interior' },
      { src: hoInterior2, alt: 'Office interior with glass entry' },
    ],
    summary: 'A 234,215 SF Class-B industrial property in Houston, acquired in 2021.',
    facts: [
      { label: 'Size', value: '234,215 SF' },
      { label: 'Year built', value: '1987 / 1996' },
      { label: 'Year acquired', value: '2021' },
      { label: 'Est. value', value: '$28M' },
    ],
  },
  {
    slug: 'stagecoach-village',
    name: 'Stagecoach Village',
    assetType: 'Retail Class-B',
    category: 'Retail',
    status: 'Acquired 2020',
    city: 'Cave Creek',
    state: 'AZ',
    address: '7100 E. Cave Creek Rd.',
    market: 'Phoenix Metro',
    cover: stCover,
    coverAlt: 'Stagecoach Village courtyard with string lights at dusk',
    gallery: [{ src: stCover, alt: 'Stagecoach Village courtyard at dusk' }],
    summary: 'A 13,000 SF Class-B retail destination in Cave Creek, Arizona, in the Phoenix metro.',
    facts: [
      { label: 'Size', value: '13,000 SF' },
      { label: 'Site', value: '0.23 acres' },
      { label: 'Year built', value: '2008 / 2013' },
      { label: 'Year acquired', value: '2020' },
      { label: 'Est. value', value: '$10M' },
    ],
  },
  {
    slug: 'anaya',
    name: 'Anaya',
    assetType: 'Industrial Warehouse Class-B',
    category: 'Industrial',
    status: 'Acquired 2020',
    city: 'Pharr',
    state: 'TX',
    address: '201 W. Anaya Rd.',
    market: 'Rio Grande Valley',
    cover: anCover,
    coverAlt: 'Anaya industrial warehouse and office frontage',
    gallery: [{ src: anCover, alt: 'Anaya warehouse exterior' }],
    summary:
      'A 109,737 SF Class-B industrial warehouse on 7.78 acres in Pharr, Texas — positioned for cross-border logistics in the Rio Grande Valley.',
    facts: [
      { label: 'Size', value: '109,737 SF' },
      { label: 'Site', value: '7.78 acres' },
      { label: 'Year built', value: '1995' },
      { label: 'Year acquired', value: '2020' },
      { label: 'Est. value', value: '$7.7M' },
    ],
  },
  {
    slug: 'saltillo',
    name: 'Saltillo',
    assetType: 'Industrial Class-B · Build-to-Suit',
    category: 'Industrial',
    status: 'Build-to-Suit',
    city: 'Saltillo',
    state: 'Coahuila',
    market: 'Cross-Border Logistics',
    cover: saCover,
    coverAlt: 'Saltillo logistics and distribution facility',
    gallery: [{ src: saCover, alt: 'Saltillo facility exterior' }],
    summary:
      'A 100,000 SF build-to-suit logistics and distribution facility developed for Daimler Trucks North America.',
    facts: [
      { label: 'Size', value: '100,000 SF' },
      { label: 'Use', value: 'Logistics & distribution' },
      { label: 'Tenant', value: 'Daimler Trucks North America' },
      { label: 'Year built', value: '1996' },
    ],
  },
  {
    slug: 'trinity-mission',
    name: 'Trinity Mission',
    assetType: 'Industrial Warehouse Class-C',
    category: 'Industrial',
    status: 'Acquired 2009',
    city: 'Mission',
    state: 'TX',
    address: '810 Trinity St.',
    market: 'Rio Grande Valley',
    cover: trCover,
    coverAlt: 'Aerial view of the Trinity industrial warehouse',
    gallery: [{ src: trCover, alt: 'Aerial view of Trinity Mission' }],
    summary: 'A 102,629 SF Class-C industrial warehouse on 4.94 acres in Mission, Texas.',
    facts: [
      { label: 'Size', value: '102,629 SF' },
      { label: 'Site', value: '4.94 acres' },
      { label: 'Year built', value: '1996' },
      { label: 'Year acquired', value: '2009' },
      { label: 'Est. value', value: '$7.6M' },
    ],
  },
  {
    slug: 'medtron',
    name: 'Medtron',
    assetType: 'Industrial Warehouse Class-B',
    category: 'Industrial',
    status: 'Acquired 2007',
    city: 'McAllen',
    state: 'TX',
    address: '6001 S. 35th St.',
    market: 'Rio Grande Valley',
    cover: meCover,
    coverAlt: 'Medtron industrial warehouse corner with tall glazing',
    gallery: [{ src: meCover, alt: 'Medtron warehouse exterior' }],
    summary: 'A 123,445 SF Class-B industrial warehouse on 9.8 acres in McAllen, Texas.',
    facts: [
      { label: 'Size', value: '123,445 SF' },
      { label: 'Site', value: '9.8 acres' },
      { label: 'Year built', value: '1993' },
      { label: 'Year acquired', value: '2007' },
      { label: 'Est. value', value: '$6.8M' },
    ],
  },
];

export const featuredProject = projects.find((p) => p.featured)!;

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
