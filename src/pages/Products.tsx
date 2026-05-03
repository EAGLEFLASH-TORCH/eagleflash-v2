import { useState, useMemo, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X,
  ChevronDown,
  FileText,
  Download,
  BookOpen,
  ArrowRight,
  SlidersHorizontal,
} from 'lucide-react'
import { useTranslation } from '../i18n/useTranslation'

/* ─── Types ─── */
interface Product {
  id: number
  model: string
  name: string
  tagline: string
  category: 'tactical' | 'industrial' | 'outdoor' | 'residential'
  lumens: number
  cct: string
  runtime: string
  ip: string
  led: string
  beam: string
  weight: string
  dimensions: string
  image: string
  features: string[]
  applications: string[]
  description: string
}

/* ─── Product Data ─── */
const PRODUCTS: Product[] = [
  {
    id: 1, model: 'EFL-X1-3200', name: 'EAGLE X1', tagline: 'Tactical Throw Flashlight',
    category: 'tactical', lumens: 3200, cct: '5700K', runtime: '2.5h', ip: 'IP68',
    led: 'CREE XHP70.3', beam: '500m', weight: '186g', dimensions: '152×35mm',
    image: '/product-1.png',
    features: ['Instant MAX output', 'Strobe defense mode', 'USB-C fast charging', 'Lockout mode'],
    applications: ['Tactical Operations', 'Security Patrol', 'Emergency Response'],
    description: 'The flagship tactical flashlight delivering 3200 lumens with a 500-meter throw. Designed for law enforcement and tactical professionals who demand instant access to maximum output.',
  },
  {
    id: 2, model: 'EFL-PRO-HL-1800', name: 'EAGLE PRO HL', tagline: 'Industrial Headlamp',
    category: 'industrial', lumens: 1800, cct: '4000K', runtime: '8h', ip: 'IP68',
    led: 'Samsung LH351D', beam: '120m', weight: '198g', dimensions: '65×45×38mm',
    image: '/product-2.png',
    features: ['ATEX Zone 1 certified', 'Spot/flood dual beam', 'Impact resistant 2m', 'Helmet mount included'],
    applications: ['Petrochemical Plants', 'Mining Operations', 'Infrastructure Maintenance'],
    description: 'A professional-grade industrial headlamp certified for hazardous environments. Dual-beam system provides both focused spot and wide flood patterns.',
  },
  {
    id: 3, model: 'EFL-LITE-800', name: 'EAGLE LITE', tagline: 'Compact EDC Flashlight',
    category: 'outdoor', lumens: 800, cct: '4000K', runtime: '12h', ip: 'IP67',
    led: 'Nichia 519A', beam: '95m', weight: '72g', dimensions: '89×21mm',
    image: '/product-3.png',
    features: ['Ultra-compact', 'High CRI 90+', 'Magnetic tailcap', 'Moonlight mode'],
    applications: ['Everyday Carry', 'Camping', 'Backup Lighting'],
    description: 'An ultra-compact flashlight that fits in your palm while delivering 800 lumens of high-CRI light. Perfect for everyday carry and outdoor adventures.',
  },
  {
    id: 4, model: 'EFL-BEAM-20K', name: 'EAGLE BEAM 200', tagline: 'Industrial Flood Light',
    category: 'industrial', lumens: 20000, cct: '5700K', runtime: '4h', ip: 'IP69K',
    led: 'CREE XHP70.3 ×6', beam: '200m', weight: '3.2kg', dimensions: '280×220×120mm',
    image: '/product-4.png',
    features: ['20,000 lumen flood', '360° adjustable stand', 'Daisy-chain power', 'Remote control'],
    applications: ['Construction Sites', 'Night Operations', 'Emergency Lighting'],
    description: 'A powerful industrial flood light delivering 20,000 lumens of wide-area illumination. Built for the toughest construction and industrial environments.',
  },
  {
    id: 5, model: 'EFL-X2-1500', name: 'EAGLE X2', tagline: 'Tactical EDC Light',
    category: 'tactical', lumens: 1500, cct: '5700K', runtime: '3h', ip: 'IP68',
    led: 'CREE XHP35', beam: '250m', weight: '112g', dimensions: '118×28mm',
    image: '/product-1.png',
    features: ['Dual-switch UI', 'Programmable modes', 'Pocket clip', 'Low-battery alert'],
    applications: ['Concealed Carry', 'Patrol Duty', 'General Tactical'],
    description: 'A versatile tactical EDC light with programmable modes and dual-switch interface for rapid mode changes under stress.',
  },
  {
    id: 6, model: 'EFL-EXP-1200', name: 'EAGLE EXP', tagline: 'Expedition Headlamp',
    category: 'outdoor', lumens: 1200, cct: 'Variable', runtime: '16h', ip: 'IP68',
    led: 'Samsung LH351D ×2', beam: '150m', weight: '156g', dimensions: '55×40×35mm',
    image: '/product-2.png',
    features: ['Variable CCT 2700K-5700K', 'Red light mode', 'Top strap stable', '18h max runtime'],
    applications: ['Alpine Climbing', 'Caving', 'Search & Rescue'],
    description: 'An expedition-grade headlamp with variable color temperature and exceptional runtime. Built for extended missions in extreme conditions.',
  },
  {
    id: 7, model: 'EFL-SIG-500', name: 'EAGLE SIG', tagline: 'Tactical Signaling Light',
    category: 'tactical', lumens: 500, cct: 'Variable', runtime: '20h', ip: 'IP68',
    led: 'OSRAM IR + White', beam: '80m', weight: '95g', dimensions: '75×30mm',
    image: '/product-3.png',
    features: ['IR/visible modes', 'Covert signaling', 'Strobe patterns', 'Helmet rail mount'],
    applications: ['Military Operations', 'Covert Ops', 'Training Exercises'],
    description: 'A compact tactical signaling system with both infrared and visible light modes for covert communication and coordination.',
  },
  {
    id: 8, model: 'EFL-LAND-3000', name: 'EAGLE LAND 3000', tagline: 'Landscape Spotlight',
    category: 'residential', lumens: 3000, cct: '2700K', runtime: '6h', ip: 'IP67',
    led: 'CREE XHP50.3', beam: '180m', weight: '1.8kg', dimensions: '200×150×100mm',
    image: '/product-4.png',
    features: ['Warm 2700K output', 'Dusk-to-dawn sensor', 'App control', 'RGB accent'],
    applications: ['Landscape Lighting', 'Architectural Accent', 'Garden Design'],
    description: 'A professional landscape spotlight with warm 2700K output and smart home integration. Dusk-to-dawn sensor for automated operation.',
  },
  {
    id: 9, model: 'EFL-WORK-3000', name: 'EAGLE WORK 3000', tagline: 'Portable Work Light',
    category: 'industrial', lumens: 3000, cct: '4000K', runtime: '5h', ip: 'IP65',
    led: 'Samsung LH351D ×4', beam: '80m', weight: '1.5kg', dimensions: '180×140×85mm',
    image: '/product-1.png',
    features: ['Magnetic base', 'Telescoping pole mount', 'USB power bank', 'Diffuser included'],
    applications: ['Workshops', 'Maintenance Bays', 'Temporary Lighting'],
    description: 'A versatile portable work light with magnetic base and power bank functionality. Perfect for workshops and maintenance operations.',
  },
  {
    id: 10, model: 'EFL-CAMP-600', name: 'EAGLE CAMP', tagline: 'Camping Lantern',
    category: 'outdoor', lumens: 600, cct: '2700K', runtime: '24h', ip: 'IP66',
    led: 'Nichia 519A ×4', beam: '30m', weight: '320g', dimensions: '95×95×140mm',
    image: '/product-2.png',
    features: ['360° omnidirectional', 'Mosquito repellent mode', 'USB rechargeable', 'Hang hook'],
    applications: ['Camping', 'Backyard Events', 'Emergency Preparedness'],
    description: 'A warm and inviting camping lantern with 360-degree omnidirectional output. Mosquito-repellent frequency mode for comfortable outdoor evenings.',
  },
  {
    id: 11, model: 'EFL-SEC-1500', name: 'EAGLE SEC', tagline: 'Security Floodlight',
    category: 'residential', lumens: 1500, cct: '4000K', runtime: 'N/A', ip: 'IP66',
    led: 'CREE XHP50.3 ×2', beam: '50m', weight: '2.1kg', dimensions: '240×180×90mm',
    image: '/product-3.png',
    features: ['PIR motion sensor', '110dB alarm', 'WiFi connected', 'Solar panel option'],
    applications: ['Perimeter Security', 'Driveway Lighting', 'Property Protection'],
    description: 'A smart security floodlight with motion detection and integrated alarm. WiFi connectivity for remote monitoring and control.',
  },
  {
    id: 12, model: 'EFL-TAC-2500', name: 'EAGLE TAC HL', tagline: 'Tactical Helmet Light',
    category: 'tactical', lumens: 2500, cct: '5700K', runtime: '3.5h', ip: 'IP68',
    led: 'CREE XHP70.3', beam: '200m', weight: '145g', dimensions: '78×42×35mm',
    image: '/product-4.png',
    features: ['Helmet rail compatible', 'NVG dovetail mount', 'IR strobe', 'Battery level indicator'],
    applications: ['Military Operations', 'SWAT Teams', 'Airsoft/Milsim'],
    description: 'A high-output tactical helmet light with NVG mount compatibility and IR strobe for team identification in low-light operations.',
  },
]

/* ─── Easing ─── */
const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number]

/* ─── Filter Options ─── */
const SCENARIOS: Product['category'][] = ['tactical', 'industrial', 'outdoor', 'residential']

const LUMEN_RANGES = [
  { key: 'all', label: 'products.filter.lumen.all', min: 0, max: Infinity },
  { key: 'low', label: 'products.filter.lumen.low', min: 0, max: 500 },
  { key: 'medium', label: 'products.filter.lumen.medium', min: 500, max: 1500 },
  { key: 'high', label: 'products.filter.lumen.high', min: 1500, max: 3000 },
  { key: 'extreme', label: 'products.filter.lumen.extreme', min: 3000, max: Infinity },
]

const CCT_OPTIONS = [
  { key: 'all', label: 'products.filter.cct.all' },
  { key: '2700', label: 'products.filter.cct.2700' },
  { key: '4000', label: 'products.filter.cct.4000' },
  { key: '5700', label: 'products.filter.cct.5700' },
  { key: 'variable', label: 'products.filter.cct.variable' },
]

const SORT_OPTIONS = [
  { key: 'featured', label: 'products.filter.sort.featured' },
  { key: 'lumenAsc', label: 'products.filter.sort.lumenAsc' },
  { key: 'lumenDesc', label: 'products.filter.sort.lumenDesc' },
  { key: 'newest', label: 'products.filter.sort.newest' },
]

/* ─── Categories ─── */
const CATEGORIES = [
  { key: 'industrial', image: '/cat-industrial.jpg' },
  { key: 'outdoor', image: '/cat-outdoor.jpg' },
  { key: 'tactical', image: '/cat-tactical.jpg' },
  { key: 'residential', image: '/cat-residential.jpg' },
] as const

/* ─── Component ─── */
export default function Products() {
  const { t } = useTranslation()

  /* Filter State */
  const [scenario, setScenario] = useState<string>('all')
  const [lumenRange, setLumenRange] = useState<string>('all')
  const [cct, setCct] = useState<string>('all')
  const [sort, setSort] = useState<string>('featured')
  const [sortOpen, setSortOpen] = useState(false)

  /* Drawer State */
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [activeTab, setActiveTab] = useState<'overview' | 'specs' | 'downloads'>('overview')

  /* ─── Filtering & Sorting ─── */
  const filtered = useMemo(() => {
    let result = [...PRODUCTS]

    if (scenario !== 'all') {
      result = result.filter((p) => p.category === scenario)
    }

    if (lumenRange !== 'all') {
      const range = LUMEN_RANGES.find((r) => r.key === lumenRange)
      if (range) {
        result = result.filter((p) => p.lumens > range.min && p.lumens <= range.max)
      }
    }

    if (cct !== 'all') {
      if (cct === 'variable') {
        result = result.filter((p) => p.cct === 'Variable')
      } else {
        result = result.filter((p) => p.cct.includes(cct))
      }
    }

    switch (sort) {
      case 'lumenAsc':
        result.sort((a, b) => a.lumens - b.lumens)
        break
      case 'lumenDesc':
        result.sort((a, b) => b.lumens - a.lumens)
        break
      case 'newest':
        result.sort((a, b) => b.id - a.id)
        break
    }

    return result
  }, [scenario, lumenRange, cct, sort])

  const activeFilters = useMemo(() => {
    const filters: { key: string; label: string; clear: () => void }[] = []
    if (scenario !== 'all') {
      filters.push({
        key: 'scenario',
        label: t('products.filter.' + scenario) as string,
        clear: () => setScenario('all'),
      })
    }
    if (lumenRange !== 'all') {
      const r = LUMEN_RANGES.find((x) => x.key === lumenRange)
      if (r) filters.push({ key: 'lumen', label: t(r.label) as string, clear: () => setLumenRange('all') })
    }
    if (cct !== 'all') {
      const c = CCT_OPTIONS.find((x) => x.key === cct)
      if (c) filters.push({ key: 'cct', label: t(c.label) as string, clear: () => setCct('all') })
    }
    return filters
  }, [scenario, lumenRange, cct, t])

  const clearAll = useCallback(() => {
    setScenario('all')
    setLumenRange('all')
    setCct('all')
    setSort('featured')
  }, [])

  /* ─── Product Card ─── */
  function ProductCard({ product, index }: { product: Product; index: number }) {
    return (
      <motion.div
        layout
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20, transition: { duration: 0.2 } }}
        transition={{ duration: 0.6, delay: index * 0.08, ease: EASE }}
        onClick={() => { setSelectedProduct(product); setActiveTab('overview') }}
        className="group cursor-pointer bg-[#121214] border border-[#2A2A2D] hover:border-[#FFD275] transition-all duration-400 hover:shadow-[0_8px_32px_rgba(0,0,0,0.4)] hover:-translate-y-0.5"
        style={{ borderRadius: '2px' }}
      >
        {/* Image */}
        <div className="relative aspect-[4/3] bg-[#0A0A0B] overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-contain p-4 group-hover:scale-[1.04] transition-transform duration-500"
            loading="lazy"
          />
          {/* Category Badge */}
          <span className="absolute top-3 left-3 font-mono text-[11px] uppercase tracking-wider text-[#FFD275] bg-[#0A0A0B]/80 px-2 py-1">
            {t('products.filter.' + product.category) as string}
          </span>
        </div>

        {/* Content */}
        <div className="p-5">
          <p className="font-mono text-[12px] text-[#6B6560] mb-1">{product.model}</p>
          <h3 className="font-space font-semibold text-[18px] text-[#F5F0EB] mb-1">{product.name}</h3>
          <p className="font-inter text-[14px] text-[#A09A92] mb-3">{product.tagline}</p>
          <div className="font-mono text-[13px] text-[#A09A92] tabular-nums mb-4">
            {product.lumens.toLocaleString()} lm · {product.beam} · {product.runtime} · {product.ip}
          </div>
          <span className="inline-flex items-center gap-1 font-inter text-[13px] text-[#FFD275] group-hover:gap-2 transition-all duration-300">
            {t('products.card.viewDetails') as string} <ArrowRight size={14} />
          </span>
        </div>
      </motion.div>
    )
  }

  /* ─── Spec Table Row ─── */
  function SpecRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
    return (
      <div className="flex items-center gap-3 py-3 border-b border-[#2A2A2D] last:border-0">
        <span className="text-[#FFD275] w-5 h-5 flex-shrink-0">{icon}</span>
        <span className="font-inter text-[13px] text-[#A09A92] flex-1">{label}</span>
        <span className="font-mono text-[14px] text-[#F5F0EB] tabular-nums">{value}</span>
      </div>
    )
  }

  return (
    <div className="min-h-[100dvh] bg-[#0A0A0B]">
      {/* ═══════════════════ HERO ═══════════════════ */}
      <section className="relative pt-[72px]" style={{ minHeight: '50vh' }}>
        {/* Ambient glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at 50% 50%, rgba(255,210,117,0.03) 0%, transparent 60%)',
          }}
        />
        <div className="relative max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 xl:px-28 flex flex-col justify-center" style={{ minHeight: 'calc(50vh - 72px)' }}>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="font-inter text-[13px] text-[#6B6560] mb-3"
          >
            {t('products.hero.breadcrumb') as string}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
            className="font-space font-bold text-[clamp(40px,4vw,64px)] leading-[1.1] tracking-[-0.02em] text-[#F5F0EB] mb-4"
          >
            {t('products.hero.title') as string}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
            className="font-inter text-[16px] text-[#A09A92] max-w-[600px] mb-6"
          >
            {t('products.hero.subtitle') as string}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
            className="font-mono text-[13px] text-[#6B6560] flex flex-wrap gap-3"
          >
            {['24 Models', '4 Categories', '6 Light Engines', '3 Color Temperatures'].map((s, i) => (
              <span key={i} className="inline-flex items-center gap-3">
                {s} {i < 3 && <span className="text-[#2A2A2D]">·</span>}
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════ FILTER BAR ═══════════════════ */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.4, ease: EASE }}
        className="sticky top-[72px] z-50 bg-[#121214]/95 backdrop-blur-md border-b border-[#2A2A2D]"
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 xl:px-28 py-4">
          {/* Desktop Filters */}
          <div className="flex flex-col lg:flex-row lg:items-center gap-4">
            <div className="flex items-center gap-2 text-[#6B6560]">
              <SlidersHorizontal size={16} />
              <span className="font-inter text-[13px] uppercase tracking-wider">{t('products.filter.scenario') as string}</span>
            </div>

            {/* Scenario Pills */}
            <div className="flex flex-wrap gap-2">
              {['all', ...SCENARIOS].map((s) => (
                <button
                  key={s}
                  onClick={() => setScenario(s)}
                  className={`font-inter text-[13px] px-4 py-1.5 border transition-all duration-300 ${
                    scenario === s
                      ? 'bg-[#FFD275] text-[#0A0A0B] border-[#FFD275]'
                      : 'bg-transparent text-[#A09A92] border-[#2A2A2D] hover:text-[#F5F0EB] hover:border-[#A09A92]'
                  }`}
                  style={{ borderRadius: '2px' }}
                >
                  {t('products.filter.' + s) as string}
                </button>
              ))}
            </div>

            <div className="hidden lg:block w-px h-6 bg-[#2A2A2D] mx-2" />

            {/* Lumen Pills */}
            <div className="flex items-center gap-2">
              <span className="font-inter text-[12px] text-[#6B6560] uppercase">{t('products.filter.lumen') as string}</span>
              <div className="flex flex-wrap gap-2">
                {LUMEN_RANGES.map((r) => (
                  <button
                    key={r.key}
                    onClick={() => setLumenRange(lumenRange === r.key ? 'all' : r.key)}
                    className={`font-inter text-[12px] px-3 py-1 border transition-all duration-300 ${
                      lumenRange === r.key
                        ? 'bg-[#FFD275] text-[#0A0A0B] border-[#FFD275]'
                        : 'bg-transparent text-[#A09A92] border-[#2A2A2D] hover:text-[#F5F0EB]'
                    }`}
                    style={{ borderRadius: '2px' }}
                  >
                    {t(r.label) as string}
                  </button>
                ))}
              </div>
            </div>

            {/* Sort Dropdown */}
            <div className="ml-auto relative">
              <button
                onClick={() => setSortOpen(!sortOpen)}
                className="flex items-center gap-2 font-inter text-[13px] text-[#A09A92] hover:text-[#F5F0EB] transition-colors px-3 py-1.5 border border-[#2A2A2D] hover:border-[#A09A92]"
                style={{ borderRadius: '2px' }}
              >
                {t('products.filter.sort') as string}: {t(SORT_OPTIONS.find((s) => s.key === sort)?.label || '') as string}
                <ChevronDown size={14} className={`transition-transform duration-300 ${sortOpen ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {sortOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 top-full mt-1 bg-[#1A1A1D] border border-[#2A2A2D] z-50 min-w-[180px]"
                    style={{ borderRadius: '2px' }}
                  >
                    {SORT_OPTIONS.map((s) => (
                      <button
                        key={s.key}
                        onClick={() => { setSort(s.key); setSortOpen(false) }}
                        className={`block w-full text-left font-inter text-[13px] px-4 py-2.5 hover:bg-[#FFD275]/10 transition-colors ${
                          sort === s.key ? 'text-[#FFD275]' : 'text-[#A09A92]'
                        }`}
                      >
                        {t(s.label) as string}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* CCT Pills Row */}
          <div className="flex items-center gap-2 mt-3 pt-3 border-t border-[#2A2A2D]/50">
            <span className="font-inter text-[12px] text-[#6B6560] uppercase">{t('products.filter.cct') as string}</span>
            <div className="flex flex-wrap gap-2">
              {CCT_OPTIONS.map((c) => (
                <button
                  key={c.key}
                  onClick={() => setCct(cct === c.key ? 'all' : c.key)}
                  className={`font-inter text-[12px] px-3 py-1 border transition-all duration-300 ${
                    cct === c.key
                      ? 'bg-[#FFD275] text-[#0A0A0B] border-[#FFD275]'
                      : 'bg-transparent text-[#A09A92] border-[#2A2A2D] hover:text-[#F5F0EB]'
                  }`}
                  style={{ borderRadius: '2px' }}
                >
                  {t(c.label) as string}
                </button>
              ))}
            </div>
          </div>

          {/* Active Filter Chips */}
          <AnimatePresence>
            {activeFilters.length > 0 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="flex items-center gap-2 mt-3 pt-3 border-t border-[#2A2A2D]/50 overflow-hidden"
              >
                {activeFilters.map((f) => (
                  <span
                    key={f.key}
                    className="inline-flex items-center gap-1.5 font-inter text-[12px] text-[#FFD275] bg-[#FFD275]/10 border border-[#FFD275]/30 px-3 py-1"
                    style={{ borderRadius: '2px' }}
                  >
                    {f.label}
                    <button onClick={f.clear} className="hover:text-[#E8963A] transition-colors">
                      <X size={12} />
                    </button>
                  </span>
                ))}
                <button
                  onClick={clearAll}
                  className="font-inter text-[12px] text-[#6B6560] hover:text-[#FFD275] transition-colors ml-2 underline"
                >
                  {t('products.filter.clear') as string}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.section>

      {/* ═══════════════════ PRODUCT GRID ═══════════════════ */}
      <section className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 xl:px-28 py-12">
        <AnimatePresence mode="wait">
          {filtered.length > 0 ? (
            <motion.div
              key="grid"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {filtered.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-center py-20"
            >
              <p className="font-space text-[24px] text-[#A09A92] mb-4">{t('products.empty.title') as string}</p>
              <button
                onClick={clearAll}
                className="font-space font-semibold text-[14px] tracking-[0.04em] uppercase bg-[#FFD275] text-[#0A0A0B] px-8 py-3 hover:bg-[#E8963A] transition-all duration-300"
                style={{ borderRadius: '2px' }}
              >
                {t('products.empty.reset') as string}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* ═══════════════════ CATEGORY SHOWCASE ═══════════════════ */}
      <section className="py-24 bg-[#0A0A0B]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 xl:px-28 mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="font-space font-bold text-[clamp(40px,4vw,64px)] leading-[1.1] tracking-[-0.02em] text-[#F5F0EB] mb-4"
          >
            {t('products.categories.title') as string}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
            className="font-inter text-[16px] text-[#A09A92] max-w-[560px]"
          >
            {t('products.categories.description') as string}
          </motion.p>
        </div>

        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 xl:px-28 space-y-6">
          {CATEGORIES.map((cat, i) => (
            <motion.div
              key={cat.key}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: i * 0.15, ease: EASE }}
              className="group relative overflow-hidden cursor-pointer"
              style={{ aspectRatio: '21/9', borderRadius: '2px' }}
            >
              <img
                src={cat.image}
                alt={t('products.categories.' + cat.key + '.title') as string}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-700"
                loading="lazy"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0B]/90 via-[#0A0A0B]/60 to-transparent group-hover:from-[#0A0A0B]/80 group-hover:via-[#0A0A0B]/50 transition-all duration-500" />
              {/* Content */}
              <div className="absolute inset-0 flex items-center p-8 md:p-12">
                <div className="max-w-[400px]">
                  <h3 className="font-space font-bold text-[28px] text-[#F5F0EB] mb-3">
                    {t('products.categories.' + cat.key + '.title') as string}
                  </h3>
                  <p className="font-inter text-[15px] text-[#A09A92] mb-4">
                    {t('products.categories.' + cat.key + '.description') as string}
                  </p>
                  <span className="inline-flex items-center gap-2 font-inter text-[13px] text-[#FFD275] group-hover:gap-3 transition-all duration-300">
                    {t('products.categories.' + cat.key + '.cta') as string} <ArrowRight size={14} />
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══════════════════ COMPARISON TEASER ═══════════════════ */}
      <section className="py-16 bg-[#121214]">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="max-w-[600px] mx-auto px-6 text-center"
        >
          <h3 className="font-space font-bold text-[32px] text-[#F5F0EB] mb-4">
            {t('products.compare.headline') as string}
          </h3>
          <p className="font-inter text-[16px] text-[#A09A92] mb-8">
            {t('products.compare.description') as string}
          </p>
          <button
            className="font-space font-semibold text-[14px] tracking-[0.04em] uppercase border border-[#2A2A2D] text-[#F5F0EB] px-8 py-3 hover:border-[#FFD275] hover:text-[#FFD275] hover:bg-[rgba(255,210,117,0.05)] transition-all duration-300"
            style={{ borderRadius: '2px' }}
          >
            {t('products.compare.ctaButton') as string}
          </button>
        </motion.div>
      </section>

      {/* ═══════════════════ PRODUCT DETAIL DRAWER ═══════════════════ */}
      <AnimatePresence>
        {selectedProduct && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-[#0A0A0B]/80 backdrop-blur-sm z-[150]"
              onClick={() => setSelectedProduct(null)}
            />
            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.5, ease: EASE }}
              className="fixed top-0 right-0 bottom-0 w-full sm:w-[500px] lg:w-[600px] bg-[#121214] border-l border-[#2A2A2D] z-[160] overflow-y-auto"
            >
              {/* Close */}
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 z-10 text-[#A09A92] hover:text-[#F5F0EB] bg-[#0A0A0B]/60 p-2 transition-colors"
                aria-label={t('products.drawer.close') as string}
              >
                <X size={20} />
              </button>

              {/* Product Image */}
              <div className="aspect-[16/10] bg-[#0A0A0B] relative">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-full object-contain p-6"
                />
              </div>

              {/* Product Info */}
              <div className="p-6">
                <p className="font-mono text-[12px] text-[#6B6560] mb-1">{selectedProduct.model}</p>
                <h2 className="font-space font-bold text-[24px] text-[#F5F0EB] mb-1">{selectedProduct.name}</h2>
                <p className="font-inter text-[14px] text-[#A09A92] mb-6">{selectedProduct.tagline}</p>

                {/* Tabs */}
                <div className="flex border-b border-[#2A2A2D] mb-6">
                  {(['overview', 'specs', 'downloads'] as const).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`flex-1 font-inter text-[14px] py-3 border-b-2 transition-all duration-300 ${
                        activeTab === tab
                          ? 'text-[#FFD275] border-[#FFD275]'
                          : 'text-[#6B6560] border-transparent hover:text-[#A09A92]'
                      }`}
                    >
                      {t('products.drawer.tab.' + tab) as string}
                    </button>
                  ))}
                </div>

                {/* Tab Content */}
                <AnimatePresence mode="wait">
                  {activeTab === 'overview' && (
                    <motion.div
                      key="overview"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                    >
                      <p className="font-inter text-[15px] text-[#A09A92] leading-relaxed mb-6">
                        {selectedProduct.description}
                      </p>
                      <h4 className="font-space font-semibold text-[16px] text-[#F5F0EB] mb-3">
                        {t('products.drawer.overview.features') as string}
                      </h4>
                      <ul className="space-y-2 mb-6">
                        {selectedProduct.features.map((f, i) => (
                          <li key={i} className="flex items-start gap-2 font-inter text-[14px] text-[#A09A92]">
                            <span className="text-[#FFD275] mt-1">•</span>
                            {f}
                          </li>
                        ))}
                      </ul>
                      <h4 className="font-space font-semibold text-[16px] text-[#F5F0EB] mb-3">
                        {t('products.drawer.overview.applications') as string}
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedProduct.applications.map((a, i) => (
                          <span
                            key={i}
                            className="font-inter text-[12px] text-[#FFD275] bg-[#FFD275]/10 border border-[#FFD275]/30 px-3 py-1"
                            style={{ borderRadius: '2px' }}
                          >
                            {a}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'specs' && (
                    <motion.div
                      key="specs"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                    >
                      <SpecRow
                        icon={<FileText size={18} />}
                        label={t('products.drawer.specs.model') as string}
                        value={selectedProduct.model}
                      />
                      <SpecRow
                        icon={<span className="font-mono text-[12px]">lm</span>}
                        label={t('products.drawer.specs.lumens') as string}
                        value={selectedProduct.lumens.toLocaleString() + ' lm'}
                      />
                      <SpecRow
                        icon={<span className="font-mono text-[12px]">LED</span>}
                        label={t('products.drawer.specs.led') as string}
                        value={selectedProduct.led}
                      />
                      <SpecRow
                        icon={<span className="font-mono text-[12px]">K</span>}
                        label={t('products.drawer.specs.cct') as string}
                        value={selectedProduct.cct}
                      />
                      <SpecRow
                        icon={<span className="font-mono text-[12px]">⏱</span>}
                        label={t('products.drawer.specs.runtime') as string}
                        value={selectedProduct.runtime}
                      />
                      <SpecRow
                        icon={<span className="font-mono text-[12px]">↗</span>}
                        label={t('products.drawer.specs.beam') as string}
                        value={selectedProduct.beam}
                      />
                      <SpecRow
                        icon={<span className="font-mono text-[12px]">IP</span>}
                        label={t('products.drawer.specs.ip') as string}
                        value={selectedProduct.ip}
                      />
                      <SpecRow
                        icon={<span className="font-mono text-[12px]">g</span>}
                        label={t('products.drawer.specs.weight') as string}
                        value={selectedProduct.weight}
                      />
                      <SpecRow
                        icon={<span className="font-mono text-[12px]">mm</span>}
                        label={t('products.drawer.specs.dimensions') as string}
                        value={selectedProduct.dimensions}
                      />
                    </motion.div>
                  )}

                  {activeTab === 'downloads' && (
                    <motion.div
                      key="downloads"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-3"
                    >
                      {[
                        { key: 'datasheet', icon: <FileText size={20} />, size: '2.4 MB' },
                        { key: 'ies', icon: <Download size={20} />, size: '156 KB' },
                        { key: 'manual', icon: <BookOpen size={20} />, size: '4.1 MB' },
                      ].map((doc) => (
                        <a
                          key={doc.key}
                          href="#"
                          className="flex items-center gap-4 p-4 bg-[#0A0A0B] border border-[#2A2A2D] hover:border-[#FFD275] hover:bg-[#FFD275]/5 transition-all duration-300 group"
                          style={{ borderRadius: '2px' }}
                          onClick={(e) => e.preventDefault()}
                        >
                          <span className="text-[#6D7B8D] group-hover:text-[#FFD275] transition-colors">{doc.icon}</span>
                          <div className="flex-1">
                            <p className="font-inter text-[14px] text-[#F5F0EB]">
                              {t('products.drawer.downloads.' + doc.key) as string}
                            </p>
                            <p className="font-mono text-[12px] text-[#6B6560]">{doc.size}</p>
                          </div>
                          <Download size={16} className="text-[#6B6560] group-hover:text-[#FFD275] transition-colors" />
                        </a>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Drawer CTAs */}
                <div className="mt-8 pt-6 border-t border-[#2A2A2D] flex flex-col sm:flex-row gap-3">
                  <button
                    className="flex-1 font-space font-semibold text-[14px] tracking-[0.04em] uppercase bg-[#FFD275] text-[#0A0A0B] px-6 py-3.5 hover:bg-[#E8963A] hover:scale-[1.02] hover:shadow-[0_0_24px_rgba(255,210,117,0.3)] active:scale-[0.98] transition-all duration-300"
                    style={{ borderRadius: '2px' }}
                  >
                    {t('products.drawer.cta.sample') as string}
                  </button>
                  <button
                    className="flex-1 font-space font-semibold text-[14px] tracking-[0.04em] uppercase border border-[#2A2A2D] text-[#F5F0EB] px-6 py-3.5 hover:border-[#FFD275] hover:text-[#FFD275] hover:bg-[rgba(255,210,117,0.05)] active:scale-[0.98] transition-all duration-300"
                    style={{ borderRadius: '2px' }}
                  >
                    {t('products.drawer.cta.project') as string}
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
