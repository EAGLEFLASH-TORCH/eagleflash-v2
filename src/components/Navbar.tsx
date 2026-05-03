import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useTranslation } from '../i18n/useTranslation'
import LanguageSwitcher from './LanguageSwitcher'

export default function Navbar() {
  const { t } = useTranslation()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  const navLinks = [
    { label: t('nav.products') as string, path: '/products' },
    { label: t('nav.solutions') as string, path: '/solutions' },
    { label: t('nav.cases') as string, path: '/cases' },
    { label: t('nav.about') as string, path: '/about' },
    { label: t('nav.contact') as string, path: '/contact' },
  ]

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-[100] h-[72px] flex items-center transition-all duration-300 ${
          scrolled
            ? 'bg-[#0A0A0B]/80 backdrop-blur-xl border-b border-[#2A2A2D]/50'
            : 'bg-transparent'
        }`}
      >
        <div className="w-full max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 xl:px-28 flex items-center justify-between">
          {/* Brand */}
          <Link
            to="/"
            className="font-space font-bold text-[18px] tracking-[0.08em] text-[#F5F0EB] hover:text-[#FFD275] transition-colors duration-300"
          >
            EAGLE FLASH
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="font-inter text-[14px] text-[#A09A92] hover:text-[#F5F0EB] transition-colors duration-300 relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-1/2 w-0 h-[1px] bg-[#FFD275] group-hover:w-full group-hover:left-0 transition-all duration-300" />
              </Link>
            ))}
          </div>

          {/* Desktop Right Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <LanguageSwitcher />
            <Link
              to="/channel"
              className="font-inter text-[13px] text-[#6B6560] hover:text-[#A09A92] transition-colors duration-300"
            >
              {t('nav.channel') as string}
            </Link>
            <Link
              to="/inquiry"
              className="font-space font-semibold text-[14px] tracking-[0.04em] uppercase bg-[#FFD275] text-[#0A0A0B] px-6 py-3 hover:bg-[#E8963A] hover:scale-[1.02] hover:shadow-[0_0_24px_rgba(255,210,117,0.3)] active:scale-[0.98] transition-all duration-300"
            >
              {t('nav.inquiry') as string}
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <div className="lg:hidden flex items-center gap-3">
            <LanguageSwitcher />
            <button
              onClick={() => setMobileOpen(true)}
              className="text-[#F5F0EB] p-2"
              aria-label={t('nav.menu.open') as string}
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[200] bg-[#0A0A0B]/98 backdrop-blur-xl flex flex-col items-center justify-center"
          >
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute top-5 right-6 text-[#F5F0EB] p-2"
              aria-label={t('nav.menu.close') as string}
            >
              <X size={28} />
            </button>

            <div className="flex flex-col items-center gap-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                >
                  <Link
                    to={link.path}
                    className="font-space font-semibold text-[24px] text-[#F5F0EB] hover:text-[#FFD275] transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.4 }}
              className="mt-12 flex flex-col items-center gap-4"
            >
              <Link
                to="/inquiry"
                className="font-space font-semibold text-[14px] tracking-[0.04em] uppercase bg-[#FFD275] text-[#0A0A0B] px-8 py-4 hover:bg-[#E8963A] transition-all duration-300"
              >
                {t('nav.inquiry') as string}
              </Link>
              <Link
                to="/channel"
                className="font-inter text-[14px] text-[#6B6560] hover:text-[#A09A92] transition-colors duration-300"
              >
                {t('nav.channel') as string}
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
