/* eslint-disable @next/next/no-img-element -- 정적 내보내기용으로 최적화한 로컬 WebP 파일 */
import Link from 'next/link';
import type { Product, Work } from '@/data/catalog';
import { price } from '@/data/catalog';

export function Button({ href, children, secondary = false }: { href: string; children: React.ReactNode; secondary?: boolean }) {
  return <Link className={`button${secondary ? ' secondary' : ''}`} href={href}>{children}</Link>;
}

export function PageTitle({ tag, title, children }: { tag: string; title: string; children?: React.ReactNode }) {
  return <header className="page-title"><p className="eyebrow">{tag}</p><h1>{title}</h1>{children}</header>;
}

function Card({ href, image, title, label, video }: { href: string; image: string; title: string; label: string; video?: boolean }) {
  return <Link className="card" href={href}>
    <div className="card-image"><img src={image} alt="" loading="lazy" />{video && <span className="video-mark" aria-hidden="true">▶</span>}</div>
    <p className="eyebrow">{label}</p><h3>{title}<span aria-hidden="true">↗</span></h3>
  </Link>;
}

function WorkCard({ work, video }: { work: Work; video?: boolean }) {
  return <Card href={`/works/${work.id}/`} image={work.image} title={work.title} label={work.note} video={video} />;
}
export function AlbumCard({ work }: { work: Work }) { return <WorkCard work={work} />; }
export function ArtworkCard({ work }: { work: Work }) { return <WorkCard work={work} />; }
export function VideoCard({ work }: { work: Work }) { return <WorkCard work={work} video />; }
export function CatalogCard({ work }: { work: Work }) {
  if (work.category === 'Videos') return <VideoCard work={work} />;
  if (work.category === 'Artwork' || work.category === 'Projects') return <ArtworkCard work={work} />;
  return <AlbumCard work={work} />;
}
export function ProductCard({ product }: { product: Product }) {
  return <Card href={`/store/${product.id}/`} image={product.image} title={product.title} label={price(product.price)} />;
}
