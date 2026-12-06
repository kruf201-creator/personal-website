'use client';
import { useState } from 'react';
import { CatalogCard } from './Editorial';
import { categories, works } from '@/data/catalog';
export function WorksIndex() {
  const [active, setActive] = useState<string>('All');
  return <>
    <div className="filters" aria-label="작업물 분류">{['All', ...categories].map(category =>
      <button key={category} aria-pressed={active === category} onClick={() => setActive(category)}>{category}</button>)}</div>
    <div className="grid">{works.filter(work => active === 'All' || work.category === active).map(work => <CatalogCard key={work.id} work={work} />)}</div>
  </>;
}
