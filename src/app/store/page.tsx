import { PageTitle, ProductCard } from '@/components/Editorial';
import { products } from '@/data/catalog';
export const metadata = { title: 'Store' };
export default function Store() {
  return <div className="page"><PageTitle tag="STUDIO GOODS" title="STORE" /><div className="grid">
    {products.map(product => <ProductCard key={product.id} product={product} />)}</div></div>;
}
