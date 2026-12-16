import { startTransition, useDeferredValue, useId, useMemo, useState } from 'react';
import { CATEGORY_LABEL, PROJECTS, type Category } from '../data/projects';
import { ArchiveCard } from '../components/ProjectCards';
import { PageTransition } from '../transitions/PageTransition';
import './ArchivePage.css';

/* Filters are justified by the catalogue: V1 types (design / AI / project) plus the one photography entry.
   Changing a filter runs in startTransition so the keyed list boundaries animate (list identity). */
type Filter = 'all' | Category | 'built';
const FILTERS: ReadonlyArray<{ id: Filter; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'built', label: 'Full cases' },
  { id: 'design', label: CATEGORY_LABEL.design },
  { id: 'ai', label: CATEGORY_LABEL.ai },
  { id: 'photo', label: CATEGORY_LABEL.photo },
  { id: 'other', label: CATEGORY_LABEL.other },
];
const matches = (f: Filter, p: (typeof PROJECTS)[number]) => f === 'all' || (f === 'built' ? p.built : p.category === f);
const COUNTS = Object.fromEntries(FILTERS.map((f) => [f.id, PROJECTS.filter((p) => matches(f.id, p)).length])) as Record<Filter, number>;

export function ArchivePage() {
  const [filter, setFilter] = useState<Filter>('all');
  const [query, setQuery] = useState('');
  const searchId = useId();
  const q = useDeferredValue(query.trim().toLowerCase());

  const shown = useMemo(
    () => PROJECTS.map((p, i) => ({ p, n: i + 1 })).filter(({ p }) => matches(filter, p) && (!q || p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q))),
    [filter, q],
  );
  const reset = () => startTransition(() => { setFilter('all'); setQuery(''); });

  return (
    <PageTransition>
      <div className="page archive s-paper">
        <div className="wrap">
          <header className="archive__head">
            <p className="eyebrow"><b>Archive / Index of 14</b></p>
            <h1 className="disp archive__h">All <span className="ser">projects</span></h1>
            <p className="muted archive__p">Every project in the V1 catalogue. Three are built as full cases; the other eleven are samples with no detail page in this prototype.</p>
          </header>

          <div className="tools-row">
            <div className="chips-row" role="group" aria-label="Filter projects by type">
              {FILTERS.map((f) => (
                <button key={f.id} type="button" className="fchip" aria-pressed={filter === f.id} onClick={() => startTransition(() => setFilter(f.id))}>
                  {f.label} <span className="mono">{COUNTS[f.id]}</span>
                </button>
              ))}
            </div>
            <div className="search">
              <label htmlFor={searchId} className="mono">Search</label>
              <input id={searchId} type="search" name="q" autoComplete="off" spellCheck={false} placeholder="Name or description…" value={query}
                onChange={(e) => setQuery(e.target.value)} />
            </div>
          </div>

          <p className="mono archive__count" role="status" aria-live="polite">Showing {shown.length} of {PROJECTS.length} projects</p>

          {shown.length === 0 ? (
            <div className="empty" role="group" aria-label="No results">
              <p className="disp empty__h">Nothing in this reel</p>
              <p className="muted">No project matches this filter and search.</p>
              <button type="button" className="btn" onClick={reset}>Reset filters</button>
            </div>
          ) : (
            <ul className="agrid">
              {shown.map(({ p, n }) => <ArchiveCard key={p.slug} p={p} n={n} />)}
            </ul>
          )}
        </div>
      </div>
    </PageTransition>
  );
}
