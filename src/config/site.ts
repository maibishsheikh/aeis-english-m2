/**
 * Site-wide configuration.
 *
 * Values that differ per environment are read from public env vars so the
 * site can be wired to real services without code changes:
 *
 *   NEXT_PUBLIC_SITE_URL           Canonical URL used for metadata (e.g. https://aeis.intellia360.com)
 *   NEXT_PUBLIC_CONTACT_EMAIL      Verified admissions email address
 *   NEXT_PUBLIC_ENQUIRY_ENDPOINT   URL that accepts a JSON POST of the enquiry form
 *   NEXT_PUBLIC_SOCIAL_*           Social profile URLs (a link is only shown when set)
 */

export const siteConfig = {
  name: 'Intellia360',
  programme: 'AEIS Exam Preparation Programme',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  title: 'AEIS Exam Preparation Programme | Intellia360',
  description:
    "Prepare for Singapore's AEIS admissions exercise with structured English and Mathematics preparation, concept-based learning and personalised academic support from Intellia360.",
  /** Placeholder carried over from the original project – replace with the verified address before launch. */
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'admissions@intellia360.com',
  enquiryEndpoint: process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT || '',
  social: [
    { label: 'Facebook', href: process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK || '' },
    { label: 'Instagram', href: process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM || '' },
    { label: 'LinkedIn', href: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN || '' },
    { label: 'YouTube', href: process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE || '' },
  ].filter((item) => item.href),
  officialLinks: [
    { label: 'Ministry of Education (MOE)', href: 'https://www.moe.gov.sg' },
    { label: 'SEAB', href: 'https://www.seab.gov.sg' },
  ],
} as const;

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Programme', href: '#programme' },
  { label: 'Curriculum', href: '#curriculum' },
  { label: 'Practice', href: '/learn' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' },
] as const;
