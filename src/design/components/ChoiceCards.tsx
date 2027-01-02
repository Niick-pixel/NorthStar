import type { ReactNode } from 'react';

export type Tone = 'good' | 'watch' | 'over' | 'neutral';

/**
 * Choice cards (v0.66): for a decision whose options need a sentence each (a payoff order, a fix), instead of a
 * plain switch. The chosen card is tinted by what it means: good (green), watch (gold), over (crimson), or neutral.
 * Keyboard: it is a radio group; ← → move and pick.
 */
export function ChoiceCards<T extends string>({ label, value, onChange, options }: {
  label: string; value: T; onChange: (v: T) => void;
  options: { value: T; title: ReactNode; big?: ReactNode; body?: ReactNode; tone?: Tone; tag?: ReactNode }[];
}) {
  const i = options.findIndex((o) => o.value === value);
  return (
    <div className="choice-cards" role="radiogroup" aria-label={label}
      onKeyDown={(e) => {
        const d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
        if (!d) return;
        e.preventDefault();
        const next = options[(i + d + options.length) % options.length]!;
        onChange(next.value);
        (e.currentTarget.querySelectorAll<HTMLElement>('[role="radio"]')[(i + d + options.length) % options.length])?.focus();
      }}>
      {options.map((o) => {
        const on = o.value === value;
        return (
          <button key={o.value} type="button" role="radio" aria-checked={on} tabIndex={on || (i < 0 && o === options[0]) ? 0 : -1}
            className={`choice-card tone-${o.tone ?? 'neutral'} ${on ? 'on' : ''}`} onClick={() => !on && onChange(o.value)}>
            <span className="choice-title">{o.title}{o.tag}</span>
            {o.big !== undefined && <span className="choice-big">{o.big}</span>}
            {o.body !== undefined && <span className="choice-body">{o.body}</span>}
          </button>
        );
      })}
    </div>
  );
}
