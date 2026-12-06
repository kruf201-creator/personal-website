/* eslint-disable @next/next/no-img-element -- 로컬 WebP */
import Link from 'next/link';
import { Button, CatalogCard, ProductCard } from '@/components/Editorial';
import { PlayTrack } from '@/components/Player';
import { products, works } from '@/data/catalog';
import { site } from '@/config/site';

export default function Home() {
  return <>
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow hero-label"><span className="signal-dot" /> INDEPENDENT SOUND · SEOUL, KR</p>
        <h1>{site.brand}</h1>
        <p className="hero-intro">Music, visual work and objects<br />from the underground.</p>
        <Button href="/works/">EXPLORE THE ARCHIVE <span aria-hidden="true">↗</span></Button>
      </div>
      <figure className="hero-media">
        <img src="/images/hero.webp" alt="어두운 지하 통로에서 빛을 바라보는 인물" fetchPriority="high" />
        <figcaption><span>FIG. 01 — UNDERPASS SESSIONS</span><Link href="/works/underpass/">VIEW PROJECT ↗</Link></figcaption>
      </figure>
    </section>
    <section className="section">
      <div className="section-head"><div><p className="eyebrow">THE ARCHIVE</p><h2>SELECTED WORKS</h2></div><Link className="text-link" href="/works/">VIEW ALL WORKS ↗</Link></div>
      <div className="grid">{works.slice(0, 3).map(work => <CatalogCard key={work.id} work={work} />)}</div>
    </section>
    <section className="section release">
      <img src={works[0].image} alt="" loading="lazy" />
      <div><p className="eyebrow">LATEST RELEASE / {works[0].note}</p><h2>{works[0].title}</h2><p>{works[0].description}</p><PlayTrack id={works[0].id} /></div>
    </section>
    <section className="section">
      <div className="section-head"><div><p className="eyebrow">STUDIO GOODS</p><h2>MERCHANDISE</h2></div><Link className="text-link" href="/store/">SHOP ALL ↗</Link></div>
      <div className="grid">{products.map(product => <ProductCard key={product.id} product={product} />)}</div>
    </section>
  </>;
}
