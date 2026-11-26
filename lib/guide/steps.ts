import type { GuideSteps } from './Guide'

// One fixed English line per screen; bubble text must match the recorded clip exactly.
const CLIP_EXT = '.wav'
const clip = (id: string) => '/clips/' + id + CLIP_EXT

const TEXT: Record<string, string> = {
  welcome: 'Welcome to Fee Manager. This dashboard shows your students, collections, and pending fees at a glance.',
  dashboard: "See this month's collection, pending and overdue fees here, and send reminders for unpaid fees.",
  students: 'Add students with their batch and monthly fee. Tap a student to view or edit details.',
  batches: 'Create batches with course, teacher, timing, and default monthly fee.',
  fees: 'Create the monthly fee for a batch or a single student with optional discount and due date.',
  payments: 'Record each fee payment here. Installments are fine, and you can share a receipt.',
  pending: 'Every unpaid and overdue fee appears here. Tap Send reminder to open a ready WhatsApp message.',
  reports: 'Download monthly CSV or PDF reports of your payments and expenses.',
  expenses: 'Record institute expenses here so your reports show the real profit.',
  attendance: 'Mark daily attendance for a batch and download date-wise or monthly attendance PDFs.',
  backup: 'Download a full backup of your records here. Restoring replaces current data, so download first.',
  plan: 'Check your plan and renew it here. UPI payments are reviewed before activation.',
  support: 'Send an issue to the app owner here. Your student data is not included unless you write it.',
  settings: 'Set your institute name, language, and dark or light theme here.',
  superadmin: 'Review customers, plans, and payment requests here. This owner console is visible only to you.',
}

const PAGE_TO_ID: Record<string, string> = {
  Dashboard: 'dashboard',
  Students: 'students',
  Batches: 'batches',
  Fees: 'fees',
  Payments: 'payments',
  'Pending Fees': 'pending',
  Reports: 'reports',
  Expenses: 'expenses',
  Attendance: 'attendance',
  Backup: 'backup',
  Plan: 'plan',
  'Plans / Purchase': 'plan',
  Support: 'support',
  'Coaching Settings': 'settings',
  'Super Admin': 'superadmin',
}

export function feeGuideSteps(welcomed: boolean): GuideSteps {
  const out: GuideSteps = {}
  for (const [page, id] of Object.entries(PAGE_TO_ID)) {
    const useId = page === 'Dashboard' && !welcomed ? 'welcome' : id
    out[page] = { text: TEXT[useId], audio: clip(useId) }
  }
  return out
}
