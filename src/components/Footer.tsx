import { Link } from 'react-router'
import { Linkedin, Twitter, Youtube, Instagram } from 'lucide-react'
import { useTranslation } from '../i18n/useTranslation'

export default function Footer() {
  const { t } = useTranslation()

  const footerColumns = [
    {
      title: t('footer.column.products') as string,
      links: [
        { label: t('footer.link.headlamp_series') as string, path: '/products' },
        { label: t('footer.link.flashlight_series') as string, path: '/products' },
        { label: t('footer.link.flood_area') as string, path: '/products' },
        { label: t('footer.link.accessories') as string, path: '/products' },
      ],
    },
    {
      title: t('footer.column.solutions') as string,
      links: [
        { label: t('footer.link.industrial') as string, path: '/solutions' },
        { label: t('footer.link.outdoor') as string, path: '/solutions' },
        { label: t('footer.link.tactical') as string, path: '/solutions' },
        { label: t('footer.link.residential') as string, path: '/solutions' },
      ],
    },
    {
      title: t('footer.column.company') as string,
      links: [
        { label: t('footer.link.about') as string, path: '/about' },
        { label: t('footer.link.rd') as string, path: '/about' },
        { label: t('footer.link.careers') as string, path: '/about' },
        { label: t('footer.link.news') as string, path: '/about' },
      ],
    },
    {
      title: t('footer.column.support') as string,
      links: [
        { label: t('footer.link.contact') as string, path: '/contact' },
        { label: t('footer.link.distributors') as string, path: '/channel' },
        { label: t('footer.link.channel_login') as string, path: '/channel' },
        { label: t('footer.link.inquiry') as string, path: '/inquiry' },
      ],
    },
  ]

  return (
    <footer className="bg-[#0A0A0B] border-t border-[#2A2A2D]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 xl:px-28 pt-16 pb-8">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link
              to="/"
              className="font-space font-bold text-[18px] tracking-[0.08em] text-[#F5F0EB] inline-block mb-4"
            >
              EAGLE FLASH
            </Link>
            <p className="font-inter text-[13px] text-[#6B6560] leading-relaxed mb-6">
              {t('footer.tagline') as string}
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-[#6B6560] hover:text-[#FFD275] transition-colors duration-300" aria-label={t('footer.social.linkedin') as string}>
                <Linkedin size={18} />
              </a>
              <a href="#" className="text-[#6B6560] hover:text-[#FFD275] transition-colors duration-300" aria-label={t('footer.social.twitter') as string}>
                <Twitter size={18} />
              </a>
              <a href="#" className="text-[#6B6560] hover:text-[#FFD275] transition-colors duration-300" aria-label={t('footer.social.youtube') as string}>
                <Youtube size={18} />
              </a>
              <a href="#" className="text-[#6B6560] hover:text-[#FFD275] transition-colors duration-300" aria-label={t('footer.social.instagram') as string}>
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Link Columns */}
          {footerColumns.map((col) => (
            <div key={col.title}>
              <h4 className="font-space font-semibold text-[14px] text-[#F5F0EB] mb-4 tracking-wide">
                {col.title}
              </h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className="font-inter text-[13px] text-[#6B6560] hover:text-[#A09A92] transition-colors duration-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#2A2A2D] pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-inter text-[12px] text-[#6B6560]">
            {t('footer.copyright') as string}
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="font-inter text-[12px] text-[#6B6560] hover:text-[#A09A92] transition-colors duration-300">
              {t('footer.privacy') as string}
            </a>
            <span className="text-[#2A2A2D]">&middot;</span>
            <a href="#" className="font-inter text-[12px] text-[#6B6560] hover:text-[#A09A92] transition-colors duration-300">
              {t('footer.terms') as string}
            </a>
            <span className="text-[#2A2A2D]">&middot;</span>
            <Link to="/about" className="font-inter text-[12px] text-[#6B6560] hover:text-[#A09A92] transition-colors duration-300">
              {t('footer.certifications') as string}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
