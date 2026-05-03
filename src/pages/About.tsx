import { useRef } from 'react'
import { Link } from 'react-router'
import { motion, useInView } from 'framer-motion'
import {
  ArrowRight,
  GlassWater,
  Cpu,
  Factory,
  FlaskConical,
  Award,
  Mail,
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

/* ─── Team member card ─── */
function TeamCard({
  nameKey,
  roleKey,
  focusKey,
  t,
  delay = 0,
}: {
  nameKey: string
  roleKey: string
  focusKey: string
  t: (key: string) => string | Record<string, string>
  delay?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
      className="bg-[#0A0A0B] border border-[#2A2A2D] rounded-lg p-6 hover:border-[#FFD275] hover:-translate-y-0.5 transition-all duration-300"
    >
      {/* Avatar placeholder */}
      <div className="w-16 h-16 bg-[#2A2A2D] rounded-lg flex items-center justify-center mb-4">
        <span className="font-space font-bold text-[20px] text-[#FFD275]">
          {(t(nameKey) as string).charAt(0)}
        </span>
      </div>
      <h4 className="font-space font-semibold text-[16px] text-[#F5F0EB] mb-1">{t(nameKey) as string}</h4>
      <p className="font-inter text-[13px] text-[#FFD275] mb-2">{t(roleKey) as string}</p>
      <p className="font-inter text-[13px] text-[#A09A92] leading-relaxed">{t(focusKey) as string}</p>
    </motion.div>
  )
}

/* ─── Certification card ─── */
function CertCard({
  titleKey,
  descKey,
  t,
  delay = 0,
}: {
  titleKey: string
  descKey: string
  t: (key: string) => string | Record<string, string>
  delay?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
      className="bg-[#121214] border border-[#2A2A2D] rounded-lg p-8 text-center hover:border-[#FFD275] transition-colors duration-300"
    >
      <div className="w-16 h-16 mx-auto mb-4 bg-[#2A2A2D] rounded-full flex items-center justify-center">
        <Award className="w-8 h-8 text-[#FFD275]" />
      </div>
      <h4 className="font-space font-semibold text-[15px] text-[#F5F0EB] mb-2">{t(titleKey) as string}</h4>
      <p className="font-inter text-[13px] text-[#A09A92] leading-relaxed">{t(descKey) as string}</p>
    </motion.div>
  )
}

export default function About() {
  const { t } = useTranslation()

  return (
    <div className="min-h-[100dvh] pt-[72px] bg-[#0A0A0B]">
      {/* ═══════ Section 1: Hero ═══════ */}
      <section className="relative min-h-[50vh] flex items-center bg-[#0A0A0B] overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0B] via-[#0A0A0B]/95 to-[#121214]" />
        <div className="relative max-w-[1280px] mx-auto px-6 md:px-10 py-20 md:py-28">
          <div className="max-w-[560px]">
            <Reveal>
              <p className="font-mono text-[13px] text-[#A09A92] mb-4">{t('about.breadcrumb') as string}</p>
            </Reveal>
            <Reveal delay={0.15}>
              <h1 className="font-space font-bold text-[36px] md:text-[44px] text-[#F5F0EB] leading-tight mb-6 whitespace-pre-line">
                {t('about.hero.headline') as string}
              </h1>
            </Reveal>
            <Reveal delay={0.3}>
              <p className="font-inter text-[16px] text-[#A09A92] leading-relaxed mb-8">
                {t('about.hero.subtitle') as string}
              </p>
            </Reveal>
            <Reveal delay={0.45}>
              <button
                onClick={() => document.getElementById('team-section')?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#F5F0EB]/30 text-[#F5F0EB] font-inter text-[14px] rounded-lg hover:border-[#F5F0EB] hover:bg-[#F5F0EB]/5 transition-colors"
              >
                {t('about.hero.cta') as string}
                <ArrowRight className="w-4 h-4" />
              </button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ═══════ Section 2: Brand Story + Timeline ═══════ */}
      <section className="bg-[#0A0A0B] py-16 md:py-24">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Left: Story */}
            <div>
              <Reveal>
                <p className="font-mono text-[13px] text-[#A09A92] mb-4 tracking-wider">{t('about.story.label') as string}</p>
              </Reveal>
              <Reveal delay={0.1}>
                <h2 className="font-space font-bold text-[28px] md:text-[36px] text-[#F5F0EB] leading-tight mb-8">
                  {t('about.story.headline') as string}
                </h2>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="font-inter text-[16px] text-[#A09A92] leading-[1.8] mb-5">
                  {t('about.story.p1') as string}
                </p>
              </Reveal>
              <Reveal delay={0.3}>
                <p className="font-inter text-[16px] text-[#A09A92] leading-[1.8] mb-5">
                  {t('about.story.p2') as string}
                </p>
              </Reveal>
              <Reveal delay={0.4}>
                <p className="font-inter text-[16px] text-[#A09A92] leading-[1.8]">
                  {t('about.story.p3') as string}
                </p>
              </Reveal>
            </div>

            {/* Right: Timeline */}
            <div className="lg:pl-8">
              <Reveal>
                <h3 className="font-space font-semibold text-[20px] text-[#F5F0EB] mb-8">{t('about.timeline.title') as string}</h3>
              </Reveal>
              {/* Timeline: 2015 */}
              <Reveal delay={0.1}>
                <div className="flex gap-6 items-start">
                  <div className="flex-shrink-0 w-16">
                    <span className="font-space font-bold text-[18px] text-[#FFD275]">2015</span>
                  </div>
                  <div className="flex-1 pb-8 border-l border-[#2A2A2D] pl-6 relative">
                    <div className="absolute left-0 top-2 w-2 h-2 -translate-x-1/2 rounded-full bg-[#FFD275]" />
                    <h4 className="font-space font-semibold text-[15px] text-[#F5F0EB] mb-1">{t('about.timeline.2015.title') as string}</h4>
                    <p className="font-inter text-[14px] text-[#A09A92]">{t('about.timeline.2015.desc') as string}</p>
                  </div>
                </div>
              </Reveal>
              {/* Timeline: 2018 */}
              <Reveal delay={0.2}>
                <div className="flex gap-6 items-start">
                  <div className="flex-shrink-0 w-16">
                    <span className="font-space font-bold text-[18px] text-[#FFD275]">2018</span>
                  </div>
                  <div className="flex-1 pb-8 border-l border-[#2A2A2D] pl-6 relative">
                    <div className="absolute left-0 top-2 w-2 h-2 -translate-x-1/2 rounded-full bg-[#FFD275]" />
                    <h4 className="font-space font-semibold text-[15px] text-[#F5F0EB] mb-1">{t('about.timeline.2018.title') as string}</h4>
                    <p className="font-inter text-[14px] text-[#A09A92]">{t('about.timeline.2018.desc') as string}</p>
                  </div>
                </div>
              </Reveal>
              {/* Timeline: 2021 */}
              <Reveal delay={0.3}>
                <div className="flex gap-6 items-start">
                  <div className="flex-shrink-0 w-16">
                    <span className="font-space font-bold text-[18px] text-[#FFD275]">2021</span>
                  </div>
                  <div className="flex-1 pb-8 border-l border-[#2A2A2D] pl-6 relative">
                    <div className="absolute left-0 top-2 w-2 h-2 -translate-x-1/2 rounded-full bg-[#FFD275]" />
                    <h4 className="font-space font-semibold text-[15px] text-[#F5F0EB] mb-1">{t('about.timeline.2021.title') as string}</h4>
                    <p className="font-inter text-[14px] text-[#A09A92]">{t('about.timeline.2021.desc') as string}</p>
                  </div>
                </div>
              </Reveal>
              {/* Timeline: 2024 */}
              <Reveal delay={0.4}>
                <div className="flex gap-6 items-start">
                  <div className="flex-shrink-0 w-16">
                    <span className="font-space font-bold text-[18px] text-[#FFD275]">2024</span>
                  </div>
                  <div className="flex-1 pb-8 border-l border-[#2A2A2D] pl-6 relative">
                    <div className="absolute left-0 top-2 w-2 h-2 -translate-x-1/2 rounded-full bg-[#FFD275]" />
                    <h4 className="font-space font-semibold text-[15px] text-[#F5F0EB] mb-1">{t('about.timeline.2024.title') as string}</h4>
                    <p className="font-inter text-[14px] text-[#A09A92]">{t('about.timeline.2024.desc') as string}</p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ Section 3: R&D & Manufacturing ═══════ */}
      <section className="bg-[#121214] py-16 md:py-24">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left: Images */}
            <div className="relative">
              <Reveal>
                <div className="aspect-[4/3] bg-[#1A1A1C] border-2 border-[#2A2A2D] rounded-lg overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-[#1A1A1C] to-[#2A2A2D] flex items-center justify-center">
                    <Factory className="w-16 h-16 text-[#2A2A2D]" />
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.2}>
                <div className="absolute -bottom-8 -right-4 md:right-8 w-[70%] aspect-[4/3] bg-[#1A1A1C] border-2 border-[#2A2A2D] rounded-lg overflow-hidden shadow-2xl">
                  <div className="w-full h-full bg-gradient-to-br from-[#1A1A1C] to-[#2A2A2D] flex items-center justify-center">
                    <FlaskConical className="w-12 h-12 text-[#2A2A2D]" />
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right: Content */}
            <div className="lg:pl-8 pt-12 lg:pt-0">
              <Reveal>
                <p className="font-mono text-[13px] text-[#A09A92] mb-4 tracking-wider">{t('about.rd.label') as string}</p>
              </Reveal>
              <Reveal delay={0.1}>
                <h2 className="font-space font-bold text-[28px] md:text-[36px] text-[#F5F0EB] leading-tight mb-6">
                  {t('about.rd.headline') as string}
                </h2>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="font-inter text-[16px] text-[#A09A92] leading-relaxed mb-8">
                  {t('about.rd.body') as string}
                </p>
              </Reveal>

              {/* Capabilities */}
              <div className="flex gap-4 py-5 border-b border-[#2A2A2D]">
                <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center">
                  <GlassWater className="w-6 h-6 text-[#FFD275]" />
                </div>
                <div>
                  <h4 className="font-space font-medium text-[16px] text-[#F5F0EB] mb-1">{t('about.rd.capability.optical.title') as string}</h4>
                  <p className="font-inter text-[14px] text-[#A09A92] leading-relaxed">{t('about.rd.capability.optical.desc') as string}</p>
                </div>
              </div>
              <div className="flex gap-4 py-5 border-b border-[#2A2A2D]">
                <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center">
                  <Cpu className="w-6 h-6 text-[#FFD275]" />
                </div>
                <div>
                  <h4 className="font-space font-medium text-[16px] text-[#F5F0EB] mb-1">{t('about.rd.capability.electronics.title') as string}</h4>
                  <p className="font-inter text-[14px] text-[#A09A92] leading-relaxed">{t('about.rd.capability.electronics.desc') as string}</p>
                </div>
              </div>
              <div className="flex gap-4 py-5 border-b border-[#2A2A2D]">
                <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center">
                  <Factory className="w-6 h-6 text-[#FFD275]" />
                </div>
                <div>
                  <h4 className="font-space font-medium text-[16px] text-[#F5F0EB] mb-1">{t('about.rd.capability.machining.title') as string}</h4>
                  <p className="font-inter text-[14px] text-[#A09A92] leading-relaxed">{t('about.rd.capability.machining.desc') as string}</p>
                </div>
              </div>
              <div className="flex gap-4 py-5 border-b border-[#2A2A2D] last:border-b-0">
                <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center">
                  <FlaskConical className="w-6 h-6 text-[#FFD275]" />
                </div>
                <div>
                  <h4 className="font-space font-medium text-[16px] text-[#F5F0EB] mb-1">{t('about.rd.capability.testing.title') as string}</h4>
                  <p className="font-inter text-[14px] text-[#A09A92] leading-relaxed">{t('about.rd.capability.testing.desc') as string}</p>
                </div>
              </div>

              <Reveal delay={0.3}>
                <div className="mt-8">
                  <Link
                    to="/products"
                    className="inline-flex items-center gap-2 font-inter text-[14px] text-[#FFD275] hover:underline"
                  >
                    {t('about.rd.cta') as string}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ Section 4: Certifications ═══════ */}
      <section className="bg-[#0A0A0B] py-16 md:py-24">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="text-center mb-12">
            <Reveal>
              <h2 className="font-space font-bold text-[28px] md:text-[36px] text-[#F5F0EB] mb-4">
                {t('about.certifications.headline') as string}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="font-inter text-[16px] text-[#A09A92] max-w-[640px] mx-auto">
                {t('about.certifications.body') as string}
              </p>
            </Reveal>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <CertCard titleKey="about.cert.red_dot" descKey="about.cert.red_dot.desc" t={t} delay={0} />
            <CertCard titleKey="about.cert.if_design" descKey="about.cert.if_design.desc" t={t} delay={0.1} />
            <CertCard titleKey="about.cert.iso" descKey="about.cert.iso.desc" t={t} delay={0.2} />
            <CertCard titleKey="about.cert.atex" descKey="about.cert.atex.desc" t={t} delay={0.3} />
          </div>
        </div>
      </section>

      {/* ═══════ Section 5: Team ═══════ */}
      <section id="team-section" className="bg-[#121214] py-16 md:py-24">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="text-center mb-12">
            <Reveal>
              <h2 className="font-space font-bold text-[28px] md:text-[36px] text-[#F5F0EB] mb-4">
                {t('about.team.headline') as string}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="font-inter text-[16px] text-[#A09A92]">{t('about.team.description') as string}</p>
            </Reveal>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <TeamCard nameKey="about.team.m1.name" roleKey="about.team.m1.role" focusKey="about.team.m1.focus" t={t} delay={0} />
            <TeamCard nameKey="about.team.m2.name" roleKey="about.team.m2.role" focusKey="about.team.m2.focus" t={t} delay={0.08} />
            <TeamCard nameKey="about.team.m3.name" roleKey="about.team.m3.role" focusKey="about.team.m3.focus" t={t} delay={0.16} />
            <TeamCard nameKey="about.team.m4.name" roleKey="about.team.m4.role" focusKey="about.team.m4.focus" t={t} delay={0.24} />
            <TeamCard nameKey="about.team.m5.name" roleKey="about.team.m5.role" focusKey="about.team.m5.focus" t={t} delay={0.32} />
            <TeamCard nameKey="about.team.m6.name" roleKey="about.team.m6.role" focusKey="about.team.m6.focus" t={t} delay={0.4} />
          </div>
        </div>
      </section>

      {/* ═══════ Section 6: Join CTA ═══════ */}
      <section className="bg-[#0A0A0B] py-16 md:py-20">
        <div className="max-w-[800px] mx-auto px-6 md:px-10 text-center">
          <Reveal>
            <h2 className="font-space font-bold text-[28px] md:text-[32px] text-[#F5F0EB] mb-4">
              {t('about.join.headline') as string}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="font-inter text-[16px] text-[#A09A92] mb-8 max-w-[560px] mx-auto">
              {t('about.join.body') as string}
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#FFD275] text-[#0A0A0B] font-inter text-[14px] font-medium rounded-lg hover:bg-[#FFE4A0] transition-colors"
              >
                {t('about.join.primary_cta') as string}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 border border-[#F5F0EB]/30 text-[#F5F0EB] font-inter text-[14px] rounded-lg hover:border-[#F5F0EB] hover:bg-[#F5F0EB]/5 transition-colors"
              >
                <Mail className="w-4 h-4" />
                {t('about.join.secondary_cta') as string}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
