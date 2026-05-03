import { z } from 'zod'

/* ─────────────────────────── Types ─────────────────────────── */

export const leadSchema = z.object({
  id: z.string(),
  companyName: z.string().min(2),
  contactPerson: z.string().min(1),
  jobTitle: z.string().optional(),
  mobile: z.string().min(1),
  email: z.string().email(),
  country: z.string().min(1),
  scenarios: z.array(z.string()),
  budget: z.string().min(1),
  delivery: z.string().min(1),
  scale: z.string().optional(),
  lumenReq: z.string().optional(),
  runtimeReq: z.string().optional(),
  protectionLevel: z.string().optional(),
  colorTemp: z.string().optional(),
  environmentDesc: z.string().optional(),
  notes: z.string().optional(),
  status: z.enum(['new', 'reviewing', 'contacted', 'proposed', 'sample_sent', 'closed']),
  createdAt: z.string(),
  updatedAt: z.string(),
})

export type Lead = z.infer<typeof leadSchema>

export const channelUserSchema = z.object({
  email: z.string().email(),
  company: z.string(),
  contactName: z.string(),
  region: z.string(),
  businessType: z.string(),
  token: z.string(),
  loggedInAt: z.string(),
})

export type ChannelUser = z.infer<typeof channelUserSchema>

export const productSchema = z.object({
  id: z.string(),
  name: z.string(),
  category: z.string(),
  specs: z.record(z.string(), z.string()),
  imageUrl: z.string().optional(),
  createdAt: z.string(),
})

export type Product = z.infer<typeof productSchema>

export const caseSchema = z.object({
  id: z.string(),
  title: z.string(),
  industry: z.string(),
  description: z.string(),
  location: z.string(),
  year: z.number(),
  imageUrl: z.string().optional(),
  createdAt: z.string(),
})

export type Case = z.infer<typeof caseSchema>

/* ─────────────────────────── Helpers ─────────────────────────── */

function generateId(prefix: string): string {
  const year = new Date().getFullYear()
  const random = Math.floor(1000 + Math.random() * 9000)
  return `${prefix}-${year}-${random}`
}

function getStorage<T>(key: string): T[] {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T[]) : []
  } catch {
    return []
  }
}

function setStorage<T>(key: string, data: T[]): void {
  localStorage.setItem(key, JSON.stringify(data))
}

/* ─────────────────────────── Leads ─────────────────────────── */

export function saveLead(leadData: Omit<Lead, 'id' | 'status' | 'createdAt' | 'updatedAt'>): Lead {
  const now = new Date().toISOString()
  const lead: Lead = {
    ...leadData,
    id: generateId('EFQ'),
    status: 'new',
    createdAt: now,
    updatedAt: now,
  }
  const leads = getStorage<Lead>('crm-leads')
  leads.unshift(lead)
  setStorage('crm-leads', leads)
  return lead
}

export function getLeads(): Lead[] {
  return getStorage<Lead>('crm-leads')
}

/* ─────────────────────────── Products ─────────────────────────── */

export function saveProduct(product: Omit<Product, 'id' | 'createdAt'>): Product {
  const now = new Date().toISOString()
  const newProduct: Product = {
    ...product,
    id: generateId('PROD'),
    createdAt: now,
  }
  const products = getStorage<Product>('product-library')
  products.unshift(newProduct)
  setStorage('product-library', products)
  return newProduct
}

export function getProducts(): Product[] {
  return getStorage<Product>('product-library')
}

/* ─────────────────────────── Cases ─────────────────────────── */

export function saveCase(caseData: Omit<Case, 'id' | 'createdAt'>): Case {
  const now = new Date().toISOString()
  const newCase: Case = {
    ...caseData,
    id: generateId('CASE'),
    createdAt: now,
  }
  const cases = getStorage<Case>('case-library')
  cases.unshift(newCase)
  setStorage('case-library', cases)
  return newCase
}

export function getCases(): Case[] {
  return getStorage<Case>('case-library')
}

/* ─────────────────────────── Channel Auth ─────────────────────────── */

export function saveChannelUser(user: Omit<ChannelUser, 'token' | 'loggedInAt'>): ChannelUser {
  const now = new Date().toISOString()
  const channelUser: ChannelUser = {
    ...user,
    token: `tok_${Math.random().toString(36).slice(2)}_${Date.now()}`,
    loggedInAt: now,
  }
  localStorage.setItem('channel-auth', JSON.stringify(channelUser))
  return channelUser
}

export function getChannelUser(): ChannelUser | null {
  try {
    const raw = localStorage.getItem('channel-auth')
    return raw ? (JSON.parse(raw) as ChannelUser) : null
  } catch {
    return null
  }
}

export function logoutChannelUser(): void {
  localStorage.removeItem('channel-auth')
}

export function isChannelLoggedIn(): boolean {
  return getChannelUser() !== null
}
