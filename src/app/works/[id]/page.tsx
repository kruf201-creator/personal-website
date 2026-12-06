/* eslint-disable @next/next/no-img-element -- 로컬 WebP */
import { notFound } from 'next/navigation';
import { Button, PageTitle } from '@/components/Editorial';
import { PlayTrack } from '@/components/Player';
import { works } from '@/data/catalog';
type Props = { params: Promise<{ id: string }> };
export function generateStaticParams() { return works.map(({ id }) => ({ id })); }
export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const item = works.find(work => work.id === id);
  return { title: item?.title };
}
export default async function WorkDetail({ params }: Props) {
  const { id } = await params;
  const work = works.find(item => item.id === id);
  if (!work) notFound();
  return <div className="page"><PageTitle tag={`${work.category} / ${work.note}`} title={work.title} />
    <div className="detail">
      {work.video ? <video controls playsInline preload="metadata" poster={work.image} src={work.video} /> : <img src={work.image} alt={`${work.title} 커버 이미지`} />}
      <div className="prose"><p>{work.description}</p>{work.audio && <PlayTrack id={work.id} />} <Button href="/works/" secondary>← WORKS</Button></div>
    </div></div>;
}
