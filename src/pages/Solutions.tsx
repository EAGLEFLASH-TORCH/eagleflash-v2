import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Factory,
  Mountain,
  Shield,
  Home,
  ArrowRight,
  CheckCircle2,
  Layers,
  ClipboardList,
  Wrench,
} from 'lucide-react'
import { useTranslation } from '../i18n/useTranslation'

/* ─── Types ─── */
type TabKey = 'industrial' | 'outdoor' | 'tactical' | 'residential'

interface TabConfig {
  key: TabKey
  icon: React.ReactNode
  heroImage: string
  caseImage: string
}

/* ─── Tab Configurations ─── */
const TABS: TabConfig[] = [
  {
    key: 'industrial',
    icon: <Factory size={20} />,
    heroImage: '/sol-industrial-hero.jpg',
    caseImage: '/case-petrochemical.jpg',
  },
  {
    key: 'outdoor',
    icon: <Mountain size={20} />,
    heroImage: '/sol-outdoor-hero.jpg',
    caseImage: '/case-mountain-rescue.jpg',
  },
  {
    key: 'tactical',
    icon: <Shield size={20} />,
    heroImage: '/sol-tactical-hero.jpg',
    caseImage: '/case-law-enforcement.jpg',
  },
  {
    key: 'residential',
    icon: <Home size={20} />,
    heroImage: '/sol-residential-hero.jpg',
    caseImage: '/case-luxury-resort.jpg',
  },
]

/* ─── Recommended Products per tab ─── */
const TAB_PRODUCTS: Record<TabKey, { name: string; tag: string; image: string }[]> = {
  industrial: [
    { name: 'EAGLE PRO HL', tag: '1800 lm · IP68 · ATEX', image: '/product-2.png' },
    { name: 'EAGLE BEAM 200', tag: '20,000 lm · IP69K', image: '/product-4.png' },
    { name: 'EAGLE WORK 3000', tag: '3000 lm · Portable', image: '/product-1.png' },
  ],
  outdoor: [
    { name: 'EAGLE EXP', tag: '1200 lm · Variable CCT', image: '/product-2.png' },
    { name: 'EAGLE LITE', tag: '800 lm · 72g', image: '/product-3.png' },
    { name: 'EAGLE CAMP', tag: '600 lm · 24h runtime', image: '/product-1.png' },
  ],
  tactical: [
    { name: 'EAGLE X1', tag: '3200 lm · 500m throw', image: '/product-1.png' },
    { name: 'EAGLE X2', tag: '1500 lm · EDC', image: '/product-3.png' },
    { name: 'EAGLE TAC HL', tag: '2500 lm · Helmet mount', image: '/product-4.png' },
  ],
  residential: [
    { name: 'EAGLE LAND 3000', tag: '3000 lm · 2700K', image: '/product-4.png' },
    { name: 'EAGLE SEC', tag: '1500 lm · Smart', image: '/product-3.png' },
    { name: 'EAGLE CAMP', tag: '600 lm · Ambient', image: '/product-2.png' },
  ],
}

/* ─── Architecture Steps ─── */
const ARCH_STEPS = [
  { icon: <Layers size={22} />, key: 'step1' },
  { icon: <ClipboardList size={22} />, key: 'step2' },
  { icon: <Wrench size={22} />, key: 'step3' },
] as const

/* ─── Easing ─── */
const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number]
const EASE_OUT = [0.25, 1, 0.5, 1] as [number, number, number, number]

/* ─── Tab Label Map ─── */
const TAB_LABEL_KEYS: Record<TabKey, string> = {
  industrial: 'solutions.tabs.industrial',
  outdoor: 'solutions.tabs.outdoor',
  tactical: 'solutions.tabs.tactical',
  residential: 'solutions.tabs.residential',
}

/* ─── Component ─── */
export default function Solutions() {
  const { t } = useTranslation()
  const [activeTab, setActiveTab] = useState<TabKey>('industrial')

  const currentTab = TABS.find((t) => t.key === activeTab)!

  return (
    <div className="min-h-[100dvh] bg-[#0A0A0B]">
      {/* ═══════════════════ HERO ═══════════════════ */}
      <section className="relative pt-[72px]" style={{ minHeight: '60vh' }}>
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at 50% 40%, rgba(255,210,117,0.03) 0%, transparent 55%)',
          }}
        />
        <div
          className="relative max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 xl:px-28 flex flex-col justify-center"
          style={{ minHeight: 'calc(60vh - 72px)' }}
        >
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="font-inter text-[13px] text-[#6B6560] mb-3"
          >
            {t('solutions.hero.breadcrumb') as string}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
            className="font-space font-bold text-[clamp(40px,4vw,64px)] leading-[1.1] tracking-[-0.02em] text-[#F5F0EB] mb-4"
          >
            {t('solutions.hero.title') as string}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
            className="font-inter text-[16px] text-[#A09A92] max-w-[680px]"
          >
            {t('solutions.hero.subtitle') as string}
          </motion.p>
        </div>
      </section>

      {/* ═══════════════════ TAB NAVIGATION ═══════════════════ */}
      <section className="sticky top-[72px] z-50 bg-[#0A0A0B]/95 backdrop-blur-md border-b border-[#2A2A2D]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 xl:px-28">
          <div className="flex overflow-x-auto scrollbar-hide">
            {TABS.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`relative flex items-center gap-2 font-space font-medium text-[14px] md:text-[16px] py-4 px-4 md:px-6 whitespace-nowrap border-b-2 transition-colors duration-300 flex-shrink-0 ${
                  activeTab === tab.key
                    ? 'text-[#F5F0EB] border-[#FFD275]'
                    : 'text-[#6B6560] border-transparent hover:text-[#A09A92]'
                }`}
              >
                <span className={activeTab === tab.key ? 'text-[#FFD275]' : ''}>{tab.icon}</span>
                {t(TAB_LABEL_KEYS[tab.key]) as string}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════ TAB CONTENT ═══════════════════ */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.4, ease: EASE }}
        >
          {/* ─── Hero Image ─── */}
          <div className="relative w-full overflow-hidden" style={{ aspectRatio: '21/9' }}>
            <motion.img
              key={currentTab.heroImage}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: EASE_OUT }}
              src={currentTab.heroImage}
              alt={t('solutions.tab.' + activeTab + '.headline') as string}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B]/70 via-transparent to-[#0A0A0B]/30" />
          </div>

          {/* ─── Two-Column Content ─── */}
          <section className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 xl:px-28 py-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
              {/* Left Column */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
              >
                <p className="font-mono text-[13px] text-[#FFD275] mb-3 tracking-wider uppercase">
                  {t('solutions.tab.' + activeTab + '.label') as string}
                </p>
                <h2 className="font-space font-bold text-[36px] leading-[1.15] text-[#F5F0EB] mb-6">
                  {t('solutions.tab.' + activeTab + '.headline') as string}
                </h2>
                <p className="font-inter text-[16px] text-[#A09A92] leading-relaxed mb-8">
                  {t('solutions.tab.' + activeTab + '.body') as string}
                </p>

                {/* Challenges */}
                <h4 className="font-space font-semibold text-[16px] text-[#F5F0EB] mb-4">
                  {t('solutions.challenges.title') as string}
                </h4>
                <ul className="space-y-3">
                  {[1, 2, 3, 4].map((n) => (
                    <li
                      key={n}
                      className="flex items-start gap-3 font-inter text-[15px] text-[#A09A92]"
                    >
                      <CheckCircle2 size={16} className="text-[#FFD275] mt-0.5 flex-shrink-0" />
                      {t('solutions.challenges.' + activeTab + '.' + n) as string}
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Right Column - Recommended Products */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2, ease: EASE }}
              >
                <h4 className="font-space font-semibold text-[16px] text-[#F5F0EB] mb-5">
                  {t('solutions.products.title') as string}
                </h4>
                <div className="space-y-4">
                  {TAB_PRODUCTS[activeTab].map((product, i) => (
                    <motion.div
                      key={product.name}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.3 + i * 0.08, ease: EASE }}
                      className="group flex items-center gap-4 p-4 bg-[#121214] border border-[#2A2A2D] hover:border-[#FFD275] transition-all duration-300 cursor-pointer"
                      style={{ borderRadius: '2px' }}
                    >
                      <div className="w-16 h-16 bg-[#0A0A0B] flex-shrink-0 flex items-center justify-center overflow-hidden" style={{ borderRadius: '2px' }}>
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-contain p-1 group-hover:scale-105 transition-transform duration-300"
                          loading="lazy"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-space font-semibold text-[15px] text-[#F5F0EB] truncate">
                          {product.name}
                        </p>
                        <p className="font-mono text-[12px] text-[#6B6560]">{product.tag}</p>
                      </div>
                      <span className="flex items-center gap-1 font-inter text-[12px] text-[#FFD275] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex-shrink-0">
                        {t('solutions.products.view') as string} <ArrowRight size={12} />
                      </span>
                    </motion.div>
                  ))}
                </div>
                <a
                  href="#/products"
                  className="inline-flex items-center gap-2 mt-5 font-inter text-[14px] text-[#FFD275] hover:gap-3 transition-all duration-300"
                >
                  {t('solutions.products.viewAll') as string} <ArrowRight size={14} />
                </a>
              </motion.div>
            </div>
          </section>

          {/* ─── System Architecture ─── */}
          <section className="py-16 bg-[#121214]">
            <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 xl:px-28">
              <motion.h3
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: EASE }}
                className="font-space font-semibold text-[24px] text-[#F5F0EB] mb-10 text-center"
              >
                {t('solutions.architecture.title') as string}
              </motion.h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
                {/* Connecting lines (desktop) */}
                <div className="hidden md:block absolute top-[40px] left-[calc(16.67%+24px)] right-[calc(16.67%+24px)] h-px bg-[#2A2A2D]" />
                <div className="hidden md:block absolute top-[40px] left-[calc(50%-4px)] w-2 h-2 bg-[#FFD275] rotate-45" />

                {ARCH_STEPS.map((step, i) => (
                  <motion.div
                    key={step.key}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: i * 0.15, ease: EASE }}
                    className="relative bg-[#0A0A0B] border border-[#2A2A2D] p-6 text-center"
                    style={{ borderRadius: '2px' }}
                  >
                    <div className="w-10 h-10 mx-auto mb-4 flex items-center justify-center text-[#FFD275]">
                      {step.icon}
                    </div>
                    <div className="font-mono text-[12px] text-[#FFD275] mb-2">0{i + 1}</div>
                    <h4 className="font-space font-semibold text-[16px] text-[#F5F0EB] mb-2">
                      {t('solutions.architecture.' + step.key + '.title') as string}
                    </h4>
                    <p className="font-inter text-[14px] text-[#A09A92] leading-relaxed">
                      {t('solutions.architecture.' + step.key + '.desc') as string}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* ─── Case Study Teaser ─── */}
          <section className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 xl:px-28 py-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: EASE }}
              className="group relative overflow-hidden cursor-pointer"
              style={{ aspectRatio: '16/7', borderRadius: '2px' }}
            >
              <img
                src={currentTab.caseImage}
                alt={t('solutions.case.' + activeTab + '.title') as string}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0B]/85 via-[#0A0A0B]/50 to-transparent" />
              <div className="absolute inset-0 flex items-center p-8 md:p-12">
                <div className="max-w-[420px]">
                  <p className="font-mono text-[12px] text-[#FFD275] mb-2">
                    {t('solutions.case.' + activeTab + '.meta') as string}
                  </p>
                  <h3 className="font-space font-bold text-[24px] md:text-[28px] text-[#F5F0EB] mb-4">
                    {t('solutions.case.' + activeTab + '.title') as string}
                  </h3>
                  <span className="inline-flex items-center gap-2 font-inter text-[13px] text-[#FFD275] group-hover:gap-3 transition-all duration-300">
                    {t('solutions.case.cta') as string} <ArrowRight size={14} />
                  </span>
                </div>
              </div>
            </motion.div>
          </section>

          {/* ─── Technical Parameters ─── */}
          <section className="py-12 bg-[#121214]">
            <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 xl:px-28">
              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: EASE }}
                className="font-space font-semibold text-[20px] text-[#F5F0EB] mb-8 text-center"
              >
                {t('solutions.tech.title') as string}
              </motion.h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((n, i) => (
                  <motion.div
                    key={n}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1, ease: EASE }}
                    className="bg-[#0A0A0B] border border-[#2A2A2D] p-5 text-center"
                    style={{ borderRadius: '2px' }}
                  >
                    <p className="font-mono text-[18px] md:text-[22px] text-[#FFD275] tabular-nums mb-1">
                      {t('solutions.tech.value' + n) as string}
                    </p>
                    <p className="font-inter text-[12px] text-[#6B6560]">
                      {t('solutions.tech.param' + n) as string}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        </motion.div>
      </AnimatePresence>

      {/* ═══════════════════ CTA SECTION ═══════════════════ */}
      <section className="py-20 bg-[#121214]">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="max-w-[600px] mx-auto px-6 text-center"
        >
          <h3 className="font-space font-bold text-[32px] text-[#F5F0EB] mb-4">
            {t('solutions.cta.title') as string}
          </h3>
          <p className="font-inter text-[16px] text-[#A09A92] mb-8 max-w-[560px] mx-auto">
            {t('solutions.cta.body') as string}
          </p>
          <a
            href="#/inquiry"
            className="inline-block font-space font-semibold text-[14px] tracking-[0.04em] uppercase bg-[#FFD275] text-[#0A0A0B] px-10 py-4 hover:bg-[#E8963A] hover:scale-[1.02] hover:shadow-[0_0_24px_rgba(255,210,117,0.3)] active:scale-[0.98] transition-all duration-300"
            style={{ borderRadius: '2px' }}
          >
            {t('solutions.cta.button') as string}
          </a>
        </motion.div>
      </section>
    </div>
  )
}
