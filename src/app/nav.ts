/**
 * Seven sections (Inventory optional), 26 screens. Each section groups related pages as tabs, and a tab can hold
 * views; Settings and Tools live at the bottom left. URLs stay the same, so old links, the command palette and the
 * guided tour keep working.
 */
import { ArrowLeftRight, BarChart3, Compass, CreditCard, LayoutDashboard, Package, PieChart, TrendingUp, type LucideIcon } from 'lucide-react';

export interface Page { to: string; label: string; views?: Page[] }
export interface Section { id: string; label: string; icon: LucideIcon; pages: Page[]; blurb: string; optional?: boolean }

/* v0.67 The new map: 26 screens, at most 5 tabs a section. A tab that merges several old pages lists them as
   `views`: each keeps its own address (old links and bookmarks still work), its tab stays highlighted, and the page
   header shows a switch between them on the right (HeadViews). The first view is the tab's own page. */
const v = (to: string, label: string): Page => ({ to, label });
export const SECTIONS: Section[] = [
  { id: 'home', label: 'Home', icon: LayoutDashboard, blurb: 'Your month at a glance', pages: [{ to: '/', label: 'Overview' }] },
  { id: 'coach', label: 'Coach', icon: Compass, blurb: 'Alerts, your money checkup, and habits: challenges and a journal', pages: [
    { to: '/coach', label: 'Alerts' }, { to: '/coach/checkup', label: 'Checkup' },
    { to: '/coach/challenges', label: 'Habits', views: [v('/coach/challenges', 'Challenges'), v('/coach/journal', 'Journal')] }] },
  { id: 'activity', label: 'Movements', icon: ArrowLeftRight, blurb: 'Every movement (with find and bulk edit), what to review (rules, statement import, recurring since last time) and your bills', pages: [
    { to: '/transactions', label: 'Movements', views: [v('/transactions', 'All'), v('/find', 'Find & edit')] },
    { to: '/review-queue', label: 'To review', views: [v('/review-queue', 'To review'), v('/rules', 'Rules'), v('/import/statement', 'Import statement'), v('/since-last-time', 'Since last time')] },
    { to: '/calendar', label: 'Bills', views: [v('/calendar', 'Calendar'), v('/reports/subscriptions', 'Subscriptions')] }] },
  { id: 'budget', label: 'Plan', icon: PieChart, blurb: 'Your budget, everything you set money aside for (funds, goals, big buys, yearly costs), and what-if scenarios', pages: [
    { to: '/tracker', label: 'Budget', views: [v('/tracker', 'Budget'), v('/targets', 'Targets'), v('/weak-spots', 'Where you overspend'), v('/plan/household', 'Household')] },
    { to: '/goals', label: 'Savings', views: [v('/goals', 'Goals'), v('/funds', 'Funds'), v('/big-buys', 'Big buys'), v('/plan/yearly', 'Yearly costs')] },
    { to: '/plan/what-if', label: 'Scenarios', views: [v('/plan/what-if', 'What if'), v('/plan/windfall', 'Aguinaldo')] }] },
  { id: 'reports', label: 'Reports', icon: BarChart3, blurb: 'Summary, spending and prices, cash flow and income, month and year reviews, and your own reports', pages: [
    { to: '/reports', label: 'Summary' },
    { to: '/reports/spending', label: 'Spending', views: [v('/reports/spending', 'Spending'), v('/reports/prices', 'Prices')] },
    { to: '/reports/cash-flow', label: 'Cash flow', views: [v('/reports/cash-flow', 'Cash flow'), v('/reports/income', 'Income')] },
    { to: '/reports/review', label: 'Review', views: [v('/reports/review', 'Month'), v('/reports/year', 'Year')] },
    { to: '/reports/custom', label: 'My reports' }] },
  { id: 'debts', label: 'Debts & cards', icon: CreditCard, blurb: 'What you owe and are owed, your cards (statements, Tasa Cero), the payoff plan, and balance check-ins', pages: [
    { to: '/debts', label: 'Debts', views: [v('/debts', 'Debts & lending'), v('/people', 'People')] },
    { to: '/reports/statements', label: 'Cards', views: [v('/reports/statements', 'Statements'), v('/tasa-cero', 'Tasa Cero')] },
    { to: '/debts/plan', label: 'Payoff' },
    { to: '/check-in', label: 'Check-in', views: [v('/check-in', 'Balances'), v('/reconcile', 'Statement')] }] },
  { id: 'wealth', label: 'Wealth', icon: TrendingUp, blurb: 'Net worth and accounts (with its history and crossover), retirement, and dollars', pages: [
    { to: '/net-worth', label: 'Net worth', views: [v('/net-worth', 'Net worth'), v('/reports/net-worth', 'History'), v('/crossover', 'Crossover')] },
    { to: '/wealth/pension', label: 'Retirement' }, { to: '/wealth/dollars', label: 'Dollars' }] },
  { id: 'inventory', label: 'Inventory', icon: Package, optional: true, blurb: 'Products, stock and sales', pages: [{ to: '/inventory', label: 'Products' }, { to: '/inventory/sales', label: 'Sales report' }, { to: '/inventory/investment', label: 'Investment' }] },
];

/** Tools: one place for every utility, at the bottom left beside Settings (not a section of the icon row). */
export const TOOLS: Page = { to: '/calculators', label: 'Tools', views: [v('/calculators', 'Calculators'), v('/wealth/warranties', 'Warranties'), v('/import', 'Import workbook')] };

/** Pages that live inside another page (a view switch top right): which tab to highlight. */
const ALIASES: Record<string, string> = {
  '/categories': '/tracker', '/accounts': '/net-worth', '/net-worth/months': '/net-worth', '/review': '/',
  ...Object.fromEntries(SECTIONS.flatMap((s) => s.pages.flatMap((p) => (p.views ?? []).filter((x) => x.to !== p.to).map((x) => [x.to, p.to])))),
};

/** The views of the tab that a path belongs to (empty when the tab has none). */
export function viewsFor(path: string): Page[] {
  const raw = path.replace(/\/$/, '') || '/';
  if (TOOLS.views!.some((x) => x.to === raw)) return TOOLS.views!;
  const tab = ALIASES[raw] ?? raw;
  for (const s of SECTIONS) for (const p of s.pages) if (p.to === tab) return p.views ?? [];
  return [];
}

export const SETTINGS_PATHS = ['/settings'];
export const TOOLS_PATHS = TOOLS.views!.map((x) => x.to);

export const canonicalPath = (path: string) => { const raw = path.replace(/\/$/, '') || '/'; return ALIASES[raw] ?? raw; };

export function sectionFor(path: string): Section | null {
  const raw = path.replace(/\/$/, '') || '/';
  const p = ALIASES[raw] ?? raw;
  return SECTIONS.find((s) => s.pages.some((pg) => pg.to === p)) ?? null;
}

/** Flat list for the command palette: every tab and every view, under its old name too. */
export const ALL_PAGES = [
  ...SECTIONS.flatMap((s) => s.pages.flatMap((p) => [
    { to: p.to, label: s.pages.length > 1 ? p.label : s.label, section: s.label, ready: true },
    ...(p.views ?? []).filter((x) => x.to !== p.to || x.label !== p.label).map((x) => ({ to: x.to, label: x.to === p.to ? `${p.label} · ${x.label}` : x.label, section: `${s.label} › ${p.label}`, ready: true })),
  ])),
  ...TOOLS.views!.map((x) => ({ to: x.to, label: x.label, section: 'Tools', ready: true })),
  { to: '/settings', label: 'Settings', section: 'Settings', ready: true },
  { to: '/categories', label: 'Categories', section: 'Plan › Budget', ready: true },
  { to: '/accounts', label: 'Accounts', section: 'Wealth › Net worth', ready: true },
];
