import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LogIn,
  Briefcase,
  Percent,
  Truck,
  FileText,
  Wrench,
  Globe,
  Headphones,
  Award,
  Shield,
  Loader2,
  AlertCircle,
  CheckCircle2,
  LogOut,
  FileSpreadsheet,
  Package,
  Megaphone,
  BookOpen,
  ChevronRight,
  Mail,
  Phone,
  MapPin,
} from 'lucide-react'
import { useTranslation } from '../i18n/useTranslation'

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}

const staggerItem = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
}

export default function Channel() {
  const { t } = useTranslation()
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [registerSuccess, setRegisterSuccess] = useState(false)
  const [loginLoading, setLoginLoading] = useState(false)
  const [registerLoading, setRegisterLoading] = useState(false)

  // ─── Login Form ───
  const loginSchema = z.object({
    loginEmail: z.string().email((t('channel.login.error.email_invalid') as string) || 'Invalid email'),
    loginPassword: z.string().min(1, (t('channel.login.error.password_required') as string) || 'Required'),
  })

  type LoginData = z.infer<typeof loginSchema>

  const {
    register: registerLogin,
    handleSubmit: handleLoginSubmit,
    formState: { errors: loginErrors },
  } = useForm<LoginData>({
    resolver: zodResolver(loginSchema),
  })

  const onLogin = async (_data: LoginData) => {
    setLoginLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1200))
    setLoginLoading(false)
    setIsLoggedIn(true)
  }

  // ─── Register Form ───
  const registerSchema = z.object({
    regCompany: z.string().min(1, (t('channel.register.error.required') as string) || 'Required'),
    regBusinessType: z.string().min(1, (t('channel.register.error.required') as string) || 'Required'),
    regRegion: z.string().min(1, (t('channel.register.error.required') as string) || 'Required'),
    regContact: z.string().min(1, (t('channel.register.error.required') as string) || 'Required'),
    regEmail: z.string().email((t('channel.register.error.email_invalid') as string) || 'Invalid email'),
    regPhone: z.string().min(1, (t('channel.register.error.required') as string) || 'Required'),
    regWebsite: z.string().optional(),
    regBrands: z.string().optional(),
    regRevenue: z.string().optional(),
    regWhy: z.string().optional(),
  })

  type RegisterData = z.infer<typeof registerSchema>

  const {
    register: registerForm,
    handleSubmit: handleRegisterSubmit,
    formState: { errors: registerErrors },
    reset: resetRegister,
  } = useForm<RegisterData>({
    resolver: zodResolver(registerSchema),
  })

  const onRegister = async (_data: RegisterData) => {
    setRegisterLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setRegisterLoading(false)
    setRegisterSuccess(true)
    resetRegister()
  }

  const businessTypeOptions = [
    { value: 'distributor', label: t('channel.business_type.distributor') as string },
    { value: 'integrator', label: t('channel.business_type.integrator') as string },
    { value: 'contractor', label: t('channel.business_type.contractor') as string },
    { value: 'ecommerce', label: t('channel.business_type.ecommerce') as string },
    { value: 'retailer', label: t('channel.business_type.retailer') as string },
  ]

  const regionOptions = [
    { value: 'apac', label: t('channel.region.apac') as string },
    { value: 'europe', label: t('channel.region.europe') as string },
    { value: 'na', label: t('channel.region.na') as string },
    { value: 'mea', label: t('channel.region.mea') as string },
    { value: 'latam', label: t('channel.region.latam') as string },
  ]

  const revenueOptions = [
    { value: 'under1m', label: t('channel.revenue.under1m') as string },
    { value: '1to5m', label: t('channel.revenue.1to5m') as string },
    { value: '5to20m', label: t('channel.revenue.5to20m') as string },
    { value: 'over20m', label: t('channel.revenue.over20m') as string },
  ]

  const benefitCards = [
    { icon: <Percent className="w-7 h-7" />, titleKey: 'channel.benefit1.title', descKey: 'channel.benefit1.desc' },
    { icon: <Truck className="w-7 h-7" />, titleKey: 'channel.benefit2.title', descKey: 'channel.benefit2.desc' },
    { icon: <FileText className="w-7 h-7" />, titleKey: 'channel.benefit3.title', descKey: 'channel.benefit3.desc' },
    { icon: <Wrench className="w-7 h-7" />, titleKey: 'channel.benefit4.title', descKey: 'channel.benefit4.desc' },
    { icon: <Globe className="w-7 h-7" />, titleKey: 'channel.benefit5.title', descKey: 'channel.benefit5.desc' },
    { icon: <Headphones className="w-7 h-7" />, titleKey: 'channel.benefit6.title', descKey: 'channel.benefit6.desc' },
    { icon: <Award className="w-7 h-7" />, titleKey: 'channel.benefit7.title', descKey: 'channel.benefit7.desc' },
    { icon: <Shield className="w-7 h-7" />, titleKey: 'channel.benefit8.title', descKey: 'channel.benefit8.desc' },
  ]

  // ─── Dashboard (post-login) ───
  if (isLoggedIn) {
    const actions = [
      { icon: <FileSpreadsheet className="w-8 h-8" />, title: t('channel.action.price') as string },
      { icon: <Package className="w-8 h-8" />, title: t('channel.action.orders') as string },
      { icon: <Megaphone className="w-8 h-8" />, title: t('channel.action.marketing') as string },
      { icon: <BookOpen className="w-8 h-8" />, title: t('channel.action.tech') as string },
    ]

    return (
      <div className="min-h-[100dvh] pt-[72px] bg-[#0A0A0B]">
        <section className="px-6 py-14 md:py-20">
          <div className="max-w-[1000px] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-10"
            >
              <h1 className="font-space font-bold text-[32px] text-[#F5F0EB] mb-2">
                {t('channel.dashboard.welcome') as string}
              </h1>
              <p className="font-inter text-[#A09A92] text-[15px]">
                {t('channel.dashboard.subtitle') as string}
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10"
            >
              {actions.map((a, i) => (
                <motion.button
                  key={i}
                  variants={staggerItem}
                  className="bg-[#121214] border border-[#2A2A2D] rounded-lg p-6 text-left hover:border-[#FFD275] hover:-translate-y-0.5 transition-all group"
                >
                  <div className="text-[#FFD275] mb-4">{a.icon}</div>
                  <h3 className="font-space font-medium text-[16px] text-[#F5F0EB] group-hover:text-[#FFD275] transition-colors">
                    {a.title}
                  </h3>
                  <ChevronRight className="w-4 h-4 text-[#6B6560] mt-3 group-hover:text-[#FFD275] transition-colors" />
                </motion.button>
              ))}
            </motion.div>

            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              onClick={() => setIsLoggedIn(false)}
              className="inline-flex items-center gap-2 px-5 py-3 border border-[#2A2A2D] text-[#A09A92] font-space text-[14px] rounded hover:border-[#EF4444] hover:text-[#EF4444] transition-colors"
            >
              <LogOut className="w-4 h-4" />
              {t('channel.logout') as string}
            </motion.button>
          </div>
        </section>
      </div>
    )
  }

  // ─── Main Channel Page ───
  return (
    <div className="min-h-[100dvh] pt-[72px] bg-[#0A0A0B]">
      {/* ─── Hero ─── */}
      <section className="relative flex flex-col items-center justify-center text-center px-6 py-16 md:py-20">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="font-mono text-[13px] text-[#6B6560] mb-4 tracking-wide"
        >
          {t('channel.hero.breadcrumb') as string}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="font-space font-bold text-[32px] md:text-[48px] text-[#F5F0EB] mb-4"
        >
          {t('channel.hero.title') as string}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="font-inter text-[#A09A92] text-[15px] md:text-[16px] max-w-[600px] leading-relaxed"
        >
          {t('channel.hero.subtitle') as string}
        </motion.p>
      </section>

      {/* ─── Dual-Panel Layout ─── */}
      <section className="px-6 pb-16 md:pb-24">
        <div className="max-w-[1100px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Panel — Login */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-[#121214] border border-[#2A2A2D] rounded-lg p-8 md:p-10 border-l-[3px] border-l-[#FFD275]"
          >
            <div className="mb-6">
              <LogIn className="w-8 h-8 text-[#FFD275] mb-4" />
              <h2 className="font-space font-semibold text-[24px] text-[#F5F0EB] mb-2">
                {t('channel.login.title') as string}
              </h2>
              <p className="font-inter text-[14px] text-[#A09A92]">
                {t('channel.login.subtitle') as string}
              </p>
            </div>

            <form onSubmit={handleLoginSubmit(onLogin)} className="space-y-4">
              <div>
                <label className="block text-[13px] text-[#A09A92] mb-1.5">{t('channel.login.email') as string}</label>
                <input
                  {...registerLogin('loginEmail')}
                  type="email"
                  placeholder={t('channel.login.email.placeholder') as string}
                  className={`w-full px-4 py-3 bg-[#0A0A0B] border ${loginErrors.loginEmail ? 'border-[#EF4444]' : 'border-[#2A2A2D]'} rounded text-[#F5F0EB] text-[14px] placeholder:text-[#4A4A4D] focus:outline-none focus:border-[#FFD275] transition-colors`}
                />
                {loginErrors.loginEmail && (
                  <p className="mt-1 text-[12px] text-[#EF4444] flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {loginErrors.loginEmail.message}
                  </p>
                )}
              </div>
              <div>
                <label className="block text-[13px] text-[#A09A92] mb-1.5">{t('channel.login.password') as string}</label>
                <input
                  {...registerLogin('loginPassword')}
                  type="password"
                  placeholder={t('channel.login.password.placeholder') as string}
                  className={`w-full px-4 py-3 bg-[#0A0A0B] border ${loginErrors.loginPassword ? 'border-[#EF4444]' : 'border-[#2A2A2D]'} rounded text-[#F5F0EB] text-[14px] placeholder:text-[#4A4A4D] focus:outline-none focus:border-[#FFD275] transition-colors`}
                />
                {loginErrors.loginPassword && (
                  <p className="mt-1 text-[12px] text-[#EF4444] flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {loginErrors.loginPassword.message}
                  </p>
                )}
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 accent-[#FFD275] rounded border-[#2A2A2D]" />
                  <span className="font-inter text-[13px] text-[#A09A92]">{t('channel.login.remember') as string}</span>
                </label>
                <a href="#" className="font-inter text-[13px] text-[#6B6560] hover:text-[#FFD275] transition-colors">
                  {t('channel.login.forgot') as string}
                </a>
              </div>

              <button
                type="submit"
                disabled={loginLoading}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#FFD275] text-[#0A0A0B] font-space font-semibold text-[15px] rounded hover:bg-[#E5B85C] transition-colors disabled:opacity-60"
              >
                {loginLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    {t('channel.login.loading') as string}
                  </>
                ) : (
                  <>
                    <LogIn className="w-4 h-4" />
                    {t('channel.login.button') as string}
                  </>
                )}
              </button>
            </form>
          </motion.div>

          {/* Right Panel — Registration */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="bg-[#121214] border border-[#2A2A2D] rounded-lg p-8 md:p-10"
          >
            <div className="mb-6">
              <Briefcase className="w-8 h-8 text-[#6D7B8D] mb-4" />
              <h2 className="font-space font-semibold text-[24px] text-[#F5F0EB] mb-2">
                {t('channel.register.title') as string}
              </h2>
              <p className="font-inter text-[14px] text-[#A09A92]">
                {t('channel.register.subtitle') as string}
              </p>
            </div>

            <AnimatePresence mode="wait">
              {registerSuccess ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-8"
                >
                  <CheckCircle2 className="w-14 h-14 text-[#FFD275] mx-auto mb-4" />
                  <p className="font-space font-medium text-[16px] text-[#F5F0EB]">
                    {t('channel.register.success') as string}
                  </p>
                  <button
                    onClick={() => setRegisterSuccess(false)}
                    className="mt-4 font-inter text-[13px] text-[#FFD275] hover:underline"
                  >
                    {t('channel.register.another') as string}
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleRegisterSubmit(onRegister)}
                  className="space-y-4"
                >
                  <div>
                    <label className="block text-[13px] text-[#A09A92] mb-1.5">
                      {t('channel.register.company') as string} <span className="text-[#FFD275]">*</span>
                    </label>
                    <input
                      {...registerForm('regCompany')}
                      placeholder={t('channel.register.company.placeholder') as string}
                      className={`w-full px-4 py-3 bg-[#0A0A0B] border ${registerErrors.regCompany ? 'border-[#EF4444]' : 'border-[#2A2A2D]'} rounded text-[#F5F0EB] text-[14px] placeholder:text-[#4A4A4D] focus:outline-none focus:border-[#FFD275] transition-colors`}
                    />
                    {registerErrors.regCompany && (
                      <p className="mt-1 text-[12px] text-[#EF4444]">{registerErrors.regCompany.message}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[13px] text-[#A09A92] mb-1.5">
                        {t('channel.register.business_type') as string} <span className="text-[#FFD275]">*</span>
                      </label>
                      <select
                        {...registerForm('regBusinessType')}
                        className={`w-full px-4 py-3 bg-[#0A0A0B] border ${registerErrors.regBusinessType ? 'border-[#EF4444]' : 'border-[#2A2A2D]'} rounded text-[#F5F0EB] text-[14px] focus:outline-none focus:border-[#FFD275] transition-colors appearance-none`}
                      >
                        <option value="">{t('channel.register.business_type.placeholder') as string}</option>
                        {businessTypeOptions.map((o) => (
                          <option key={o.value} value={o.value}>{o.label}</option>
                        ))}
                      </select>
                      {registerErrors.regBusinessType && (
                        <p className="mt-1 text-[12px] text-[#EF4444]">{registerErrors.regBusinessType.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-[13px] text-[#A09A92] mb-1.5">
                        {t('channel.register.region') as string} <span className="text-[#FFD275]">*</span>
                      </label>
                      <select
                        {...registerForm('regRegion')}
                        className={`w-full px-4 py-3 bg-[#0A0A0B] border ${registerErrors.regRegion ? 'border-[#EF4444]' : 'border-[#2A2A2D]'} rounded text-[#F5F0EB] text-[14px] focus:outline-none focus:border-[#FFD275] transition-colors appearance-none`}
                      >
                        <option value="">{t('channel.register.region.placeholder') as string}</option>
                        {regionOptions.map((o) => (
                          <option key={o.value} value={o.value}>{o.label}</option>
                        ))}
                      </select>
                      {registerErrors.regRegion && (
                        <p className="mt-1 text-[12px] text-[#EF4444]">{registerErrors.regRegion.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[13px] text-[#A09A92] mb-1.5">
                        {t('channel.register.contact') as string} <span className="text-[#FFD275]">*</span>
                      </label>
                      <input
                        {...registerForm('regContact')}
                        placeholder={t('channel.register.contact.placeholder') as string}
                        className={`w-full px-4 py-3 bg-[#0A0A0B] border ${registerErrors.regContact ? 'border-[#EF4444]' : 'border-[#2A2A2D]'} rounded text-[#F5F0EB] text-[14px] placeholder:text-[#4A4A4D] focus:outline-none focus:border-[#FFD275] transition-colors`}
                      />
                      {registerErrors.regContact && (
                        <p className="mt-1 text-[12px] text-[#EF4444]">{registerErrors.regContact.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-[13px] text-[#A09A92] mb-1.5">
                        {t('channel.register.phone') as string} <span className="text-[#FFD275]">*</span>
                      </label>
                      <input
                        {...registerForm('regPhone')}
                        placeholder={t('channel.register.phone.placeholder') as string}
                        className={`w-full px-4 py-3 bg-[#0A0A0B] border ${registerErrors.regPhone ? 'border-[#EF4444]' : 'border-[#2A2A2D]'} rounded text-[#F5F0EB] text-[14px] placeholder:text-[#4A4A4D] focus:outline-none focus:border-[#FFD275] transition-colors`}
                      />
                      {registerErrors.regPhone && (
                        <p className="mt-1 text-[12px] text-[#EF4444]">{registerErrors.regPhone.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[13px] text-[#A09A92] mb-1.5">
                        {t('channel.register.email') as string} <span className="text-[#FFD275]">*</span>
                      </label>
                      <input
                        {...registerForm('regEmail')}
                        type="email"
                        placeholder={t('channel.register.email.placeholder') as string}
                        className={`w-full px-4 py-3 bg-[#0A0A0B] border ${registerErrors.regEmail ? 'border-[#EF4444]' : 'border-[#2A2A2D]'} rounded text-[#F5F0EB] text-[14px] placeholder:text-[#4A4A4D] focus:outline-none focus:border-[#FFD275] transition-colors`}
                      />
                      {registerErrors.regEmail && (
                        <p className="mt-1 text-[12px] text-[#EF4444]">{registerErrors.regEmail.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-[13px] text-[#A09A92] mb-1.5">
                        {t('channel.register.website') as string}
                      </label>
                      <input
                        {...registerForm('regWebsite')}
                        placeholder={t('channel.register.website.placeholder') as string}
                        className="w-full px-4 py-3 bg-[#0A0A0B] border border-[#2A2A2D] rounded text-[#F5F0EB] text-[14px] placeholder:text-[#4A4A4D] focus:outline-none focus:border-[#FFD275] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[13px] text-[#A09A92] mb-1.5">
                      {t('channel.register.revenue') as string}
                    </label>
                    <select
                      {...registerForm('regRevenue')}
                      className="w-full px-4 py-3 bg-[#0A0A0B] border border-[#2A2A2D] rounded text-[#F5F0EB] text-[14px] focus:outline-none focus:border-[#FFD275] transition-colors appearance-none"
                    >
                      <option value="">{t('channel.register.revenue.placeholder') as string}</option>
                      {revenueOptions.map((o) => (
                        <option key={o.value} value={o.value}>{o.label}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[13px] text-[#A09A92] mb-1.5">
                      {t('channel.register.brands') as string}
                    </label>
                    <textarea
                      {...registerForm('regBrands')}
                      rows={2}
                      placeholder={t('channel.register.brands.placeholder') as string}
                      className="w-full px-4 py-3 bg-[#0A0A0B] border border-[#2A2A2D] rounded text-[#F5F0EB] text-[14px] placeholder:text-[#4A4A4D] focus:outline-none focus:border-[#FFD275] transition-colors resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[13px] text-[#A09A92] mb-1.5">
                      {t('channel.register.why') as string}
                    </label>
                    <textarea
                      {...registerForm('regWhy')}
                      rows={2}
                      placeholder={t('channel.register.why.placeholder') as string}
                      className="w-full px-4 py-3 bg-[#0A0A0B] border border-[#2A2A2D] rounded text-[#F5F0EB] text-[14px] placeholder:text-[#4A4A4D] focus:outline-none focus:border-[#FFD275] transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={registerLoading}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-[#FFD275] text-[#FFD275] font-space font-semibold text-[15px] rounded hover:bg-[#FFD275] hover:text-[#0A0A0B] transition-colors disabled:opacity-60"
                  >
                    {registerLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        {t('channel.register.loading') as string}
                      </>
                    ) : (
                      t('channel.register.button') as string
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* ─── Partner Benefits ─── */}
      <section className="bg-[#121214] py-14 md:py-20 px-6">
        <div className="max-w-[1100px] mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-space font-bold text-[28px] md:text-[36px] text-[#F5F0EB] text-center mb-12"
          >
            {t('channel.benefits.title') as string}
          </motion.h2>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {benefitCards.map((card, i) => (
              <motion.div
                key={i}
                variants={staggerItem}
                className="bg-[#0A0A0B] border border-[#2A2A2D] rounded-lg p-7 hover:border-[#FFD275] hover:-translate-y-0.5 transition-all"
              >
                <div className="text-[#FFD275] mb-4">{card.icon}</div>
                <h3 className="font-space font-medium text-[16px] text-[#F5F0EB] mb-2">
                  {t(card.titleKey) as string}
                </h3>
                <p className="font-inter text-[14px] text-[#A09A92] leading-relaxed">
                  {t(card.descKey) as string}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── Partner Logos ─── */}
      <section className="py-14 md:py-16 px-6">
        <div className="max-w-[1000px] mx-auto text-center">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-mono text-[12px] text-[#6B6560] tracking-[0.1em] mb-8"
          >
            {t('channel.partners.label') as string}
          </motion.p>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="flex flex-wrap items-center justify-center gap-10 md:gap-12 opacity-40"
          >
            {[1, 2, 3, 4, 5].map((i) => (
              <motion.div
                key={i}
                variants={staggerItem}
                className="h-[40px] w-[120px] bg-[#2A2A2D] rounded flex items-center justify-center"
              >
                <span className="font-space text-[12px] text-[#6B6560]">
                  {t('channel.partners.logo_prefix') as string} {i}
                </span>
              </motion.div>
            ))}
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-inter text-[14px] text-[#A09A92] mt-6 max-w-[500px] mx-auto"
          >
            {t('channel.partners.desc') as string}
          </motion.p>
        </div>
      </section>

      {/* ─── Contact Channel Team ─── */}
      <section className="bg-[#121214] py-14 md:py-20 px-6">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-[700px] mx-auto text-center"
        >
          <h2 className="font-space font-semibold text-[24px] text-[#F5F0EB] mb-4">
            {t('channel.contact.title') as string}
          </h2>
          <p className="font-inter text-[16px] text-[#A09A92] mb-6 leading-relaxed">
            {t('channel.contact.body') as string}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <a
              href="mailto:channel@eagleflash.com"
              className="inline-flex items-center gap-2 font-mono text-[14px] text-[#FFD275] hover:underline"
            >
              <Mail className="w-4 h-4" />
              {t('channel.contact.email') as string}
            </a>
            <a
              href="tel:+8675588888888"
              className="inline-flex items-center gap-2 font-mono text-[14px] text-[#A09A92]"
            >
              <Phone className="w-4 h-4" />
              +86 755 8888 8888
            </a>
          </div>
          <button className="inline-flex items-center gap-2 px-6 py-3 border border-[#FFD275] text-[#FFD275] font-space font-medium text-[14px] rounded hover:bg-[#FFD275] hover:text-[#0A0A0B] transition-colors">
            <MapPin className="w-4 h-4" />
            {t('channel.contact.cta') as string}
          </button>
        </motion.div>
      </section>
    </div>
  )
}
