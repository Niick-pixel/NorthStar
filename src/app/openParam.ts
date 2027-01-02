import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';

/**
 * `?open=<id>` opens that item's edit window (v0.65): the search box (Ctrl K) finds your own things — a big buy, a
 * goal, a debt, a warranty — and lands on its page with it open. The list may load late, so this waits for it.
 */
export function useOpenParam<T>(items: readonly T[], idOf: (x: T) => string, open: (x: T) => void) {
  const [sp, setSp] = useSearchParams();
  const want = sp.get('open');
  useEffect(() => {
    if (!want) return;
    const hit = items.find((x) => idOf(x) === want);
    if (!hit) return;
    open(hit);
    const next = new URLSearchParams(sp);
    next.delete('open');
    setSp(next, { replace: true });
  }, [want, items]); // eslint-disable-line react-hooks/exhaustive-deps
}
