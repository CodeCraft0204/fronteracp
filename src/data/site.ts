import investmentManagement from '../assets/services/investment-management.jpg';
import privateInvestment from '../assets/services/private-investment-placement.jpg';
import brokerageLeasing from '../assets/services/brokerage-and-leasing.jpg';
import assetManagement from '../assets/services/asset-management.jpg';
import propertyManagement from '../assets/services/property-management.jpg';
import landDevelopment from '../assets/services/land-development.jpg';
import constructionPM from '../assets/services/construction-project-management.jpg';

import stoneGroup from '../assets/partners/the-stone-group.png';
import kontane from '../assets/partners/kontane.png';
import indigoGrow from '../assets/partners/indigo-grow.png';
import agama from '../assets/partners/agama-partners.png';
import rockABaby from '../assets/partners/rock-a-baby.png';
import roundMountain from '../assets/partners/round-mountain.png';
import spartan from '../assets/partners/spartan.png';
import zTejas from '../assets/partners/z-tejas.png';
import tacoGuild from '../assets/partners/taco-guild.png';
import ofrenda from '../assets/partners/ofrenda.png';

export const site = {
  name: 'Frontera Capital Partners',
  shortName: 'Frontera',
  tagline: 'Real Estate Investment, Development & Asset Management',
  description:
    'Frontera Capital Partners creates commercial real estate investment opportunities — acquiring, building and managing industrial, residential and commercial properties along the I-10 and I-35 corridors.',
  url: 'https://www.fronteracp.com',
  phone: '(512) 887-1357',
  phoneHref: 'tel:+15128871357',
  email: 'info@fronteracp.com',
  address: {
    line1: '5401 S FM 1626, Suite 170-422',
    city: 'Kyle',
    state: 'TX',
    zip: '78640',
  },
  hq: 'Austin, Texas',
  region: 'Southwestern USA',
  linkedin: 'https://www.linkedin.com/company/fronteraventures/',
  partner: { name: 'The Stone Group', url: 'https://www.thestonegroupcre.com/' },
};

export const nav = [
  { label: 'About', href: '/about' },
  { label: 'Leadership', href: '/leadership' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Services', href: '/services' },
];

export type Stat = {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  label: string;
  detail: string;
};

export const stats: Stat[] = [
  { value: 1900, suffix: '+', label: 'Leases transacted', detail: 'Across every major and secondary city nationwide' },
  { value: 1.3, prefix: '$', suffix: 'B', decimals: 1, label: 'Site acquisition', detail: 'Industrial, multifamily, retail, office & mixed-use projects' },
  { value: 775, suffix: 'K', label: 'Square feet developed', detail: '500K SF Class A & B industrial and 275K SF Class B office' },
  { value: 150, prefix: '$', suffix: 'M+', label: 'Joint-venture equity', detail: 'Invested alongside our partners' },
];

export const values = [
  {
    title: 'Stewardship',
    body: 'We treat our partners with the utmost respect and manage investor capital as if it’s our own — to maximize long-term value and to maintain relationships with integrity.',
  },
  {
    title: 'Transparency',
    body: 'We believe in being open and transparent with every decision we make, in order to build trust with our partners and clients.',
  },
  {
    title: 'Accountability',
    body: 'We hold each other accountable through efficient communication and analysis — sharing our investment principles and ensuring we meet reporting standards.',
  },
];

export const pillars = [
  {
    title: 'Acquire',
    body: 'We identify high-potential industrial, residential and commercial assets in fast-growing markets along the I-10 and I-35 corridors.',
  },
  {
    title: 'Build',
    body: 'From land development to build-to-suit facilities, we create purpose-built real estate for the tenants driving regional commerce and trade.',
  },
  {
    title: 'Manage',
    body: 'Hands-on asset and property management keeps every investment performing — and every partner informed — for the full life of the hold.',
  },
];

export const services = [
  {
    slug: 'investment-management',
    title: 'Investment Management',
    image: investmentManagement,
    body: 'Disciplined underwriting, portfolio strategy and capital allocation designed to deliver above-average, risk-mitigated returns for our investors.',
  },
  {
    slug: 'private-investment',
    title: 'Private Investment',
    image: privateInvestment,
    body: 'Private placement opportunities for partners who want to invest alongside principals that personally commit capital to every deal we pursue.',
  },
  {
    slug: 'brokerage-leasing',
    title: 'Brokerage & Leasing',
    image: brokerageLeasing,
    body: 'Tenant representation, lease negotiation and transaction management — backed by more than 1,900 leases transacted nationwide.',
  },
  {
    slug: 'asset-management',
    title: 'Asset Management',
    image: assetManagement,
    body: 'Active business planning, capital improvements and transparent performance reporting that protect and grow long-term asset value.',
  },
  {
    slug: 'property-management',
    title: 'Property Management',
    image: propertyManagement,
    body: 'Responsive day-to-day operations, tenant relations and maintenance oversight that keep every property performing at its best.',
  },
  {
    slug: 'land-development',
    title: 'Land Development',
    image: landDevelopment,
    body: 'Site selection, entitlement, planning and horizontal development that turn raw land into investable, build-ready opportunities.',
  },
  {
    slug: 'construction-project-management',
    title: 'Construction Project Management',
    image: constructionPM,
    body: 'Owner’s representation from design through delivery — managing budgets, schedules and contractors so every build lands on plan.',
  },
];

export const platform = [
  {
    title: 'Acquisition & Development',
    body: 'Sourcing, underwriting and executing on acquisitions and ground-up developments, from land and entitlements through construction and delivery.',
  },
  {
    title: 'Tenant Representation',
    body: 'Through our partner The Stone Group, a corporate real estate services firm, we bring deep tenant insight to every lease, site search and negotiation.',
  },
  {
    title: 'Property & Asset Management',
    body: 'An owner’s mindset after closing — operating, maintaining and reporting on each asset with the same rigor we apply to the acquisition.',
  },
];

export const partners = [
  { name: 'The Stone Group', logo: stoneGroup },
  { name: 'Kontane Integration', logo: kontane },
  { name: 'Indigo Crow', logo: indigoGrow },
  { name: 'Agama Partners', logo: agama },
  { name: 'Rock-A-Baby', logo: rockABaby },
  { name: 'Round Mountain Ranch', logo: roundMountain },
  { name: 'Spartan Containers', logo: spartan },
  { name: 'Z Tejas', logo: zTejas },
  { name: 'Taco Guild', logo: tacoGuild },
  { name: 'Ofrenda', logo: ofrenda },
];

export const markets = [
  'Austin',
  'Houston',
  'San Antonio',
  'Rio Grande Valley',
  'Texas Hill Country',
  'Phoenix Metro',
  'Saltillo',
  'I-10 Corridor',
  'I-35 Corridor',
];
