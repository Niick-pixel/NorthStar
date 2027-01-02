import { togglePrivacy } from './Privacy';
import { isPrivate } from '../lib/money';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sheet } from '../ui/Sheet';
import { useQuickAdd } from './QuickAdd';
import { useLock } from './LockGate';
import { useTheme } from './theme';
import { openThemeStudio } from './ThemeStudio';
import { getEngine } from '../sync';
import { lockEnabled } from './lock';
import { pageLabel, useT } from '../i18n';
import { useLedger } from './data';
import { usePref } from './prefs';

interface Cmd { id: string; label: string; hint?: string; keywords?: string; run: () => void }

/** Ctrl/Cmd+K: jump anywhere or run an action without the mouse. */
export function CommandPalette({ pages }: { pages: { to: string; label: string; ready: boolean }[] }) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const nav = useNavigate();
  const qa = useQuickAdd();
  const { lockNow } = useLock();
  const { setTheme, theme } = useTheme();
  const listRef = useRef<HTMLUListElement>(null);
  const t = useT();
  const lang = t.lang();
  const l = useLedger();
  const [warranties] = usePref('warranties');
  const [yearly] = usePref('yearlyCosts');
  const [rules] = usePref('userRules');
  const [reports] = usePref('savedReports');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setOpen((o) => !o); setQ(''); setSel(0); } };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const cmds: Cmd[] = useMemo(() => {
    const close = (fn: () => void) => () => { setOpen(false); fn(); };
    return [
      { id: 'add', label: t('qa.title'), hint: 'N', keywords: 'new expense income quick', run: close(() => qa.open()) },
      ...pages.filter((p) => p.ready).map((p) => ({ id: `go${p.to}`, label: t('palette.goTo', { page: pageLabel(p) }), keywords: `${p.to} ${p.label}`, run: close(() => nav(p.to)) })),
      { id: 'export', label: 'Export to Excel / CSV / PDF', keywords: 'reports download print', run: close(() => nav('/reports')) },
      { id: 'confirm', label: 'Confirm pending bills & pay', keywords: 'reminders recurring', run: close(() => nav('/bills')) },
      { id: 'statement', label: 'Enter statement balances', keywords: 'reconcile net worth bank', run: close(() => nav('/net-worth')) },
      { id: 'save', label: 'Save to data folder now', keywords: 'sync onedrive', run: close(() => void getEngine()?.syncNow()) },
      { id: 'theme', label: theme === 'dark' ? t('palette.toLight') : t('palette.toDark'), keywords: 'theme appearance', run: close(() => setTheme(theme === 'dark' ? 'light' : 'dark')) },
      { id: 'privacy', label: isPrivate() ? 'Show amounts (privacy mode off)' : 'Hide amounts (privacy mode)', keywords: 'privacy hide amounts private blur secret ocultar montos', run: close(togglePrivacy) },
      { id: 'theme-studio', label: t('palette.themeStudio'), keywords: 'theme studio accent colour color font type look appearance wallpaper', run: close(openThemeStudio) },
      ...(lockEnabled() ? [{ id: 'lock', label: 'Lock Northstar Economy now', keywords: 'pin security', run: close(lockNow) }] : []),
    ];
  }, [pages, qa, nav, lockNow, setTheme, theme, lang]); // eslint-disable-line react-hooks/exhaustive-deps

  // v0.65: your own things are findable. Typing "tv" finds the big buy called TV and opens it.
  const mine: Cmd[] = useMemo(() => {
    const go = (to: string) => () => { setOpen(false); nav(to); };
    const out: Cmd[] = [];
    for (const g of l.goals) if (!g.archived) out.push({ id: `goal-${g.id}`, label: g.name, hint: g.bigBuy ? 'Big buy' : 'Goal', keywords: g.bigBuy ? 'big buy wish' : 'goal savings', run: go(`${g.bigBuy ? '/big-buys' : '/goals'}?open=${g.id}`) });
    for (const d of l.debts) out.push({ id: `debt-${d.id}`, label: d.creditor, hint: d.status === 'paid' ? 'Debt · paid off' : 'Debt', keywords: 'debt owe loan person', run: go(`/debts?open=${d.id}`) });
    for (const p of l.pots) if (!p.archived) out.push({ id: `pot-${p.id}`, label: p.name, hint: 'Fund', keywords: 'fund pot set apart', run: go('/funds') });
    for (const a of l.accounts) if (!a.archived) out.push({ id: `acc-${a.id}`, label: a.name, hint: 'Account', keywords: 'account card bank', run: go(`/transactions?account=${a.id}`) });
    for (const w of warranties.items) out.push({ id: `war-${w.id}`, label: w.item, hint: 'Warranty', keywords: `warranty receipt ${w.shop ?? ''}`, run: go(`/wealth/warranties?open=${w.id}`) });
    for (const c of yearly.items) out.push({ id: `yc-${c.id}`, label: c.name, hint: 'Yearly cost', keywords: 'yearly cost marchamo', run: go(`/plan/yearly?open=${c.id}`) });
    for (const r of rules) out.push({ id: `rule-${r.id}`, label: r.name, hint: 'Rule', keywords: 'rule automatic', run: go(`/rules?open=${r.id}`) });
    for (const r of reports) out.push({ id: `rep-${r.id}`, label: r.name, hint: 'My report', keywords: 'report saved', run: go('/reports/custom') });
    return out;
  }, [l.goals, l.debts, l.pots, l.accounts, warranties, yearly, rules, reports, nav]);

  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  const match = (c: Cmd) => terms.every((t) => `${c.label} ${c.hint ?? ''} ${c.keywords ?? ''}`.toLowerCase().includes(t));
  const results = [...cmds.filter(match), ...(terms.length ? mine.filter(match).slice(0, 12) : [])];
  useEffect(() => { setSel(0); }, [q]);
  useEffect(() => { listRef.current?.querySelector<HTMLElement>(`[data-i="${sel}"]`)?.scrollIntoView({ block: 'nearest' }); }, [sel]);

  return (
    <Sheet open={open} onClose={() => setOpen(false)} title={t('palette.title')}>
      <input
        className="input" data-autofocus role="combobox" aria-expanded="true" aria-controls="cmd-list" aria-activedescendant={results[sel] ? `cmd-${results[sel]!.id}` : undefined}
        aria-label={t('palette.searchAria')} placeholder={t('palette.placeholder')} value={q} onChange={(e) => setQ(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(results.length - 1, s + 1)); }
          if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(0, s - 1)); }
          if (e.key === 'Enter') { e.preventDefault(); results[sel]?.run(); }
        }}
      />
      <ul id="cmd-list" ref={listRef} role="listbox" aria-label="Commands" style={{ listStyle: 'none', margin: '10px 0 0', padding: 0, maxHeight: 360, overflow: 'auto', display: 'grid', gap: 2 }}>
        {results.length === 0 && <li className="muted small" style={{ padding: 10 }}>{t('palette.none', { q })}</li>}
        {results.map((c, i) => (
          <li key={c.id} id={`cmd-${c.id}`} data-i={i} role="option" aria-selected={i === sel} onMouseEnter={() => setSel(i)} onClick={c.run}
            style={{ padding: '10px 12px', borderRadius: 'var(--r-small)', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', background: i === sel ? 'var(--accent-soft)' : undefined }}>
            <span>{c.label}</span>{c.hint && <kbd className="small muted">{c.hint}</kbd>}
          </li>
        ))}
      </ul>
      <p className="small muted" style={{ margin: '10px 0 0' }}>{t('palette.keys')}</p>
    </Sheet>
  );
}
