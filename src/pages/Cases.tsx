import { useState, useRef, useMemo } from 'react'
import { Link } from 'react-router'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import {
  Search,
  Grid3X3,
  List,
  X,
  ArrowRight,
  ChevronDown,
  MapPin,
  Calendar,
  Package,
  Zap,
  TrendingUp,
  CheckCircle2,
} from 'lucide-react'
import { useTranslation } from '../i18n/useTranslation'

/* ─── Scroll-triggered reveal wrapper ─── */
function Reveal({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/* ─── Case data type ─── */
interface CaseItem {
  id: number
  categoryKey: string
  clientKey: string
  locationKey: string
  year: number
  descriptionKey: string
  challengeKey: string
  solutionKey: string
  resultsKey: string
  productsKey: string
  testimonialKey: string
  testimonialAuthorKey: string
  metrics: { valueKey: string; labelKey: string }[]
}

export default function Cases() {
  const { t } = useTranslation()
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')
  const [activeYear, setActiveYear] = useState('all')
  const [sortBy, setSortBy] = useState('newest')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [selectedCase, setSelectedCase] = useState<CaseItem | null>(null)
  const [showYearDropdown, setShowYearDropdown] = useState(false)
  const [showSortDropdown, setShowSortDropdown] = useState(false)

  /* ─── Case data ─── */
  const casesData: CaseItem[] = [
    {
      id: 1,
      categoryKey: 'cases.filter.industrial',
      clientKey: 'cases.case1.client',
      locationKey: 'cases.case1.location',
      year: 2023,
      descriptionKey: 'cases.case1.description',
      challengeKey: 'cases.case1.challenge',
      solutionKey: 'cases.case1.solution',
      resultsKey: 'cases.case1.results',
      productsKey: 'cases.case1.products',
      testimonialKey: 'cases.case1.testimonial',
      testimonialAuthorKey: 'cases.case1.testimonial_author',
      metrics: [
        { valueKey: 'cases.case1.metric1.value', labelKey: 'cases.case1.metric1.label' },
        { valueKey: 'cases.case1.metric2.value', labelKey: 'cases.case1.metric2.label' },
        { valueKey: 'cases.case1.metric3.value', labelKey: 'cases.case1.metric3.label' },
      ],
    },
    {
      id: 2,
      categoryKey: 'cases.filter.outdoor',
      clientKey: 'cases.case2.client',
      locationKey: 'cases.case2.location',
      year: 2024,
      descriptionKey: 'cases.case2.description',
      challengeKey: 'cases.case2.challenge',
      solutionKey: 'cases.case2.solution',
      resultsKey: 'cases.case2.results',
      productsKey: 'cases.case2.products',
      testimonialKey: 'cases.case2.testimonial',
      testimonialAuthorKey: 'cases.case2.testimonial_author',
      metrics: [
        { valueKey: 'cases.case2.metric1.value', labelKey: 'cases.case2.metric1.label' },
        { valueKey: 'cases.case2.metric2.value', labelKey: 'cases.case2.metric2.label' },
        { valueKey: 'cases.case2.metric3.value', labelKey: 'cases.case2.metric3.label' },
      ],
    },
    {
      id: 3,
      categoryKey: 'cases.filter.tactical',
      clientKey: 'cases.case3.client',
      locationKey: 'cases.case3.location',
      year: 2023,
      descriptionKey: 'cases.case3.description',
      challengeKey: 'cases.case3.challenge',
      solutionKey: 'cases.case3.solution',
      resultsKey: 'cases.case3.results',
      productsKey: 'cases.case3.products',
      testimonialKey: 'cases.case3.testimonial',
      testimonialAuthorKey: 'cases.case3.testimonial_author',
      metrics: [
        { valueKey: 'cases.case3.metric1.value', labelKey: 'cases.case3.metric1.label' },
        { valueKey: 'cases.case3.metric2.value', labelKey: 'cases.case3.metric2.label' },
        { valueKey: 'cases.case3.metric3.value', labelKey: 'cases.case3.metric3.label' },
      ],
    },
    {
      id: 4,
      categoryKey: 'cases.filter.residential',
      clientKey: 'cases.case4.client',
      locationKey: 'cases.case4.location',
      year: 2024,
      descriptionKey: 'cases.case4.description',
      challengeKey: 'cases.case4.challenge',
      solutionKey: 'cases.case4.solution',
      resultsKey: 'cases.case4.results',
      productsKey: 'cases.case4.products',
      testimonialKey: 'cases.case4.testimonial',
      testimonialAuthorKey: 'cases.case4.testimonial_author',
      metrics: [
        { valueKey: 'cases.case4.metric1.value', labelKey: 'cases.case4.metric1.label' },
        { valueKey: 'cases.case4.metric2.value', labelKey: 'cases.case4.metric2.label' },
        { valueKey: 'cases.case4.metric3.value', labelKey: 'cases.case4.metric3.label' },
      ],
    },
    {
      id: 5,
      categoryKey: 'cases.filter.industrial',
      clientKey: 'cases.case5.client',
      locationKey: 'cases.case5.location',
      year: 2022,
      descriptionKey: 'cases.case5.description',
      challengeKey: 'cases.case5.challenge',
      solutionKey: 'cases.case5.solution',
      resultsKey: 'cases.case5.results',
      productsKey: 'cases.case5.products',
      testimonialKey: 'cases.case5.testimonial',
      testimonialAuthorKey: 'cases.case5.testimonial_author',
      metrics: [
        { valueKey: 'cases.case5.metric1.value', labelKey: 'cases.case5.metric1.label' },
        { valueKey: 'cases.case5.metric2.value', labelKey: 'cases.case5.metric2.label' },
        { valueKey: 'cases.case5.metric3.value', labelKey: 'cases.case5.metric3.label' },
      ],
    },
    {
      id: 6,
      categoryKey: 'cases.filter.outdoor',
      clientKey: 'cases.case6.client',
      locationKey: 'cases.case6.location',
      year: 2023,
      descriptionKey: 'cases.case6.description',
      challengeKey: 'cases.case6.challenge',
      solutionKey: 'cases.case6.solution',
      resultsKey: 'cases.case6.results',
      productsKey: 'cases.case6.products',
      testimonialKey: 'cases.case6.testimonial',
      testimonialAuthorKey: 'cases.case6.testimonial_author',
      metrics: [
        { valueKey: 'cases.case6.metric1.value', labelKey: 'cases.case6.metric1.label' },
        { valueKey: 'cases.case6.metric2.value', labelKey: 'cases.case6.metric2.label' },
        { valueKey: 'cases.case6.metric3.value', labelKey: 'cases.case6.metric3.label' },
      ],
    },
  ]

  const categories = [
    { key: 'all', labelKey: 'cases.filter.all' },
    { key: 'industrial', labelKey: 'cases.filter.industrial' },
    { key: 'outdoor', labelKey: 'cases.filter.outdoor' },
    { key: 'tactical', labelKey: 'cases.filter.tactical' },
    { key: 'residential', labelKey: 'cases.filter.residential' },
  ]

  const years = ['all', '2024', '2023', '2022', '2021']
  const sortOptions = [
    { key: 'newest', labelKey: 'cases.sort.newest' },
    { key: 'largest', labelKey: 'cases.sort.largest' },
    { key: 'energy', labelKey: 'cases.sort.energy' },
  ]

  /* ─── Filtering & Sorting ─── */
  const filteredCases = useMemo(() => {
    let result = [...casesData]

    if (activeCategory !== 'all') {
      result = result.filter((c) => {
        const catMap: Record<string, string> = {
          industrial: 'cases.filter.industrial',
          outdoor: 'cases.filter.outdoor',
          tactical: 'cases.filter.tactical',
          residential: 'cases.filter.residential',
        }
        return c.categoryKey === catMap[activeCategory]
      })
    }

    if (activeYear !== 'all') {
      result = result.filter((c) => c.year.toString() === activeYear)
    }

    if (sortBy === 'newest') {
      result.sort((a, b) => b.year - a.year)
    } else if (sortBy === 'largest') {
      result.sort((a, b) => b.id - a.id)
    }

    return result
  }, [activeCategory, activeYear, sortBy])

  const categoryColors: Record<string, string> = {
    'cases.filter.industrial': 'bg-[#FFD275]/20 text-[#FFD275]',
    'cases.filter.outdoor': 'bg-[#4A9B9B]/20 text-[#4A9B9B]',
    'cases.filter.tactical': 'bg-[#C85A54]/20 text-[#C85A54]',
    'cases.filter.residential': 'bg-[#7B7DBF]/20 text-[#7B7BF]',
  }

  return (
    <div className="min-h-[100dvh] pt-[72px] bg-[#0A0A0B]">
      {/* ═══════ Section 1: Hero ═══════ */}
      <section className="relative bg-[#0A0A0B] py-20 md:py-28">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <Reveal>
            <p className="font-mono text-[13px] text-[#6B6560] mb-4">{t('cases.breadcrumb') as string}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="font-space font-bold text-[36px] md:text-[48px] text-[#F5F0EB] leading-tight mb-6 max-w-[700px]">
              {t('cases.hero.headline') as string}
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="font-inter text-[16px] text-[#A09A92] max-w-[620px] mb-8">
              {t('cases.hero.subtitle') as string}
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <p className="font-mono text-[13px] text-[#6B6560]">{t('cases.hero.stats') as string}</p>
          </Reveal>
        </div>
      </section>

      {/* ═══════ Section 2: Filter & Search Bar ═══════ */}
      <section className="sticky top-[72px] z-30 bg-[#121214] border-b border-[#2A2A2D]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-4">
          <div className="flex flex-col lg:flex-row lg:items-center gap-4">
            {/* Search */}
            <div className="relative max-w-[320px] w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B6560]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('cases.search.placeholder') as string}
                className="w-full bg-[#1A1A1C] border border-[#2A2A2D] rounded-lg pl-10 pr-4 py-2.5 font-inter text-[14px] text-[#F5F0EB] placeholder:text-[#6B6560] focus:outline-none focus:border-[#FFD275] transition-colors"
              />
            </div>

            {/* Category Pills */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.key}
                  onClick={() => setActiveCategory(cat.key)}
                  className={`px-4 py-2 rounded-full font-inter text-[13px] transition-all ${
                    activeCategory === cat.key
                      ? 'bg-[#FFD275] text-[#0A0A0B] font-medium'
                      : 'bg-[#1A1A1C] text-[#A09A92] border border-[#2A2A2D] hover:border-[#FFD275]/50'
                  }`}
                >
                  {t(cat.labelKey) as string}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3 ml-auto">
              {/* Year Dropdown */}
              <div className="relative">
                <button
                  onClick={() => { setShowYearDropdown(!showYearDropdown); setShowSortDropdown(false) }}
                  className="flex items-center gap-2 px-3 py-2 bg-[#1A1A1C] border border-[#2A2A2D] rounded-lg font-inter text-[13px] text-[#A09A92] hover:border-[#FFD275]/50 transition-colors"
                >
                  {activeYear === 'all' ? t('cases.filter.year_all') as string : activeYear}
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showYearDropdown ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {showYearDropdown && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full mt-2 right-0 bg-[#1A1A1C] border border-[#2A2A2D] rounded-lg overflow-hidden min-w-[120px] z-40"
                    >
                      {years.map((y) => (
                        <button
                          key={y}
                          onClick={() => { setActiveYear(y); setShowYearDropdown(false) }}
                          className={`block w-full text-left px-4 py-2 font-inter text-[13px] transition-colors ${
                            activeYear === y ? 'text-[#FFD275] bg-[#FFD275]/10' : 'text-[#A09A92] hover:bg-[#2A2A2D]'
                          }`}
                        >
                          {y === 'all' ? t('cases.filter.year_all') as string : y}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Sort Dropdown */}
              <div className="relative">
                <button
                  onClick={() => { setShowSortDropdown(!showSortDropdown); setShowYearDropdown(false) }}
                  className="flex items-center gap-2 px-3 py-2 bg-[#1A1A1C] border border-[#2A2A2D] rounded-lg font-inter text-[13px] text-[#A09A92] hover:border-[#FFD275]/50 transition-colors"
                >
                  {t(sortOptions.find((s) => s.key === sortBy)?.labelKey || 'cases.sort.newest') as string}
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showSortDropdown ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {showSortDropdown && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full mt-2 right-0 bg-[#1A1A1C] border border-[#2A2A2D] rounded-lg overflow-hidden min-w-[180px] z-40"
                    >
                      {sortOptions.map((s) => (
                        <button
                          key={s.key}
                          onClick={() => { setSortBy(s.key); setShowSortDropdown(false) }}
                          className={`block w-full text-left px-4 py-2 font-inter text-[13px] transition-colors ${
                            sortBy === s.key ? 'text-[#FFD275] bg-[#FFD275]/10' : 'text-[#A09A92] hover:bg-[#2A2A2D]'
                          }`}
                        >
                          {t(s.labelKey) as string}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* View Toggle */}
              <div className="flex items-center bg-[#1A1A1C] border border-[#2A2A2D] rounded-lg overflow-hidden">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2.5 transition-colors ${viewMode === 'grid' ? 'text-[#FFD275] bg-[#FFD275]/10' : 'text-[#6B6560] hover:text-[#A09A92]'}`}
                  title={t('cases.view.grid') as string}
                >
                  <Grid3X3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2.5 transition-colors ${viewMode === 'list' ? 'text-[#FFD275] bg-[#FFD275]/10' : 'text-[#6B6560] hover:text-[#A09A92]'}`}
                  title={t('cases.view.list') as string}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ Section 3: Case Grid ═══════ */}
      <section className="bg-[#0A0A0B] py-12 md:py-16">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <AnimatePresence mode="wait">
            {viewMode === 'grid' ? (
              <motion.div
                key="grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {filteredCases.map((c, i) => (
                  <motion.div
                    key={c.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
                    onClick={() => setSelectedCase(c)}
                    className="group bg-[#121214] border border-[#2A2A2D] rounded-lg overflow-hidden cursor-pointer transition-all duration-300 hover:border-[#FFD275] hover:-translate-y-0.5 hover:shadow-[0_8px_32px_rgba(255,210,117,0.08)]"
                  >
                    {/* Image placeholder with category badge */}
                    <div className="relative aspect-[16/10] bg-[#1A1A1C] overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-[#1A1A1C] to-[#2A2A2D]" />
                      <div className="absolute top-4 left-4">
                        <span className={`inline-block px-3 py-1 font-mono text-[11px] uppercase rounded-full ${categoryColors[c.categoryKey] || 'bg-[#2A2A2D] text-[#A09A92]'}`}>
                          {t(c.categoryKey) as string}
                        </span>
                      </div>
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <Package className="w-12 h-12 text-[#2A2A2D]" />
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="p-6">
                      <h3 className="font-space font-semibold text-[18px] text-[#F5F0EB] mb-2 group-hover:text-[#FFD275] transition-colors">
                        {t(c.clientKey) as string}
                      </h3>
                      <div className="flex items-center gap-3 mb-3">
                        <span className="flex items-center gap-1 font-inter text-[12px] text-[#6B6560]">
                          <MapPin className="w-3 h-3" />
                          {t(c.locationKey) as string}
                        </span>
                        <span className="flex items-center gap-1 font-inter text-[12px] text-[#6B6560]">
                          <Calendar className="w-3 h-3" />
                          {c.year}
                        </span>
                      </div>
                      <p className="font-inter text-[13px] text-[#A09A92] leading-relaxed mb-4 line-clamp-2">
                        {t(c.descriptionKey) as string}
                      </p>
                      {/* Metrics */}
                      <div className="flex flex-wrap gap-3 mb-4">
                        {c.metrics.map((m, mi) => (
                          <div key={mi} className="flex flex-col">
                            <span className="font-mono text-[13px] text-[#FFD275]">{t(m.valueKey) as string}</span>
                            <span className="font-inter text-[11px] text-[#6B6560]">{t(m.labelKey) as string}</span>
                          </div>
                        ))}
                      </div>
                      {/* CTA */}
                      <div className="flex items-center gap-1 font-inter text-[13px] text-[#FFD275] group/link">
                        <span>{t('cases.card.read_case') as string}</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-1" />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="list"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="border border-[#2A2A2D] rounded-lg overflow-hidden"
              >
                {/* List header */}
                <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-3 bg-[#121214] border-b border-[#2A2A2D] font-inter text-[12px] text-[#6B6560] uppercase tracking-wide">
                  <div className="col-span-3">{t('cases.list.client') as string}</div>
                  <div className="col-span-2">{t('cases.list.category') as string}</div>
                  <div className="col-span-2">{t('cases.list.location') as string}</div>
                  <div className="col-span-1">{t('cases.list.year') as string}</div>
                  <div className="col-span-2">{t('cases.list.result') as string}</div>
                  <div className="col-span-2 text-right">{t('cases.list.action') as string}</div>
                </div>
                {/* List rows */}
                {filteredCases.map((c, i) => (
                  <motion.div
                    key={c.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                    onClick={() => setSelectedCase(c)}
                    className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 px-6 py-4 border-b border-[#2A2A2D] cursor-pointer hover:bg-[#FFD275]/5 transition-colors"
                  >
                    <div className="col-span-3 font-space font-medium text-[15px] text-[#F5F0EB]">{t(c.clientKey) as string}</div>
                    <div className="col-span-2">
                      <span className={`inline-block px-2 py-0.5 font-mono text-[11px] uppercase rounded ${categoryColors[c.categoryKey] || ''}`}>
                        {t(c.categoryKey) as string}
                      </span>
                    </div>
                    <div className="col-span-2 font-inter text-[13px] text-[#A09A92]">{t(c.locationKey) as string}</div>
                    <div className="col-span-1 font-mono text-[13px] text-[#A09A92]">{c.year}</div>
                    <div className="col-span-2 font-inter text-[13px] text-[#A09A92] line-clamp-1">{t(c.descriptionKey) as string}</div>
                    <div className="col-span-2 text-right">
                      <span className="inline-flex items-center gap-1 font-inter text-[13px] text-[#FFD275]">
                        {t('cases.list.view') as string}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {filteredCases.length === 0 && (
            <div className="text-center py-20">
              <p className="font-inter text-[16px] text-[#6B6560]">{t('cases.no_results') as string}</p>
            </div>
          )}
        </div>
      </section>

      {/* ═══════ Section 6: Submit CTA ═══════ */}
      <section className="bg-[#121214] py-16 md:py-20">
        <div className="max-w-[800px] mx-auto px-6 md:px-10 text-center">
          <Reveal>
            <h2 className="font-space font-bold text-[28px] md:text-[32px] text-[#F5F0EB] mb-4">
              {t('cases.cta_section.headline') as string}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="font-inter text-[16px] text-[#A09A92] mb-8 max-w-[600px] mx-auto">
              {t('cases.cta_section.body') as string}
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <Link
              to="/inquiry"
              className="inline-flex items-center gap-2 px-6 py-3 border border-[#F5F0EB] text-[#F5F0EB] font-inter text-[14px] font-medium rounded-lg hover:bg-[#F5F0EB] hover:text-[#0A0A0B] transition-colors"
            >
              {t('cases.cta_section.button') as string}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ═══════ Case Detail Modal ═══════ */}
      <AnimatePresence>
        {selectedCase && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
            onClick={() => setSelectedCase(null)}
          >
            {/* Overlay */}
            <div className="absolute inset-0 bg-[#0A0A0B]/80 backdrop-blur-sm" />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[900px] max-h-[90vh] bg-[#121214] border border-[#2A2A2D] rounded-xl overflow-y-auto"
            >
              {/* Close button */}
              <button
                onClick={() => setSelectedCase(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-[#0A0A0B]/60 rounded-full text-[#A09A92] hover:text-[#F5F0EB] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Hero image area */}
              <div className="relative aspect-[21/9] bg-gradient-to-br from-[#1A1A1C] to-[#2A2A2D]">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Package className="w-20 h-20 text-[#2A2A2D]" />
                </div>
                <div className="absolute bottom-4 left-4">
                  <span className={`inline-block px-3 py-1 font-mono text-[11px] uppercase rounded-full ${categoryColors[selectedCase.categoryKey] || ''}`}>
                    {t(selectedCase.categoryKey) as string}
                  </span>
                </div>
              </div>

              {/* Modal Content */}
              <div className="p-6 md:p-10">
                <h2 className="font-space font-bold text-[28px] text-[#F5F0EB] mb-2">
                  {t(selectedCase.clientKey) as string}
                </h2>
                <div className="flex flex-wrap items-center gap-4 mb-8">
                  <span className="flex items-center gap-1 font-inter text-[13px] text-[#6B6560]">
                    <MapPin className="w-3.5 h-3.5" />
                    {t(selectedCase.locationKey) as string}
                  </span>
                  <span className="flex items-center gap-1 font-inter text-[13px] text-[#6B6560]">
                    <Calendar className="w-3.5 h-3.5" />
                    {selectedCase.year}
                  </span>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-4 mb-8 p-4 bg-[#0A0A0B] rounded-lg">
                  {selectedCase.metrics.map((m, mi) => (
                    <div key={mi} className="text-center">
                      <div className="font-mono text-[18px] text-[#FFD275] mb-1">{t(m.valueKey) as string}</div>
                      <div className="font-inter text-[11px] text-[#6B6560]">{t(m.labelKey) as string}</div>
                    </div>
                  ))}
                </div>

                {/* Challenge */}
                <div className="mb-6">
                  <h3 className="font-space font-semibold text-[16px] text-[#F5F0EB] mb-3 flex items-center gap-2">
                    <Zap className="w-4 h-4 text-[#FFD275]" />
                    {t('cases.modal.challenge') as string}
                  </h3>
                  <p className="font-inter text-[14px] text-[#A09A92] leading-relaxed">
                    {t(selectedCase.challengeKey) as string}
                  </p>
                </div>

                {/* Solution */}
                <div className="mb-6">
                  <h3 className="font-space font-semibold text-[16px] text-[#F5F0EB] mb-3 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#FFD275]" />
                    {t('cases.modal.solution') as string}
                  </h3>
                  <p className="font-inter text-[14px] text-[#A09A92] leading-relaxed">
                    {t(selectedCase.solutionKey) as string}
                  </p>
                </div>

                {/* Results */}
                <div className="mb-6">
                  <h3 className="font-space font-semibold text-[16px] text-[#F5F0EB] mb-3 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-[#FFD275]" />
                    {t('cases.modal.results') as string}
                  </h3>
                  <p className="font-inter text-[14px] text-[#A09A92] leading-relaxed">
                    {t(selectedCase.resultsKey) as string}
                  </p>
                </div>

                {/* Products Used */}
                <div className="mb-6">
                  <h3 className="font-space font-semibold text-[16px] text-[#F5F0EB] mb-3 flex items-center gap-2">
                    <Package className="w-4 h-4 text-[#FFD275]" />
                    {t('cases.modal.products_used') as string}
                  </h3>
                  <p className="font-inter text-[14px] text-[#A09A92] leading-relaxed">
                    {t(selectedCase.productsKey) as string}
                  </p>
                </div>

                {/* Testimonial */}
                <div className="mb-8 p-4 bg-[#0A0A0B] rounded-lg border-l-2 border-[#FFD275]">
                  <p className="font-inter text-[14px] text-[#A09A92] italic mb-2">
                    &ldquo;{t(selectedCase.testimonialKey) as string}&rdquo;
                  </p>
                  <p className="font-inter text-[13px] text-[#FFD275]">
                    {t(selectedCase.testimonialAuthorKey) as string}
                  </p>
                </div>

                {/* CTA */}
                <Link
                  to="/inquiry"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#FFD275] text-[#0A0A0B] font-inter text-[14px] font-medium rounded-lg hover:bg-[#FFE4A0] transition-colors"
                >
                  {t('cases.contact_cta') as string}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
