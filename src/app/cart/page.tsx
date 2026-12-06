import { PageTitle } from '@/components/Editorial';
import { CartContents } from '@/components/Cart';
export const metadata = { title: 'Cart' };
export default function Cart() {
  return <div className="page"><PageTitle tag="STUDIO GOODS" title="CART" /><CartContents /></div>;
}
