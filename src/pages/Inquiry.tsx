import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ChevronDown,
  Mail,
  Phone,
  MapPin,
  Shield,
  Clock,
  FileCheck,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react'
import { useTranslation } from '../i18n/useTranslation'

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const staggerItem = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
}

export default function Inquiry() {
  const { t } = useTranslation()
  const [submitted, setSubmitted] = useState(false)
  const [refNumber, setRefNumber] = useState('')
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const schema = z.object({
    company: z.string().min(2, t('inquiry.form.error.company_required') as string),
    contact: z.string().min(1, t('inquiry.form.error.contact_required') as string),
    position: z.string().optional(),
    phone: z.string().min(1, t('inquiry.form.error.phone_required') as string),
    email: z.string().email(t('inquiry.form.error.email_invalid') as string),
    country: z.string().min(1, t('inquiry.form.error.country_required') as string),
    scenario: z.array(z.string()).min(1, t('inquiry.form.error.scenario_required') as string),
    budget: z.string().min(1, t('inquiry.form.error.budget_required') as string),
    delivery: z.string().min(1, t('inquiry.form.error.delivery_required') as string),
    lumen: z.string().optional(),
    runtime: z.string().optional(),
    protection: z.string().optional(),
    colortemp: z.string().optional(),
    environment: z.string().optional(),
    notes: z.string().optional(),
  })

  type FormData = z.infer<typeof schema>

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    watch,
    setValue,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      scenario: [],
    },
  })

  const selectedScenarios = watch('scenario') || []

  const toggleScenario = (value: string) => {
    const current = selectedScenarios
    if (current.includes(value)) {
      setValue('scenario', current.filter((v) => v !== value))
    } else {
      setValue('scenario', [...current, value])
    }
  }

  const onSubmit = async (_data: FormData) => {
    await new Promise((resolve) => setTimeout(resolve, 1500))
    const ref = `EFQ-2024-${String(Math.floor(Math.random() * 9000) + 1000)}`
    setRefNumber(ref)
    setSubmitted(true)
    reset()
  }

  const faqItems = [
    { q: t('inquiry.faq.q1') as string, a: t('inquiry.faq.a1') as string },
    { q: t('inquiry.faq.q2') as string, a: t('inquiry.faq.a2') as string },
    { q: t('inquiry.faq.q3') as string, a: t('inquiry.faq.a3') as string },
    { q: t('inquiry.faq.q4') as string, a: t('inquiry.faq.a4') as string },
    { q: t('inquiry.faq.q5') as string, a: t('inquiry.faq.a5') as string },
  ]

  const scenarioOptions = [
    { key: 'industrial', label: t('inquiry.form.scenario.industrial') as string },
    { key: 'outdoor', label: t('inquiry.form.scenario.outdoor') as string },
    { key: 'tactical', label: t('inquiry.form.scenario.tactical') as string },
    { key: 'commercial', label: t('inquiry.form.scenario.commercial') as string },
    { key: 'other', label: t('inquiry.form.scenario.other') as string },
  ]

  const budgetOptions = [
    { value: 'under5k', label: t('inquiry.form.budget.under5k') as string },
    { value: '5k20k', label: t('inquiry.form.budget.5k20k') as string },
    { value: '20k100k', label: t('inquiry.form.budget.20k100k') as string },
    { value: 'over100k', label: t('inquiry.form.budget.over100k') as string },
    { value: 'discuss', label: t('inquiry.form.budget.discuss') as string },
  ]

  const deliveryOptions = [
    { value: '1month', label: t('inquiry.form.delivery.1month') as string },
    { value: '1to3months', label: t('inquiry.form.delivery.1to3months') as string },
    { value: '3to6months', label: t('inquiry.form.delivery.3to6months') as string },
    { value: 'over6months', label: t('inquiry.form.delivery.over6months') as string },
    { value: 'flexible', label: t('inquiry.form.delivery.flexible') as string },
  ]

  const lumenOptions = [
    { value: 'under500', label: t('inquiry.form.lumen.under500') as string },
    { value: '500to1500', label: t('inquiry.form.lumen.500to1500') as string },
    { value: '1500to3000', label: t('inquiry.form.lumen.1500to3000') as string },
    { value: 'over3000', label: t('inquiry.form.lumen.over3000') as string },
  ]

  const runtimeOptions = [
    { value: 'under2h', label: t('inquiry.form.runtime.under2h') as string },
    { value: '2to4h', label: t('inquiry.form.runtime.2to4h') as string },
    { value: '4to8h', label: t('inquiry.form.runtime.4to8h') as string },
    { value: 'over8h', label: t('inquiry.form.runtime.over8h') as string },
  ]

  const protectionOptions = [
    { value: 'IP54', label: 'IP54' },
    { value: 'IP65', label: 'IP65' },
    { value: 'IP67', label: 'IP67' },
    { value: 'IP68', label: 'IP68' },
    { value: 'ex', label: t('inquiry.form.protection.ex') as string },
  ]

  const colortempOptions = [
    { value: '2700K', label: t('inquiry.form.colortemp.2700K') as string },
    { value: '4000K', label: t('inquiry.form.colortemp.4000K') as string },
    { value: '5700K', label: t('inquiry.form.colortemp.5700K') as string },
    { value: 'variable', label: t('inquiry.form.colortemp.variable') as string },
  ]

  return (
    <div className="min-h-[100dvh] pt-[72px] bg-[#0A0A0B]">
      {/* ─── Hero ─── */}
      <section className="relative flex flex-col items-center justify-center text-center px-6 py-16 md:py-20">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="font-mono text-[13px] text-[#6B6560] mb-4 tracking-wide"
        >
          {t('inquiry.hero.breadcrumb') as string}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="font-space font-bold text-[32px] md:text-[48px] text-[#F5F0EB] mb-4"
        >
          {t('inquiry.hero.title') as string}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="font-inter text-[#A09A92] text-[15px] md:text-[16px] max-w-[620px] leading-relaxed mb-6"
        >
          {t('inquiry.hero.subtitle') as string}
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="font-mono text-[12px] text-[#6B6560] flex items-center gap-3 flex-wrap justify-center"
        >
          <Clock className="w-3.5 h-3.5 inline" />
          <span>{t('inquiry.trust.response') as string}</span>
          <span className="text-[#2A2A2D]">&middot;</span>
          <Shield className="w-3.5 h-3.5 inline" />
          <span>{t('inquiry.trust.nda') as string}</span>
          <span className="text-[#2A2A2D]">&middot;</span>
          <FileCheck className="w-3.5 h-3.5 inline" />
          <span>{t('inquiry.trust.assessment') as string}</span>
        </motion.p>
      </section>

      {/* ─── Form Section ─── */}
      <section className="px-6 pb-16 md:pb-24">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-[40%_60%] gap-10 lg:gap-16">
          {/* Left Column — Process Steps */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.h2 variants={staggerItem} className="font-space font-semibold text-[24px] text-[#F5F0EB] mb-8">
              {t('inquiry.steps.title') as string}
            </motion.h2>
            <div className="relative pl-6 border-l border-[#2A2A2D] space-y-8">
              {[
                { num: '1', title: t('inquiry.steps.step1.title') as string, desc: t('inquiry.steps.step1.desc') as string },
                { num: '2', title: t('inquiry.steps.step2.title') as string, desc: t('inquiry.steps.step2.desc') as string },
                { num: '3', title: t('inquiry.steps.step3.title') as string, desc: t('inquiry.steps.step3.desc') as string },
                { num: '4', title: t('inquiry.steps.step4.title') as string, desc: t('inquiry.steps.step4.desc') as string },
              ].map((step, i) => (
                <motion.div key={i} variants={staggerItem} className="relative">
                  <span className="absolute -left-[31px] top-0 w-[30px] h-[30px] rounded-full bg-[#1A1A1D] border border-[#FFD275] text-[#FFD275] flex items-center justify-center text-[13px] font-bold">
                    {step.num}
                  </span>
                  <h3 className="font-space font-medium text-[15px] text-[#F5F0EB] mb-1">{step.title}</h3>
                  <p className="font-inter text-[13px] text-[#A09A92] leading-relaxed">{step.desc}</p>
                </motion.div>
              ))}
            </div>
            <motion.div variants={staggerItem} className="mt-8 flex items-start gap-2 text-[13px] text-[#6B6560]">
              <Shield className="w-4 h-4 mt-0.5 flex-shrink-0 text-[#6B6560]" />
              <p className="font-inter">{t('inquiry.privacy.note') as string}</p>
            </motion.div>
          </motion.div>

          {/* Right Column — The Form */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-[#121214] border border-[#2A2A2D] rounded-lg p-10 text-center"
                >
                  <CheckCircle2 className="w-16 h-16 text-[#FFD275] mx-auto mb-6" />
                  <h3 className="font-space font-semibold text-[24px] text-[#F5F0EB] mb-2">
                    {t('inquiry.form.success.title') as string}
                  </h3>
                  <p className="font-inter text-[#A09A92] mb-2">{t('inquiry.form.success.message') as string}</p>
                  <p className="font-mono text-[13px] text-[#6B6560] mb-6">
                    {t('inquiry.form.success.ref') as string}: <span className="text-[#FFD275]">{refNumber}</span>
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#FFD275] text-[#0A0A0B] font-space font-medium text-[14px] rounded hover:bg-[#E5B85C] transition-colors"
                  >
                    {t('inquiry.form.success.cta') as string}
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit(onSubmit)}
                  className="space-y-8"
                >
                  {/* Section A: Contact Information */}
                  <motion.div variants={staggerItem}>
                    <h3 className="font-space font-semibold text-[18px] text-[#F5F0EB] mb-5 pb-2 border-b border-[#2A2A2D]">
                      {t('inquiry.form.section.contact') as string}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[13px] text-[#A09A92] mb-1.5">
                          {t('inquiry.form.company') as string} <span className="text-[#FFD275]">*</span>
                        </label>
                        <input
                          {...register('company')}
                          placeholder={t('inquiry.form.company.placeholder') as string}
                          className={`w-full px-4 py-3 bg-[#121214] border ${errors.company ? 'border-[#EF4444]' : 'border-[#2A2A2D]'} rounded text-[#F5F0EB] text-[14px] placeholder:text-[#4A4A4D] focus:outline-none focus:border-[#FFD275] transition-colors`}
                        />
                        {errors.company && (
                          <p className="mt-1 text-[12px] text-[#EF4444] flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" /> {errors.company.message}
                          </p>
                        )}
                      </div>
                      <div>
                        <label className="block text-[13px] text-[#A09A92] mb-1.5">
                          {t('inquiry.form.contact') as string} <span className="text-[#FFD275]">*</span>
                        </label>
                        <input
                          {...register('contact')}
                          placeholder={t('inquiry.form.contact.placeholder') as string}
                          className={`w-full px-4 py-3 bg-[#121214] border ${errors.contact ? 'border-[#EF4444]' : 'border-[#2A2A2D]'} rounded text-[#F5F0EB] text-[14px] placeholder:text-[#4A4A4D] focus:outline-none focus:border-[#FFD275] transition-colors`}
                        />
                        {errors.contact && (
                          <p className="mt-1 text-[12px] text-[#EF4444] flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" /> {errors.contact.message}
                          </p>
                        )}
                      </div>
                      <div>
                        <label className="block text-[13px] text-[#A09A92] mb-1.5">
                          {t('inquiry.form.position') as string}
                        </label>
                        <input
                          {...register('position')}
                          placeholder={t('inquiry.form.position.placeholder') as string}
                          className="w-full px-4 py-3 bg-[#121214] border border-[#2A2A2D] rounded text-[#F5F0EB] text-[14px] placeholder:text-[#4A4A4D] focus:outline-none focus:border-[#FFD275] transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-[13px] text-[#A09A92] mb-1.5">
                          {t('inquiry.form.phone') as string} <span className="text-[#FFD275]">*</span>
                        </label>
                        <input
                          {...register('phone')}
                          placeholder={t('inquiry.form.phone.placeholder') as string}
                          className={`w-full px-4 py-3 bg-[#121214] border ${errors.phone ? 'border-[#EF4444]' : 'border-[#2A2A2D]'} rounded text-[#F5F0EB] text-[14px] placeholder:text-[#4A4A4D] focus:outline-none focus:border-[#FFD275] transition-colors`}
                        />
                        {errors.phone && (
                          <p className="mt-1 text-[12px] text-[#EF4444] flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" /> {errors.phone.message}
                          </p>
                        )}
                      </div>
                      <div>
                        <label className="block text-[13px] text-[#A09A92] mb-1.5">
                          {t('inquiry.form.email') as string} <span className="text-[#FFD275]">*</span>
                        </label>
                        <input
                          {...register('email')}
                          placeholder={t('inquiry.form.email.placeholder') as string}
                          className={`w-full px-4 py-3 bg-[#121214] border ${errors.email ? 'border-[#EF4444]' : 'border-[#2A2A2D]'} rounded text-[#F5F0EB] text-[14px] placeholder:text-[#4A4A4D] focus:outline-none focus:border-[#FFD275] transition-colors`}
                        />
                        {errors.email && (
                          <p className="mt-1 text-[12px] text-[#EF4444] flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" /> {errors.email.message}
                          </p>
                        )}
                      </div>
                      <div>
                        <label className="block text-[13px] text-[#A09A92] mb-1.5">
                          {t('inquiry.form.country') as string} <span className="text-[#FFD275]">*</span>
                        </label>
                        <input
                          {...register('country')}
                          placeholder={t('inquiry.form.country.placeholder') as string}
                          className={`w-full px-4 py-3 bg-[#121214] border ${errors.country ? 'border-[#EF4444]' : 'border-[#2A2A2D]'} rounded text-[#F5F0EB] text-[14px] placeholder:text-[#4A4A4D] focus:outline-none focus:border-[#FFD275] transition-colors`}
                        />
                        {errors.country && (
                          <p className="mt-1 text-[12px] text-[#EF4444] flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" /> {errors.country.message}
                          </p>
                        )}
                      </div>
                    </div>
                  </motion.div>

                  {/* Section B: Project Parameters */}
                  <motion.div variants={staggerItem}>
                    <h3 className="font-space font-semibold text-[18px] text-[#F5F0EB] mb-5 pb-2 border-b border-[#2A2A2D]">
                      {t('inquiry.form.section.project') as string}
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-[13px] text-[#A09A92] mb-2">
                          {t('inquiry.form.scenario.label') as string} <span className="text-[#FFD275]">*</span>
                        </label>
                        <div className="flex flex-wrap gap-2">
                          {scenarioOptions.map((opt) => (
                            <button
                              key={opt.key}
                              type="button"
                              onClick={() => toggleScenario(opt.key)}
                              className={`px-4 py-2 rounded-full text-[13px] font-medium border transition-all ${
                                selectedScenarios.includes(opt.key)
                                  ? 'bg-[#FFD275] text-[#0A0A0B] border-[#FFD275]'
                                  : 'bg-[#121214] text-[#A09A92] border-[#2A2A2D] hover:border-[#6B6560]'
                              }`}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                        {errors.scenario && (
                          <p className="mt-1 text-[12px] text-[#EF4444] flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" /> {errors.scenario.message}
                          </p>
                        )}
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[13px] text-[#A09A92] mb-1.5">
                            {t('inquiry.form.budget.label') as string} <span className="text-[#FFD275]">*</span>
                          </label>
                          <select
                            {...register('budget')}
                            className={`w-full px-4 py-3 bg-[#121214] border ${errors.budget ? 'border-[#EF4444]' : 'border-[#2A2A2D]'} rounded text-[#F5F0EB] text-[14px] focus:outline-none focus:border-[#FFD275] transition-colors appearance-none`}
                          >
                            <option value="">{t('inquiry.form.budget.placeholder') as string}</option>
                            {budgetOptions.map((o) => (
                              <option key={o.value} value={o.value}>{o.label}</option>
                            ))}
                          </select>
                          {errors.budget && (
                            <p className="mt-1 text-[12px] text-[#EF4444]">{errors.budget.message}</p>
                          )}
                        </div>
                        <div>
                          <label className="block text-[13px] text-[#A09A92] mb-1.5">
                            {t('inquiry.form.delivery.label') as string} <span className="text-[#FFD275]">*</span>
                          </label>
                          <select
                            {...register('delivery')}
                            className={`w-full px-4 py-3 bg-[#121214] border ${errors.delivery ? 'border-[#EF4444]' : 'border-[#2A2A2D]'} rounded text-[#F5F0EB] text-[14px] focus:outline-none focus:border-[#FFD275] transition-colors appearance-none`}
                          >
                            <option value="">{t('inquiry.form.delivery.placeholder') as string}</option>
                            {deliveryOptions.map((o) => (
                              <option key={o.value} value={o.value}>{o.label}</option>
                            ))}
                          </select>
                          {errors.delivery && (
                            <p className="mt-1 text-[12px] text-[#EF4444]">{errors.delivery.message}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {/* Section C: Technical Requirements */}
                  <motion.div variants={staggerItem}>
                    <h3 className="font-space font-semibold text-[18px] text-[#F5F0EB] mb-5 pb-2 border-b border-[#2A2A2D]">
                      {t('inquiry.form.section.technical') as string}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[13px] text-[#A09A92] mb-1.5">
                          {t('inquiry.form.lumen.label') as string}
                        </label>
                        <select
                          {...register('lumen')}
                          className="w-full px-4 py-3 bg-[#121214] border border-[#2A2A2D] rounded text-[#F5F0EB] text-[14px] focus:outline-none focus:border-[#FFD275] transition-colors appearance-none"
                        >
                          <option value="">{t('inquiry.form.lumen.placeholder') as string}</option>
                          {lumenOptions.map((o) => (
                            <option key={o.value} value={o.value}>{o.label}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[13px] text-[#A09A92] mb-1.5">
                          {t('inquiry.form.runtime.label') as string}
                        </label>
                        <select
                          {...register('runtime')}
                          className="w-full px-4 py-3 bg-[#121214] border border-[#2A2A2D] rounded text-[#F5F0EB] text-[14px] focus:outline-none focus:border-[#FFD275] transition-colors appearance-none"
                        >
                          <option value="">{t('inquiry.form.runtime.placeholder') as string}</option>
                          {runtimeOptions.map((o) => (
                            <option key={o.value} value={o.value}>{o.label}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[13px] text-[#A09A92] mb-1.5">
                          {t('inquiry.form.protection.label') as string}
                        </label>
                        <select
                          {...register('protection')}
                          className="w-full px-4 py-3 bg-[#121214] border border-[#2A2A2D] rounded text-[#F5F0EB] text-[14px] focus:outline-none focus:border-[#FFD275] transition-colors appearance-none"
                        >
                          <option value="">{t('inquiry.form.protection.placeholder') as string}</option>
                          {protectionOptions.map((o) => (
                            <option key={o.value} value={o.value}>{o.label}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[13px] text-[#A09A92] mb-1.5">
                          {t('inquiry.form.colortemp.label') as string}
                        </label>
                        <select
                          {...register('colortemp')}
                          className="w-full px-4 py-3 bg-[#121214] border border-[#2A2A2D] rounded text-[#F5F0EB] text-[14px] focus:outline-none focus:border-[#FFD275] transition-colors appearance-none"
                        >
                          <option value="">{t('inquiry.form.colortemp.placeholder') as string}</option>
                          {colortempOptions.map((o) => (
                            <option key={o.value} value={o.value}>{o.label}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div className="mt-4 space-y-4">
                      <div>
                        <label className="block text-[13px] text-[#A09A92] mb-1.5">
                          {t('inquiry.form.environment.label') as string}
                        </label>
                        <textarea
                          {...register('environment')}
                          rows={3}
                          placeholder={t('inquiry.form.environment.placeholder') as string}
                          className="w-full px-4 py-3 bg-[#121214] border border-[#2A2A2D] rounded text-[#F5F0EB] text-[14px] placeholder:text-[#4A4A4D] focus:outline-none focus:border-[#FFD275] transition-colors resize-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[13px] text-[#A09A92] mb-1.5">
                          {t('inquiry.form.notes.label') as string}
                        </label>
                        <textarea
                          {...register('notes')}
                          rows={3}
                          placeholder={t('inquiry.form.notes.placeholder') as string}
                          className="w-full px-4 py-3 bg-[#121214] border border-[#2A2A2D] rounded text-[#F5F0EB] text-[14px] placeholder:text-[#4A4A4D] focus:outline-none focus:border-[#FFD275] transition-colors resize-none"
                        />
                      </div>
                    </div>
                  </motion.div>

                  {/* Submit */}
                  <motion.div variants={staggerItem}>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#FFD275] text-[#0A0A0B] font-space font-semibold text-[15px] rounded hover:bg-[#E5B85C] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          {t('inquiry.form.submitting') as string}
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          {t('inquiry.form.submit') as string}
                        </>
                      )}
                    </button>
                  </motion.div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* ─── Alternative Contact ─── */}
      <section className="bg-[#121214] py-14 md:py-20">
        <div className="max-w-[1000px] mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-space font-semibold text-[24px] text-[#F5F0EB] text-center mb-10"
          >
            {t('inquiry.alt.title') as string}
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                icon: <Mail className="w-6 h-6 text-[#FFD275]" />,
                title: t('inquiry.alt.email.title') as string,
                detail: t('inquiry.alt.email.detail') as string,
                link: 'mailto:sales@eagleflash.com',
                linkText: t('inquiry.alt.email.link') as string,
              },
              {
                icon: <Phone className="w-6 h-6 text-[#FFD275]" />,
                title: t('inquiry.alt.call.title') as string,
                detail: t('inquiry.alt.call.detail') as string,
                link: 'tel:+8675588888888',
                linkText: t('inquiry.alt.call.link') as string,
              },
              {
                icon: <MapPin className="w-6 h-6 text-[#FFD275]" />,
                title: t('inquiry.alt.office.title') as string,
                detail: t('inquiry.alt.office.detail') as string,
                link: '#',
                linkText: t('inquiry.alt.office.link') as string,
              },
            ].map((card, i) => (
              <motion.a
                key={i}
                href={card.link}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-[#0A0A0B] border border-[#2A2A2D] rounded-lg p-6 hover:border-[#FFD275] transition-colors group block"
              >
                <div className="mb-4">{card.icon}</div>
                <h3 className="font-space font-medium text-[16px] text-[#F5F0EB] mb-2">{card.title}</h3>
                <p className="font-inter text-[14px] text-[#A09A92] mb-3">{card.detail}</p>
                <span className="font-inter text-[13px] text-[#FFD275] group-hover:underline">{card.linkText}</span>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section className="py-14 md:py-20 px-6">
        <div className="max-w-[720px] mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-space font-semibold text-[24px] text-[#F5F0EB] text-center mb-10"
          >
            {t('inquiry.faq.title') as string}
          </motion.h2>
          <div>
            {faqItems.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="border-b border-[#2A2A2D]"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between py-5 text-left"
                >
                  <span className="font-space font-medium text-[16px] text-[#F5F0EB] pr-4">{item.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#A09A92] flex-shrink-0 transition-transform duration-300 ${
                      openFaq === i ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="font-inter text-[15px] text-[#A09A92] leading-relaxed pb-5">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
