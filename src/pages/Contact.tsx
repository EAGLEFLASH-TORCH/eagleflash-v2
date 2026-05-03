import { useState, useRef } from 'react'
import { useTranslation } from '../i18n/useTranslation'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import {
  Mail,
  Headphones,
  Users,
  MapPin,
  Phone,
  Globe,
  Clock,
  Send,
  CheckCircle,
  Linkedin,
  MessageCircle,
  Youtube,
  ChevronRight,
  Home,
} from 'lucide-react'

/* ─── types ─── */
interface Distributor {
  company: string
  country: string
  region: string
  specialization: string
  contact: string
  website: string
}

interface Office {
  key: string
  image: string
  labelKey: string
}

/* ─── distributor sample data ─── */
const distributors: Distributor[] = [
  {
    company: 'BrightPath GmbH',
    country: 'Germany',
    region: 'europe',
    specialization: 'contact.distributors.specialization.industrial',
    contact: 'europe@brightpath.de',
    website: 'https://brightpath.de',
  },
  {
    company: 'Summit Outdoors',
    country: 'USA',
    region: 'americas',
    specialization: 'contact.distributors.specialization.outdoor_expedition',
    contact: 'sales@summitoutdoors.com',
    website: 'https://summitoutdoors.com',
  },
  {
    company: 'TorchMaster Asia',
    country: 'Singapore',
    region: 'apac',
    specialization: 'contact.distributors.specialization.tactical_military',
    contact: 'info@torchmaster.sg',
    website: 'https://torchmaster.sg',
  },
  {
    company: 'Nordic Light AB',
    country: 'Sweden',
    region: 'europe',
    specialization: 'contact.distributors.specialization.outdoor_rescue',
    contact: 'contact@nordiclight.se',
    website: 'https://nordiclight.se',
  },
  {
    company: 'GuardTech Solutions',
    country: 'UAE',
    region: 'mea',
    specialization: 'contact.distributors.specialization.tactical_security',
    contact: 'info@guardtech.ae',
    website: 'https://guardtech.ae',
  },
  {
    company: 'Alpine Supply Co.',
    country: 'Austria',
    region: 'europe',
    specialization: 'contact.distributors.specialization.outdoor_expedition',
    contact: 'office@alpinesupply.at',
    website: 'https://alpinesupply.at',
  },
  {
    company: 'Pacific Industrial',
    country: 'Australia',
    region: 'apac',
    specialization: 'contact.distributors.specialization.industrial_mining',
    contact: 'sales@pacificind.com.au',
    website: 'https://pacificind.com.au',
  },
  {
    company: 'SecureBeam Inc.',
    country: 'Canada',
    region: 'americas',
    specialization: 'contact.distributors.specialization.tactical_law',
    contact: 'orders@securebeam.ca',
    website: 'https://securebeam.ca',
  },
]

const offices: Office[] = [
  { key: 'shenzhen', image: '/office-shenzhen.jpg', labelKey: 'contact.office.shenzhen.label' },
  { key: 'europe', image: '/office-europe.jpg', labelKey: 'contact.office.europe.label' },
  { key: 'americas', image: '/office-americas.jpg', labelKey: 'contact.office.americas.label' },
]

const regionFilters = ['all', 'apac', 'europe', 'americas', 'mea'] as const
type RegionFilter = (typeof regionFilters)[number]

const regionKeyMap: Record<RegionFilter, string> = {
  all: 'contact.distributors.filter.all',
  apac: 'contact.distributors.filter.apac',
  europe: 'contact.distributors.filter.europe',
  americas: 'contact.distributors.filter.americas',
  mea: 'contact.distributors.filter.mea',
}

const regionValueMap: Record<string, string> = {
  apac: 'contact.distributors.apac',
  europe: 'contact.distributors.eu',
  americas: 'contact.distributors.na',
  mea: 'contact.distributors.mea',
}

/* ─── form schema ─── */
const formSchema = z.object({
  name: z.string().min(1, 'contact.form.error.name_required'),
  email: z.string().min(1, 'contact.form.error.email_required').email('contact.form.error.email_invalid'),
  company: z.string().optional(),
  subject: z.string().min(1, 'contact.form.error.subject_required'),
  message: z.string().min(20, 'contact.form.error.message_min'),
})

type FormData = z.infer<typeof formSchema>

/* ─── fade-up variant ─── */
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
}

export default function Contact() {
  const { t } = useTranslation()
  const [activeRegion, setActiveRegion] = useState<RegionFilter>('all')
  const [formSuccess, setFormSuccess] = useState(false)

  /* refs for scroll animations */
  const heroRef = useRef(null)
  const methodsRef = useRef(null)
  const officesRef = useRef(null)
  const distributorsRef = useRef(null)
  const formRef = useRef(null)
  const mapRef = useRef(null)

  const heroInView = useInView(heroRef, { once: true, margin: '-80px' })
  const methodsInView = useInView(methodsRef, { once: true, margin: '-80px' })
  const officesInView = useInView(officesRef, { once: true, margin: '-80px' })
  const distributorsInView = useInView(distributorsRef, { once: true, margin: '-80px' })
  const formInView = useInView(formRef, { once: true, margin: '-80px' })
  const mapInView = useInView(mapRef, { once: true, margin: '-80px' })

  /* form */
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  })

  const onSubmit = async (_data: FormData) => {
    await new Promise((r) => setTimeout(r, 1200))
    setFormSuccess(true)
    reset()
  }

  const filteredDistributors =
    activeRegion === 'all'
      ? distributors
      : distributors.filter((d) => d.region === activeRegion)

  const getRegionLabel = (region: string) => {
    const key = regionValueMap[region]
    return key ? (t(key) as string) : region.toUpperCase()
  }

  return (
    <div className="min-h-[100dvh] pt-[72px]">
      {/* ═══════ Hero ═══════ */}
      <section
        ref={heroRef}
        className="relative flex flex-col items-center justify-center text-center px-4"
        style={{ height: '40vh', background: '#0A0A0B' }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={heroInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
          className="flex items-center gap-2 mb-4"
        >
          <Home className="w-3.5 h-3.5 text-[#6B6560]" />
          <span className="text-[13px] text-[#6B6560] font-inter">
            {t('contact.hero.breadcrumb') as string}
          </span>
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={heroInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-space font-bold text-[40px] md:text-[56px] text-[#F5F0EB] mb-4 leading-tight"
        >
          {t('contact.hero.title') as string}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={heroInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-inter text-[#A09A92] text-base max-w-[600px] leading-relaxed"
        >
          {t('contact.hero.subtitle') as string}
        </motion.p>
      </section>

      {/* ═══════ Contact Method Cards ═══════ */}
      <section ref={methodsRef} className="bg-[#0A0A0B] py-16 px-4 md:px-8">
        <div className="max-w-[1200px] mx-auto">
          <motion.h2
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate={methodsInView ? 'visible' : 'hidden'}
            className="font-space font-bold text-[28px] md:text-[36px] text-[#F5F0EB] mb-10 text-center"
          >
            {t('contact.methods.title') as string}
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* ── Sales Card ── */}
            <motion.div
              custom={0}
              variants={fadeUp}
              initial="hidden"
              animate={methodsInView ? 'visible' : 'hidden'}
              className="group bg-[#121214] border border-[#2A2A2D] rounded-lg p-8 transition-all duration-300 hover:border-[#FFD275] hover:-translate-y-0.5"
            >
              <Mail className="w-8 h-8 text-[#FFD275] mb-4" />
              <h3 className="font-space font-semibold text-[20px] text-[#F5F0EB] mb-2">
                {t('contact.card.sales.label') as string}
              </h3>
              <p className="font-inter text-[14px] text-[#A09A92] leading-relaxed mb-2">
                {t('contact.card.sales.desc') as string}
              </p>
              <p className="font-mono text-[13px] text-[#FFD275] mb-6">
                {t('contact.card.sales.email') as string}
              </p>
              <a
                href="/inquiry"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#FFD275] text-[#0A0A0B] font-space font-semibold text-[14px] rounded-md transition-all duration-200 hover:bg-[#FFD275]/90"
              >
                {t('contact.card.sales.cta') as string}
                <ChevronRight className="w-4 h-4" />
              </a>
            </motion.div>

            {/* ── Support Card ── */}
            <motion.div
              custom={1}
              variants={fadeUp}
              initial="hidden"
              animate={methodsInView ? 'visible' : 'hidden'}
              className="group bg-[#121214] border border-[#2A2A2D] rounded-lg p-8 transition-all duration-300 hover:border-[#FFD275] hover:-translate-y-0.5"
            >
              <Headphones className="w-8 h-8 text-[#FFD275] mb-4" />
              <h3 className="font-space font-semibold text-[20px] text-[#F5F0EB] mb-2">
                {t('contact.card.support.label') as string}
              </h3>
              <p className="font-inter text-[14px] text-[#A09A92] leading-relaxed mb-2">
                {t('contact.card.support.desc') as string}
              </p>
              <p className="font-mono text-[13px] text-[#FFD275] mb-6">
                {t('contact.card.support.phone') as string}
              </p>
              <button
                type="button"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 border border-[#2A2A2D] text-[#F5F0EB] font-space font-semibold text-[14px] rounded-md transition-all duration-200 hover:border-[#FFD275] hover:text-[#FFD275]"
              >
                {t('contact.card.support.cta') as string}
              </button>
            </motion.div>

            {/* ── Partnership Card ── */}
            <motion.div
              custom={2}
              variants={fadeUp}
              initial="hidden"
              animate={methodsInView ? 'visible' : 'hidden'}
              className="group bg-[#121214] border border-[#2A2A2D] rounded-lg p-8 transition-all duration-300 hover:border-[#FFD275] hover:-translate-y-0.5"
            >
              <Users className="w-8 h-8 text-[#FFD275] mb-4" />
              <h3 className="font-space font-semibold text-[20px] text-[#F5F0EB] mb-2">
                {t('contact.card.partners.label') as string}
              </h3>
              <p className="font-inter text-[14px] text-[#A09A92] leading-relaxed mb-2">
                {t('contact.card.partners.desc') as string}
              </p>
              <p className="font-mono text-[13px] text-[#FFD275] mb-6">
                {t('contact.card.partners.link') as string}
              </p>
              <a
                href="/channel"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 border border-[#2A2A2D] text-[#F5F0EB] font-space font-semibold text-[14px] rounded-md transition-all duration-200 hover:border-[#FFD275] hover:text-[#FFD275]"
              >
                {t('contact.card.partners.cta') as string}
                <ChevronRight className="w-4 h-4" />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════ Global Offices ═══════ */}
      <section ref={officesRef} className="bg-[#121214] py-20 px-4 md:px-8">
        <div className="max-w-[1200px] mx-auto">
          <motion.div
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate={officesInView ? 'visible' : 'hidden'}
            className="text-center mb-12"
          >
            <h2 className="font-space font-bold text-[28px] md:text-[36px] text-[#F5F0EB] mb-3">
              {t('contact.offices.title') as string}
            </h2>
            <p className="font-inter text-[#A09A92] text-base max-w-[640px] mx-auto">
              {t('contact.global_offices.description') as string}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {offices.map((office, idx) => (
              <motion.div
                key={office.key}
                custom={idx * 0.15}
                variants={fadeUp}
                initial="hidden"
                animate={officesInView ? 'visible' : 'hidden'}
                className="group bg-[#0A0A0B] border border-[#2A2A2D] rounded-lg overflow-hidden transition-all duration-300 hover:border-[#FFD275]"
              >
                <div className="aspect-video bg-[#1A1A1C] relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <MapPin className="w-12 h-12 text-[#2A2A2D]" />
                  </div>
                  <div className="absolute top-4 left-4">
                    <span className="font-mono text-[11px] text-[#FFD275] tracking-wider uppercase bg-[#0A0A0B]/80 px-2.5 py-1 rounded">
                      {t(office.labelKey) as string}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-space font-semibold text-[18px] text-[#F5F0EB] mb-3">
                    {t(`contact.office.${office.key}.title`) as string}
                  </h3>
                  <div className="space-y-2">
                    <div className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 text-[#6B6560] mt-0.5 shrink-0" />
                      <p className="font-inter text-[14px] text-[#A09A92]">
                        {t(`contact.office.${office.key}.address`) as string}
                      </p>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Phone className="w-4 h-4 text-[#6B6560] shrink-0" />
                      <p className="font-mono text-[13px] text-[#A09A92]">
                        {t(`contact.office.${office.key}.phone`) as string}
                      </p>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Mail className="w-4 h-4 text-[#6B6560] shrink-0" />
                      <p className="font-mono text-[13px] text-[#FFD275]">
                        {t(`contact.office.${office.key}.email`) as string}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ Distributor Network ═══════ */}
      <section ref={distributorsRef} className="bg-[#0A0A0B] py-20 px-4 md:px-8">
        <div className="max-w-[1200px] mx-auto">
          <motion.div
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate={distributorsInView ? 'visible' : 'hidden'}
            className="text-center mb-10"
          >
            <h2 className="font-space font-bold text-[28px] md:text-[36px] text-[#F5F0EB] mb-3">
              {t('contact.distributors.title') as string}
            </h2>
            <p className="font-inter text-[#A09A92] text-base max-w-[720px] mx-auto">
              {t('contact.distributors.description') as string}
            </p>
          </motion.div>

          {/* Region filters */}
          <motion.div
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate={distributorsInView ? 'visible' : 'hidden'}
            className="flex flex-wrap justify-center gap-2 mb-8"
          >
            {regionFilters.map((region) => (
              <button
                key={region}
                onClick={() => setActiveRegion(region)}
                className={cn(
                  'px-4 py-2 rounded-full font-inter text-[13px] transition-all duration-200',
                  activeRegion === region
                    ? 'bg-[#FFD275] text-[#0A0A0B] font-semibold'
                    : 'border border-[#2A2A2D] text-[#A09A92] hover:border-[#FFD275] hover:text-[#F5F0EB]'
                )}
              >
                {t(regionKeyMap[region]) as string}
              </button>
            ))}
          </motion.div>

          {/* Distributor table */}
          <motion.div
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate={distributorsInView ? 'visible' : 'hidden'}
            className="overflow-x-auto"
          >
            <table className="w-full min-w-[720px]">
              <thead>
                <tr className="border-b border-[#2A2A2D]">
                  <th className="text-left py-3 px-4 font-space font-medium text-[13px] text-[#6B6560] uppercase tracking-wider w-[25%]">
                    {t('contact.distributors.table.company') as string}
                  </th>
                  <th className="text-left py-3 px-4 font-space font-medium text-[13px] text-[#6B6560] uppercase tracking-wider w-[15%]">
                    {t('contact.distributors.table.country') as string}
                  </th>
                  <th className="text-left py-3 px-4 font-space font-medium text-[13px] text-[#6B6560] uppercase tracking-wider w-[12%]">
                    {t('contact.distributors.table.region') as string}
                  </th>
                  <th className="text-left py-3 px-4 font-space font-medium text-[13px] text-[#6B6560] uppercase tracking-wider w-[20%]">
                    {t('contact.distributors.table.specialization') as string}
                  </th>
                  <th className="text-left py-3 px-4 font-space font-medium text-[13px] text-[#6B6560] uppercase tracking-wider w-[18%]">
                    {t('contact.distributors.table.contact') as string}
                  </th>
                  <th className="text-left py-3 px-4 font-space font-medium text-[13px] text-[#6B6560] uppercase tracking-wider w-[10%]">
                    {t('contact.distributors.table.website') as string}
                  </th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence mode="wait">
                  {filteredDistributors.map((d, i) => (
                    <motion.tr
                      key={d.company}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3, delay: i * 0.04 }}
                      className="border-b border-[#2A2A2D]/50 hover:bg-[#FFD275]/[0.03] transition-colors"
                    >
                      <td className="py-3.5 px-4 font-space font-medium text-[15px] text-[#F5F0EB]">
                        {d.company}
                      </td>
                      <td className="py-3.5 px-4 font-inter text-[14px] text-[#A09A92]">
                        {d.country}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="font-mono text-[11px] text-[#FFD275] bg-[#FFD275]/10 px-2 py-0.5 rounded">
                          {getRegionLabel(d.region)}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-inter text-[14px] text-[#A09A92]">
                        {t(d.specialization) as string}
                      </td>
                      <td className="py-3.5 px-4">
                        <a
                          href={`mailto:${d.contact}`}
                          className="font-mono text-[13px] text-[#FFD275] hover:underline"
                        >
                          {d.contact}
                        </a>
                      </td>
                      <td className="py-3.5 px-4">
                        <a
                          href={d.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-inter text-[13px] text-[#FFD275] hover:underline"
                        >
                          {t('contact.distributors.website') as string}
                          <ChevronRight className="w-3.5 h-3.5" />
                        </a>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>

      {/* ═══════ Contact Form + Sidebar ═══════ */}
      <section ref={formRef} className="bg-[#121214] py-20 px-4 md:px-8">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* ── Form ── */}
            <motion.div
              custom={0}
              variants={fadeUp}
              initial="hidden"
              animate={formInView ? 'visible' : 'hidden'}
            >
              <h2 className="font-space font-bold text-[28px] text-[#F5F0EB] mb-2">
                {t('contact.form.title') as string}
              </h2>
              <p className="font-inter text-[#A09A92] text-[15px] mb-8">
                {t('contact.form.description') as string}
              </p>

              {formSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-16 text-center"
                >
                  <CheckCircle className="w-14 h-14 text-[#FFD275] mb-4" />
                  <h3 className="font-space font-bold text-[22px] text-[#F5F0EB] mb-2">
                    {t('contact.form.success.title') as string}
                  </h3>
                  <p className="font-inter text-[#A09A92] text-[15px] max-w-[400px]">
                    {t('contact.form.success.message') as string}
                  </p>
                  <button
                    onClick={() => setFormSuccess(false)}
                    className="mt-6 px-5 py-2.5 bg-[#FFD275] text-[#0A0A0B] font-space font-semibold text-[14px] rounded-md transition-all duration-200 hover:bg-[#FFD275]/90"
                  >
                    {t('contact.form.submit_again') as string}
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  {/* Name */}
                  <div>
                    <label className="block font-inter text-[13px] text-[#A09A92] mb-1.5">
                      {t('contact.form.name') as string} <span className="text-[#FFD275]">*</span>
                    </label>
                    <input
                      {...register('name')}
                      type="text"
                      placeholder={t('contact.form.name.placeholder') as string}
                      className="w-full bg-[#0A0A0B] border border-[#2A2A2D] rounded-md px-4 py-3 font-inter text-[14px] text-[#F5F0EB] placeholder:text-[#6B6560] focus:outline-none focus:border-[#FFD275] transition-colors"
                    />
                    {errors.name && (
                      <p className="mt-1.5 font-inter text-[12px] text-red-400">
                        {t(errors.name.message as string) as string}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block font-inter text-[13px] text-[#A09A92] mb-1.5">
                      {t('contact.form.email') as string} <span className="text-[#FFD275]">*</span>
                    </label>
                    <input
                      {...register('email')}
                      type="email"
                      placeholder={t('contact.form.email.placeholder') as string}
                      className="w-full bg-[#0A0A0B] border border-[#2A2A2D] rounded-md px-4 py-3 font-inter text-[14px] text-[#F5F0EB] placeholder:text-[#6B6560] focus:outline-none focus:border-[#FFD275] transition-colors"
                    />
                    {errors.email && (
                      <p className="mt-1.5 font-inter text-[12px] text-red-400">
                        {t(errors.email.message as string) as string}
                      </p>
                    )}
                  </div>

                  {/* Company */}
                  <div>
                    <label className="block font-inter text-[13px] text-[#A09A92] mb-1.5">
                      {t('contact.form.company') as string}
                    </label>
                    <input
                      {...register('company')}
                      type="text"
                      placeholder={t('contact.form.company.placeholder') as string}
                      className="w-full bg-[#0A0A0B] border border-[#2A2A2D] rounded-md px-4 py-3 font-inter text-[14px] text-[#F5F0EB] placeholder:text-[#6B6560] focus:outline-none focus:border-[#FFD275] transition-colors"
                    />
                  </div>

                  {/* Subject */}
                  <div>
                    <label className="block font-inter text-[13px] text-[#A09A92] mb-1.5">
                      {t('contact.form.subject') as string} <span className="text-[#FFD275]">*</span>
                    </label>
                    <select
                      {...register('subject')}
                      className="w-full bg-[#0A0A0B] border border-[#2A2A2D] rounded-md px-4 py-3 font-inter text-[14px] text-[#F5F0EB] focus:outline-none focus:border-[#FFD275] transition-colors appearance-none cursor-pointer"
                      defaultValue=""
                    >
                      <option value="" disabled className="text-[#6B6560]">
                        {t('contact.form.subject.placeholder') as string}
                      </option>
                      <option value="product">
                        {t('contact.form.subject.product') as string}
                      </option>
                      <option value="technical">
                        {t('contact.form.subject.technical') as string}
                      </option>
                      <option value="partnership">
                        {t('contact.form.subject.partnership') as string}
                      </option>
                      <option value="media">
                        {t('contact.form.subject.media') as string}
                      </option>
                      <option value="other">
                        {t('contact.form.subject.other') as string}
                      </option>
                    </select>
                    {errors.subject && (
                      <p className="mt-1.5 font-inter text-[12px] text-red-400">
                        {t(errors.subject.message as string) as string}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block font-inter text-[13px] text-[#A09A92] mb-1.5">
                      {t('contact.form.message') as string} <span className="text-[#FFD275]">*</span>
                    </label>
                    <textarea
                      {...register('message')}
                      rows={5}
                      placeholder={t('contact.form.message.placeholder') as string}
                      className="w-full bg-[#0A0A0B] border border-[#2A2A2D] rounded-md px-4 py-3 font-inter text-[14px] text-[#F5F0EB] placeholder:text-[#6B6560] focus:outline-none focus:border-[#FFD275] transition-colors resize-none"
                    />
                    {errors.message && (
                      <p className="mt-1.5 font-inter text-[12px] text-red-400">
                        {t(errors.message.message as string) as string}
                      </p>
                    )}
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#FFD275] text-[#0A0A0B] font-space font-semibold text-[14px] rounded-md transition-all duration-200 hover:bg-[#FFD275]/90 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-4 h-4 border-2 border-[#0A0A0B]/30 border-t-[#0A0A0B] rounded-full animate-spin" />
                        {t('contact.form.sending') as string}
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        {t('contact.form.submit') as string}
                      </>
                    )}
                  </button>
                </form>
              )}
            </motion.div>

            {/* ── Sidebar ── */}
            <motion.div
              custom={1}
              variants={fadeUp}
              initial="hidden"
              animate={formInView ? 'visible' : 'hidden'}
              className="lg:pl-8"
            >
              <div className="bg-[#0A0A0B] border border-[#2A2A2D] rounded-lg p-8 sticky top-[92px]">
                <h3 className="font-space font-semibold text-[24px] text-[#F5F0EB] mb-6">
                  {t('contact.sidebar.title') as string}
                </h3>

                <div className="space-y-5">
                  {/* Email */}
                  <div className="flex items-start gap-3.5">
                    <Mail className="w-5 h-5 text-[#FFD275] mt-0.5 shrink-0" />
                    <div>
                      <p className="font-inter text-[12px] text-[#6B6560] uppercase tracking-wider mb-0.5">
                        {t('contact.sidebar.email.label') as string}
                      </p>
                      <a
                        href="mailto:global@eagleflash.com"
                        className="font-mono text-[14px] text-[#FFD275] hover:underline"
                      >
                        global@eagleflash.com
                      </a>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-3.5">
                    <Phone className="w-5 h-5 text-[#FFD275] mt-0.5 shrink-0" />
                    <div>
                      <p className="font-inter text-[12px] text-[#6B6560] uppercase tracking-wider mb-0.5">
                        {t('contact.sidebar.phone.label') as string}
                      </p>
                      <p className="font-mono text-[14px] text-[#A09A92]">
                        {t('contact.office.shenzhen.phone') as string}
                      </p>
                    </div>
                  </div>

                  {/* Hours */}
                  <div className="flex items-start gap-3.5">
                    <Clock className="w-5 h-5 text-[#FFD275] mt-0.5 shrink-0" />
                    <div>
                      <p className="font-inter text-[12px] text-[#6B6560] uppercase tracking-wider mb-0.5">
                        {t('contact.sidebar.hours.label') as string}
                      </p>
                      <p className="font-inter text-[14px] text-[#A09A92]">
                        {t('contact.sidebar.hours.value') as string}
                      </p>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="border-t border-[#2A2A2D] pt-5 mt-5">
                    <p className="font-inter text-[12px] text-[#6B6560] uppercase tracking-wider mb-3">
                      {t('contact.social.title') as string}
                    </p>
                    <div className="flex items-center gap-3">
                      <a
                        href="#"
                        aria-label={t('contact.social.linkedin') as string}
                        className="w-10 h-10 rounded-full border border-[#2A2A2D] flex items-center justify-center text-[#6B6560] transition-all duration-200 hover:border-[#FFD275] hover:text-[#FFD275]"
                      >
                        <Linkedin className="w-[18px] h-[18px]" />
                      </a>
                      <a
                        href="#"
                        aria-label={t('contact.social.wechat') as string}
                        className="w-10 h-10 rounded-full border border-[#2A2A2D] flex items-center justify-center text-[#6B6560] transition-all duration-200 hover:border-[#FFD275] hover:text-[#FFD275]"
                      >
                        <MessageCircle className="w-[18px] h-[18px]" />
                      </a>
                      <a
                        href="#"
                        aria-label={t('contact.social.youtube') as string}
                        className="w-10 h-10 rounded-full border border-[#2A2A2D] flex items-center justify-center text-[#6B6560] transition-all duration-200 hover:border-[#FFD275] hover:text-[#FFD275]"
                      >
                        <Youtube className="w-[18px] h-[18px]" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════ World Map ═══════ */}
      <section
        ref={mapRef}
        className="relative bg-[#0A0A0B] h-[400px] md:h-[400px] overflow-hidden"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={mapInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 flex items-center justify-center"
        >
          {/* Stylized map background */}
          <div className="absolute inset-0 bg-[#0A0A0B]">
            <div className="absolute inset-0 opacity-[0.04]" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1000 500'%3E%3Cpath fill='%23F5F0EB' d='M842,163c1-1,2-3,1-4c-2-3-6-3-9-1c-3,2-3,6-1,9C836,170,840,168,842,163z M870,183c2-4,1-9-3-11c-4-2-9-1-11,3c-2,4-1,9,3,11C863,188,868,187,870,183z M796,189c3-1,5-4,4-7c-1-3-4-5-7-4c-3,1-5,4-4,7C790,188,793,190,796,189z M740,205c2-3,1-6-2-8c-3-2-6-1-8,2c-2,3-1,6,2,8C735,209,738,208,740,205z M500,220c0-4-3-7-7-7c-4,0-7,3-7,7c0,4,3,7,7,7C497,227,500,224,500,220z M600,230c1-3-1-6-4-7c-3-1-6,1-7,4c-1,3,1,6,4,7C596,235,599,233,600,230z M700,240c2-4,0-8-4-10c-4-2-8,0-10,4c-2,4,0,8,4,10C694,246,698,244,700,240z M800,250c0-5-4-9-9-9c-5,0-9,4-9,9c0,5,4,9,9,9C796,259,800,255,800,250z M200,260c3-2,4-6,2-9c-2-3-6-4-9-2c-3,2-4,6-2,9C193,261,197,262,200,260z M300,270c1-4-2-8-6-9c-4-1-8,2-9,6c-1,4,2,8,6,9C295,277,299,274,300,270z M400,280c2-3,1-7-2-9c-3-2-7-1-9,2c-2,3-1,7,2,9C394,284,398,283,400,280z M500,290c0-4-3-7-7-7c-4,0-7,3-7,7c0,4,3,7,7,7C497,297,500,294,500,290z'/%3E%3C/svg%3E")`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }} />
          </div>

          {/* Map overlay text */}
          <div className="relative z-10 text-center">
            <Globe className="w-16 h-16 text-[#2A2A2D] mx-auto mb-4" />
            <h3 className="font-space font-bold text-[24px] text-[#F5F0EB] mb-2">
              {t('contact.map.overlay.title') as string}
            </h3>
            <p className="font-inter text-[14px] text-[#6B6560]">
              {t('contact.map.overlay.subtitle') as string}
            </p>
          </div>

          {/* Pulsing dots at office locations */}
          <div className="absolute inset-0 pointer-events-none">
            {/* Shenzhen dot */}
            <div className="absolute left-[72%] top-[45%]">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FFD275] opacity-40" style={{ animationDuration: '2s' }} />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[#FFD275]" />
              </span>
              <span className="absolute left-4 top-0 font-mono text-[10px] text-[#A09A92] whitespace-nowrap opacity-60">
                {t('contact.map.dot.shenzhen') as string}
              </span>
            </div>
            {/* Frankfurt dot */}
            <div className="absolute left-[52%] top-[32%]">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FFD275] opacity-40" style={{ animationDuration: '2s', animationDelay: '0.5s' }} />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[#FFD275]" />
              </span>
              <span className="absolute left-4 top-0 font-mono text-[10px] text-[#A09A92] whitespace-nowrap opacity-60">
                {t('contact.map.dot.frankfurt') as string}
              </span>
            </div>
            {/* Dallas dot */}
            <div className="absolute left-[22%] top-[38%]">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FFD275] opacity-40" style={{ animationDuration: '2s', animationDelay: '1s' }} />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[#FFD275]" />
              </span>
              <span className="absolute left-4 top-0 font-mono text-[10px] text-[#A09A92] whitespace-nowrap opacity-60">
                {t('contact.map.dot.dallas') as string}
              </span>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  )
}

/* ─── utility ─── */
function cn(...classes: (string | false | undefined)[]) {
  return classes.filter(Boolean).join(' ')
}
