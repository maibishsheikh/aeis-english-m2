import { ArrowUpRight, Info, Mail } from 'lucide-react';
import Logo from '@/components/ui/Logo';
import { navLinks, siteConfig } from '@/config/site';
import { footerProgrammeLinks } from '@/data/programme';

const footerNav = [...navLinks, { label: 'FAQs', href: '#faqs' }];

export default function Footer() {
  return (
    <footer className="on-dark bg-[#0c0a2e] text-white/70">
      <div className="container-page pb-10 pt-16 sm:pt-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="sm:col-span-2 lg:col-span-5">
            <a href="#home" aria-label="Intellia360 – back to top" className="inline-block rounded-lg">
              <Logo />
            </a>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed">
              Empowering students through concept-based learning, academic preparation and technology-enabled
              education.
            </p>
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-lavender"
            >
              <Mail aria-hidden size={16} /> {siteConfig.contactEmail}
            </a>
            {siteConfig.social.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Social media">
                {siteConfig.social.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex rounded-full border border-white/15 px-4 py-2 text-sm hover:border-white/40 hover:text-white"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <nav aria-label="Footer navigation" className="lg:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-white">Navigation</h2>
            <ul className="mt-5 space-y-3 text-[15px]">
              {footerNav.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="transition-colors hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Programme" className="lg:col-span-4">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-white">Programme</h2>
            <ul className="mt-5 space-y-3 text-[15px]">
              {footerProgrammeLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="transition-colors hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-14 rounded-3xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">
          <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.16em] text-white">
            <Info aria-hidden size={16} className="text-lavender" /> Important information
          </h2>
          <p className="mt-4 text-sm leading-relaxed">
            AEIS is an admissions exercise conducted by Singapore&apos;s Ministry of Education. Intellia360 is an
            independent educational preparation provider and is not affiliated with or endorsed by the Ministry of
            Education or the Singapore Examinations and Assessment Board.
          </p>
          <p className="mt-3 text-sm leading-relaxed">
            Participation in an AEIS preparation programme does not guarantee examination success, school admission or
            school placement. Parents should refer to official Singapore MOE and SEAB websites for the latest
            eligibility criteria, examination requirements and application procedures.
          </p>
          <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {siteConfig.officialLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-lavender hover:text-white"
                >
                  {link.label} <ArrowUpRight aria-hidden size={14} />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-8 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Intellia360. All rights reserved.</p>
          <p>AEIS Exam Preparation Programme</p>
        </div>
      </div>
    </footer>
  );
}
