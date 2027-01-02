import { MoreHorizontal } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

export interface ItemAction { label: string; run: () => void | Promise<void>; danger?: boolean }

/**
 * The same ⋯ menu on everything you create (v0.65): Edit · (extra actions) · Remove. Removing is never hidden
 * inside an edit window again; pair it with `removeAudited` / `offerUndo` (app/undo.ts) so it can be undone.
 * The menu is a small calm, solid popover portaled to <body> (a card may clip it). Not glass: at this size the
 * dialog preset's 38 px bevel bent the words under it until "Edit" was unreadable. Its position is measured when
 * it opens, in the click handler, never during render.
 */
export function ItemMenu({ name, onEdit, onRemove, actions = [] }: {
  name: string; onEdit?: () => void; onRemove?: () => void | Promise<void>; actions?: ItemAction[];
}) {
  const [at, setAt] = useState<{ top: number; right: number } | null>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const box = useRef<HTMLDivElement>(null);

  const items: ItemAction[] = [
    ...(onEdit ? [{ label: 'Edit', run: onEdit }] : []),
    ...actions,
    ...(onRemove ? [{ label: 'Remove', run: onRemove, danger: true }] : []),
  ];

  useEffect(() => {
    if (!at) return;
    const close = (e: Event) => { if (e.type === 'keydown' && (e as KeyboardEvent).key !== 'Escape') return; if (e.type === 'pointerdown' && box.current?.contains(e.target as Node)) return; setAt(null); if (e.type === 'keydown') btn.current?.focus(); };
    window.addEventListener('pointerdown', close, true);
    window.addEventListener('keydown', close);
    window.addEventListener('resize', close);
    document.addEventListener('scroll', close, true);
    box.current?.querySelector<HTMLElement>('[role="menuitem"]')?.focus();
    return () => { window.removeEventListener('pointerdown', close, true); window.removeEventListener('keydown', close); window.removeEventListener('resize', close); document.removeEventListener('scroll', close, true); };
  }, [at]);

  const open = () => {
    if (at) { setAt(null); return; }
    const r = btn.current!.getBoundingClientRect();
    setAt({ top: r.bottom + 6, right: Math.max(8, window.innerWidth - r.right) });
  };

  return (
    <>
      <button ref={btn} type="button" className="item-menu-btn" aria-label={`More for ${name}`} aria-haspopup="menu" aria-expanded={!!at} onClick={open}>
        <MoreHorizontal size={16} aria-hidden />
      </button>
      {at && createPortal(
        <div ref={box} className="item-menu" role="menu" aria-label={name} style={{ top: at.top, right: at.right }}
          onKeyDown={(e) => {
            if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
            e.preventDefault();
            const list = [...(box.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? [])];
            const i = list.indexOf(document.activeElement as HTMLElement);
            list[(i + (e.key === 'ArrowDown' ? 1 : list.length - 1)) % list.length]?.focus();
          }}>
          {items.map((a) => (
            <button key={a.label} type="button" role="menuitem" className={a.danger ? 'danger' : undefined}
              onClick={() => { setAt(null); void a.run(); }}>{a.label}</button>
          ))}
        </div>,
        document.body,
      )}
    </>
  );
}
