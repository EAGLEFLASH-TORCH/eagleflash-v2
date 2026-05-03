import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { motion, useInView, animate } from 'framer-motion'
import { ChevronDown, ArrowRight, ArrowUpRight } from 'lucide-react'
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

/* ─── Count-up animation hook ─── */
function useCountUp(target: number, duration = 2000, suffix = '') {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [display, setDisplay] = useState('0')

  useEffect(() => {
    if (!isInView) return
    const controls = animate(0, target, {
      duration: duration / 1000,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      onUpdate: (v) => {
        if (target >= 1000) {
          setDisplay(Math.floor(v).toLocaleString() + suffix)
        } else {
          setDisplay(Math.floor(v).toString() + suffix)
        }
      },
    })
    return () => controls.stop()
  }, [isInView, target, duration, suffix])

  return { ref, display }
}

/* ─── Section 1: Hero ─── */
function HeroSection() {
  const { t, lang } = useTranslation()

  const isChinese = lang === 'zh'
  const title = isChinese ? t('home.hero.title') : t('home.hero.title')
  const subtitle = isChinese
    ? t('home.hero.subtitle')
    : t('home.hero.subtitle')

  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-[1]">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="/hero-fallback.jpg"
          className="w-full h-full object-cover"
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(180deg, rgba(10,10,11,0.2) 0%, rgba(10,10,11,0.5) 50%, rgba(10,10,11,0.85) 100%)',
          }}
        />
      </div>

      {/* Ambient Glow */}
      <div className="absolute inset-0 z-[2] flex items-center justify-center pointer-events-none">
        <div
          className="w-[800px] h-[800px] rounded-full animate-glow-pulse"
          style={{
            background: 'radial-gradient(circle, rgba(255,210,117,0.06) 0%, transparent 60%)',
          }}
        />
      </div>

      {/* Decorative Light Ray Lines */}
      <div className="absolute inset-0 z-[2] pointer-events-none overflow-hidden">
        <div
          className="absolute top-[-20%] left-[-10%] w-[140%] h-[1px] bg-[#FFD275] opacity-[0.06] animate-ray-drift"
          style={{ transform: 'rotate(-25deg)' }}
        />
        <div
          className="absolute top-[10%] left-[-10%] w-[140%] h-[1px] bg-[#FFD275] opacity-[0.05] animate-ray-drift"
          style={{ transform: 'rotate(-20deg)', animationDelay: '3s' }}
        />
        <div
          className="absolute top-[40%] left-[-10%] w-[140%] h-[1px] bg-[#FFD275] opacity-[0.04] animate-ray-drift"
          style={{ transform: 'rotate(-30deg)', animationDelay: '6s' }}
        />
        <div
          className="absolute top-[60%] left-[-10%] w-[140%] h-[1px] bg-[#FFD275] opacity-[0.05] animate-ray-drift"
          style={{ transform: 'rotate(-15deg)', animationDelay: '9s' }}
        />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 text-center px-6 max-w-[800px] mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          className="font-space font-medium text-[13px] tracking-[0.15em] text-[#A09A92] uppercase mb-6"
        >
          {t('home.hero.overline') as string}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          className="font-space font-bold text-[clamp(56px,6vw,96px)] leading-[1.05] tracking-[-0.03em] text-[#F5F0EB] mb-6"
          style={{ textShadow: '0 0 60px rgba(255,210,117,0.12)' }}
        >
          {title as string}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.2, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          className="font-inter text-[18px] text-[#A09A92] max-w-[560px] mx-auto mb-10 leading-relaxed"
        >
          {subtitle as string}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#products"
            className="font-space font-semibold text-[14px] tracking-[0.04em] uppercase bg-[#FFD275] text-[#0A0A0B] px-8 py-4 hover:bg-[#E8963A] hover:scale-[1.02] hover:shadow-[0_0_24px_rgba(255,210,117,0.3)] active:scale-[0.98] transition-all duration-300"
          >
            {t('home.hero.cta.products') as string} &rarr;
          </a>
          <Link
            to="/inquiry"
            className="font-inter text-[14px] text-[#F5F0EB] hover:text-[#FFD275] transition-colors duration-300 group inline-flex items-center gap-2"
          >
            <span className="relative">
              {t('home.hero.cta.inquiry') as string}
              <span className="absolute -bottom-1 left-0 w-full h-[1px] bg-[#F5F0EB] group-hover:bg-[#FFD275] transition-colors duration-300" />
            </span>
          </Link>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.4, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="font-inter text-[13px] text-[#6B6560]">{t('home.hero.scroll') as string}</span>
        <ChevronDown size={18} className="text-[#6B6560] animate-bounce-subtle" />
      </motion.div>
    </section>
  )
}

/* ─── Section 2: Brand Statement ─── */
function BrandStatementSection() {
  const { t } = useTranslation()
  const lineRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(lineRef, { once: true, margin: '-20%' })

  return (
    <section className="relative min-h-[60vh] flex items-center justify-center bg-[#0A0A0B] overflow-hidden">
      {/* Noise texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 text-center px-6 max-w-[900px] mx-auto py-24">
        <div ref={lineRef} className="flex justify-center mb-8">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
            className="w-[60px] h-[1px] bg-[#FFD275] origin-center"
          />
        </div>

        <Reveal delay={0.2}>
          <p className="font-editorial italic text-[clamp(24px,3vw,32px)] text-[#F5F0EB] leading-[1.4] max-w-[800px] mx-auto mb-6">
            {t('home.brand.quote') as string}
          </p>
        </Reveal>

        <Reveal delay={0.5}>
          <p className="font-inter text-[14px] text-[#6B6560]">
            {t('home.brand.attribution') as string}
          </p>
        </Reveal>
      </div>
    </section>
  )
}

/* ─── Section 3: Product Showcase ─── */
function useProductsData() {
  const { t } = useTranslation()
  return [
    { image: '/product-1.png', category: t('home.products.category.tactical') as string, name: 'EAGLE X1', spec: t('home.products.spec.x1') as string, alt: t('home.products.alt.x1') as string },
    { image: '/product-2.png', category: t('home.products.category.industrial') as string, name: 'EAGLE PRO HL', spec: t('home.products.spec.pro_hl') as string, alt: t('home.products.alt.pro_hl') as string },
    { image: '/product-3.png', category: t('home.products.category.edc') as string, name: 'EAGLE LITE', spec: t('home.products.spec.lite') as string, alt: t('home.products.alt.lite') as string },
    { image: '/product-4.png', category: t('home.products.category.flood') as string, name: 'EAGLE BEAM 200', spec: t('home.products.spec.beam200') as string, alt: t('home.products.alt.beam200') as string },
  ]
}

function ProductCard({ product, index }: { product: ReturnType<typeof useProductsData>[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
      className="group cursor-pointer"
    >
      <div className="bg-[#121214] border border-[#2A2A2D] hover:border-[#FFD275] hover:shadow-[0_8px_32px_rgba(0,0,0,0.4)] hover:-translate-y-1 transition-all duration-[400ms]"
        style={{ transitionTimingFunction: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)' }}
      >
        {/* Image area */}
        <div className="aspect-[4/5] bg-[#121214] overflow-hidden relative">
          <img
            src={product.image}
            alt={product.alt}
            className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-[400ms]"
            style={{ transitionTimingFunction: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)' }}
          />
        </div>
        {/* Content */}
        <div className="p-6">
          <p className="font-mono text-[12px] text-[#FFD275] tracking-wide mb-2">{product.category}</p>
          <h3 className="font-space font-semibold text-[18px] text-[#F5F0EB] mb-2">{product.name}</h3>
          <p className="font-mono text-[13px] text-[#A09A92]">{product.spec}</p>
        </div>
      </div>
    </motion.div>
  )
}

function ProductShowcaseSection() {
  const { t } = useTranslation()
  const products = useProductsData()

  return (
    <section id="products" className="bg-[#0A0A0B] py-32">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 xl:px-28">
        <Reveal>
          <p className="font-mono text-[13px] text-[#A09A92] tracking-[0.1em] mb-4">{t('home.products.overline') as string}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-space font-bold text-[clamp(40px,4vw,64px)] leading-[1.1] tracking-[-0.02em] text-[#F5F0EB] mb-4">
            {t('home.products.title') as string}
          </h2>
        </Reveal>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <Reveal delay={0.2}>
            <p className="font-inter text-[16px] text-[#A09A92] max-w-[640px] leading-relaxed">
              {t('home.products.description') as string}
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <Link
              to="/products"
              className="font-inter text-[14px] text-[#F5F0EB] hover:text-[#FFD275] transition-colors duration-300 inline-flex items-center gap-2 group shrink-0"
            >
              {t('home.products.cta') as string}
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, i) => (
            <ProductCard key={product.name} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Section 4: Optical Technology ─── */
function OpticalTechSection() {
  const { t } = useTranslation()

  const features = [
    t('home.tech.feature1') as string,
    t('home.tech.feature2') as string,
    t('home.tech.feature3') as string,
  ]

  return (
    <section className="bg-[#121214] min-h-[80vh] py-24">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 xl:px-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Content */}
          <div>
            <Reveal>
              <p className="font-mono text-[13px] text-[#A09A92] tracking-wide mb-4">{t('home.tech.overline') as string}</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-space font-bold text-[clamp(40px,4vw,64px)] leading-[1.1] tracking-[-0.02em] text-[#F5F0EB] mb-6">
                {t('home.tech.title') as string}
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="font-inter text-[16px] text-[#A09A92] leading-[1.7] mb-8">
                {t('home.tech.description') as string}
              </p>
            </Reveal>

            <div className="space-y-4 mb-8">
              {features.map((item, i) => (
                <Reveal key={i} delay={0.3 + i * 0.1}>
                  <div className="border-l-2 border-[#FFD275] pl-4">
                    <p className="font-inter text-[15px] text-[#F5F0EB]">{item}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.6}>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 font-space font-semibold text-[14px] tracking-[0.04em] uppercase border border-[#2A2A2D] text-[#F5F0EB] px-6 py-3 hover:border-[#FFD275] hover:text-[#FFD275] hover:bg-[rgba(255,210,117,0.05)] transition-all duration-300"
              >
                {t('home.tech.cta') as string}
                <ArrowRight size={16} />
              </Link>
            </Reveal>
          </div>

          {/* Right: Image Stack */}
          <div className="relative h-[500px] lg:h-[600px]">
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
              className="absolute top-0 left-0 w-[70%] z-30 border-2 border-[#2A2A2D] hover:z-40 hover:scale-[1.02] transition-all duration-500"
              style={{ transform: 'rotate(-2deg)' }}
            >
              <img src="/tech-optical.jpg" alt={t('home.tech.alt.optical') as string} className="w-full h-auto" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.9, delay: 0.45, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
              className="absolute top-[40px] right-0 w-[70%] z-20 border-2 border-[#2A2A2D] hover:z-40 hover:scale-[1.02] transition-all duration-500"
            >
              <img src="/tech-thermal.jpg" alt={t('home.tech.alt.thermal') as string} className="w-full h-auto" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.9, delay: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
              className="absolute top-[80px] right-[40px] w-[70%] z-10 border-2 border-[#2A2A2D] hover:z-40 hover:scale-[1.02] transition-all duration-500"
              style={{ transform: 'rotate(2deg)' }}
            >
              <img src="/tech-driver.jpg" alt={t('home.tech.alt.driver') as string} className="w-full h-auto" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── Section 5: Scene Solutions ─── */
function useScenesData() {
  const { t } = useTranslation()
  return [
    { image: '/scene-industrial.jpg', title: t('home.scenes.industrial.title') as string, subtitle: t('home.scenes.industrial.subtitle') as string },
    { image: '/scene-outdoor.jpg', title: t('home.scenes.outdoor.title') as string, subtitle: t('home.scenes.outdoor.subtitle') as string },
    { image: '/scene-tactical.jpg', title: t('home.scenes.tactical.title') as string, subtitle: t('home.scenes.tactical.subtitle') as string },
    { image: '/scene-residential.jpg', title: t('home.scenes.residential.title') as string, subtitle: t('home.scenes.residential.subtitle') as string },
  ]
}

function SceneCard({ scene, index }: { scene: ReturnType<typeof useScenesData>[0]; index: number }) {
  const { t } = useTranslation()
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
      className="group relative overflow-hidden cursor-pointer aspect-[3/4] sm:aspect-[4/5]"
    >
      <img
        src={scene.image}
        alt={scene.title}
        className="absolute inset-0 w-full h-full object-cover brightness-[0.6] group-hover:brightness-[0.8] transition-all duration-[400ms]"
        style={{ transitionTimingFunction: 'cubic-bezier(0.25, 1, 0.5, 1)' }}
      />
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(to bottom, transparent 0%, rgba(10,10,11,0.9) 100%)' }}
      />
      <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8 group-hover:-translate-y-3 transition-transform duration-[400ms]"
        style={{ transitionTimingFunction: 'cubic-bezier(0.25, 1, 0.5, 1)' }}
      >
        <h3 className="font-space font-semibold text-[22px] text-[#F5F0EB] mb-2">{scene.title}</h3>
        <p className="font-inter text-[14px] text-[#A09A92] mb-3">{scene.subtitle}</p>
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="font-inter text-[13px] text-[#FFD275]">{t('home.scenes.explore') as string}</span>
          <ArrowUpRight size={14} className="text-[#FFD275]" />
        </div>
      </div>
    </motion.div>
  )
}

function SceneSolutionsSection() {
  const { t } = useTranslation()
  const scenes = useScenesData()

  return (
    <section className="bg-[#0A0A0B] py-32">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 xl:px-28">
        <Reveal>
          <p className="font-mono text-[13px] text-[#A09A92] tracking-wide mb-4">{t('home.scenes.overline') as string}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-space font-bold text-[clamp(40px,4vw,64px)] leading-[1.1] tracking-[-0.02em] text-[#F5F0EB] mb-4">
            {t('home.scenes.title') as string}
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="font-inter text-[16px] text-[#A09A92] max-w-[640px] leading-relaxed mb-12">
            {t('home.scenes.description') as string}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {scenes.map((scene, i) => (
            <SceneCard key={scene.title} scene={scene} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Section 6: Performance Metrics ─── */
function useMetricsData() {
  const { t } = useTranslation()
  return [
    { value: 3200, display: t('home.metrics.lumens.value') as string, label: t('home.metrics.lumens.label') as string },
    { value: 68, display: t('home.metrics.ip.value') as string, label: t('home.metrics.ip.label') as string },
    { value: 40, display: t('home.metrics.temp.value') as string, label: t('home.metrics.temp.label') as string },
    { value: 50000, display: t('home.metrics.lifetime.value') as string, label: t('home.metrics.lifetime.label') as string },
  ]
}

function MetricCard({ metric, index }: { metric: ReturnType<typeof useMetricsData>[0]; index: number }) {
  const { ref } = useCountUp(metric.value === 68 ? 68 : metric.value, 2000, '')

  return (
    <div className="flex items-center">
      <div className="flex-1 text-center py-8">
        <span
          ref={ref}
          className="font-space font-bold text-[clamp(32px,4vw,48px)] text-[#FFD275] tabular-nums block mb-2"
        >
          {metric.display}
        </span>
        <p className="font-inter text-[14px] text-[#A09A92]">{metric.label}</p>
      </div>
      {index < 3 && (
        <div className="hidden md:block w-[1px] h-[60%] bg-[#2A2A2D]" />
      )}
    </div>
  )
}

function PerformanceMetricsSection() {
  const metrics = useMetricsData()

  return (
    <section className="bg-[#121214] border-y border-[#2A2A2D] py-16">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 xl:px-28">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric, i) => (
            <MetricCard key={metric.label} metric={metric} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Section 7: Case Study Teaser ─── */
function CaseStudySection() {
  const { t } = useTranslation()
  const imageRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(imageRef, { once: true, margin: '-80px' })

  const stats = [
    { label: t('home.case.stat.energy') as string, value: t('home.case.stat.energy.value') as string },
    { label: t('home.case.stat.coverage') as string, value: t('home.case.stat.coverage.value') as string },
    { label: t('home.case.stat.maintenance') as string, value: t('home.case.stat.maintenance.value') as string },
  ]

  return (
    <section className="bg-[#0A0A0B] py-32">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 xl:px-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Image with clip-path reveal */}
          <div ref={imageRef} className="overflow-hidden">
            <motion.div
              initial={{ clipPath: 'inset(0 100% 0 0)' }}
              animate={isInView ? { clipPath: 'inset(0 0% 0 0)' } : {}}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
            >
              <img
                src="/case-petrochemical.jpg"
                alt={t('home.case.alt') as string}
                className="w-full aspect-[16/10] object-cover"
              />
            </motion.div>
          </div>

          {/* Right: Content */}
          <div>
            <Reveal>
              <p className="font-mono text-[13px] text-[#FFD275] tracking-wide mb-4">{t('home.case.overline') as string}</p>
            </Reveal>
            <Reveal delay={0.12}>
              <h2 className="font-space font-bold text-[36px] leading-[1.2] tracking-[-0.02em] text-[#F5F0EB] mb-4">
                {t('home.case.title') as string}
              </h2>
            </Reveal>
            <Reveal delay={0.24}>
              <p className="font-inter text-[14px] text-[#6B6560] mb-4">{t('home.case.meta') as string}</p>
            </Reveal>
            <Reveal delay={0.36}>
              <p className="font-inter text-[16px] text-[#A09A92] leading-[1.7] mb-6">
                {t('home.case.description') as string}
              </p>
            </Reveal>

            <Reveal delay={0.48}>
              <div className="flex flex-wrap gap-3 mb-8">
                {stats.map((item) => (
                  <div
                    key={item.label}
                    className="bg-[#121214] border border-[#2A2A2D] px-4 py-2"
                  >
                    <span className="font-inter text-[13px] text-[#F5F0EB]">{item.label} </span>
                    <span className="font-mono text-[13px] text-[#FFD275]">{item.value}</span>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.6}>
              <Link
                to="/cases"
                className="font-inter text-[14px] text-[#F5F0EB] hover:text-[#FFD275] transition-colors duration-300 inline-flex items-center gap-2 group"
              >
                {t('home.case.cta') as string}
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── Section 8: Trust Bar ─── */
function TrustBarSection() {
  const { t } = useTranslation()

  const certifications = [
    { image: '/cert-red-dot.png', alt: t('home.cert.alt.red_dot') as string },
    { image: '/cert-if-design.png', alt: t('home.cert.alt.if_design') as string },
    { image: '/cert-iso.png', alt: t('home.cert.alt.iso') as string },
  ]

  return (
    <section className="bg-[#121214] py-12">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 xl:px-28 text-center">
        <Reveal>
          <p className="font-mono text-[12px] text-[#6B6560] tracking-[0.1em] mb-8">{t('home.cert.overline') as string}</p>
        </Reveal>

        <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-12 mb-6">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.alt}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.5 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ opacity: 1, filter: 'grayscale(0)' }}
              className="grayscale opacity-50 hover:opacity-100 hover:grayscale-0 transition-all duration-300"
            >
              <img src={cert.image} alt={cert.alt} className="h-12 w-auto object-contain" />
            </motion.div>
          ))}
        </div>

        <Reveal>
          <p className="font-inter text-[13px] text-[#6B6560]">
            {t('home.cert.list') as string}
          </p>
        </Reveal>
      </div>
    </section>
  )
}

/* ─── Section 9: Final CTA ─── */
function FinalCTASection() {
  const { t } = useTranslation()

  return (
    <section className="relative bg-[#0A0A0B] py-32 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div
          className="w-[1200px] h-[1200px] rounded-full animate-glow-pulse"
          style={{
            background: 'radial-gradient(circle, rgba(255,210,117,0.04) 0%, transparent 60%)',
            animationDuration: '10s',
          }}
        />
      </div>

      {/* Decorative rays */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-[20%] left-[-10%] w-[140%] h-[1px] bg-[#FFD275] opacity-[0.04] animate-ray-drift"
          style={{ transform: 'rotate(-20deg)', animationDelay: '2s' }}
        />
        <div
          className="absolute top-[50%] left-[-10%] w-[140%] h-[1px] bg-[#FFD275] opacity-[0.03] animate-ray-drift"
          style={{ transform: 'rotate(-15deg)', animationDelay: '7s' }}
        />
      </div>

      <div className="relative z-10 text-center px-6 max-w-[700px] mx-auto">
        <Reveal>
          <h2 className="font-space font-bold text-[clamp(40px,4vw,64px)] leading-[1.1] tracking-[-0.02em] text-[#F5F0EB] mb-6"
            style={{ textShadow: '0 0 40px rgba(255,210,117,0.15)' }}
          >
            {t('home.cta.title') as string}
          </h2>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="font-inter text-[16px] text-[#A09A92] max-w-[560px] mx-auto mb-10 leading-relaxed">
            {t('home.cta.description') as string}
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/inquiry"
              className="font-space font-semibold text-[14px] tracking-[0.04em] uppercase bg-[#FFD275] text-[#0A0A0B] px-8 py-4 hover:bg-[#E8963A] hover:scale-[1.02] hover:shadow-[0_0_24px_rgba(255,210,117,0.3)] active:scale-[0.98] transition-all duration-300"
            >
              {t('home.cta.primary') as string}
            </Link>
            <Link
              to="/contact"
              className="font-inter text-[14px] text-[#F5F0EB] hover:text-[#FFD275] transition-colors duration-300 inline-flex items-center gap-2 group"
            >
              <span className="relative">
                {t('home.cta.secondary') as string}
                <span className="absolute -bottom-1 left-0 w-full h-[1px] bg-[#F5F0EB] group-hover:bg-[#FFD275] transition-colors duration-300" />
              </span>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ─── Home Page ─── */
export default function Home() {
  return (
    <div className="relative">
      <HeroSection />
      <BrandStatementSection />
      <ProductShowcaseSection />
      <OpticalTechSection />
      <SceneSolutionsSection />
      <PerformanceMetricsSection />
      <CaseStudySection />
      <TrustBarSection />
      <FinalCTASection />
    </div>
  )
}
