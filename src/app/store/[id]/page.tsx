/* eslint-disable @next/next/no-img-element -- 로컬 WebP */
import { notFound } from 'next/navigation';
import { PageTitle } from '@/components/Editorial';
import { AddProduct } from '@/components/Cart';
import { price, products } from '@/data/catalog';
type Props = { params: Promise<{ id: string }> };
export function generateStaticParams() { return products.map(({ id }) => ({ id })); }
export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  return { title: products.find(product => product.id === id)?.title };
}
export default async function ProductDetail({ params }: Props) {
  const { id } = await params;
  const product = products.find(item => item.id === id);
  if (!product) notFound();
  return <div className="page"><PageTitle tag="STUDIO GOODS" title={product.title} /><div className="detail">
    <img src={product.image} alt={`${product.title} 상품 이미지`} /><div className="prose"><h2>{price(product.price)}</h2><p>{product.description}</p><AddProduct product={product} /></div>
  </div></div>;
}
