'use client';
import { createContext, useContext, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { price, products, type Product } from '@/data/catalog';

interface Line { id: string; option: string; quantity: number }
const storageKey = 'pw-cart-v1';
const CartContext = createContext<{ lines: Line[]; update: (id: string, option: string, delta: number) => void } | null>(null);

function loadCart(): Line[] {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(storageKey) ?? '[]');
    return Array.isArray(stored) ? stored.filter((line): line is Line =>
      line && products.some(product => product.id === line.id && product.options.includes(line.option)) &&
      Number.isInteger(line.quantity) && line.quantity > 0 && line.quantity <= 99) : [];
  } catch { return []; }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<Line[]>([]);
  const initialized = useRef(false);
  const currentLines = useRef<Line[]>([]);
  useEffect(() => {
    function restore() {
      currentLines.current = loadCart();
      initialized.current = true;
      setLines(currentLines.current);
    }
    const frame = requestAnimationFrame(() => { if (!initialized.current) restore(); });
    function sync(event: StorageEvent) {
      if (event.key === storageKey || event.key === null) restore();
    }
    window.addEventListener('storage', sync);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('storage', sync);
    };
  }, []);
  function update(id: string, option: string, delta: number) {
    const current = initialized.current ? currentLines.current : loadCart();
    const match = current.find(line => line.id === id && line.option === option);
    const remaining = current.filter(line => line !== match);
    const quantity = Math.min(99, (match?.quantity ?? 0) + delta);
    const next = quantity > 0 ? [...remaining, { id, option, quantity }] : remaining;
    try { localStorage.setItem(storageKey, JSON.stringify(next)); } catch { /* 저장 공간 제한 시 현재 화면에 반영 */ }
    initialized.current = true;
    currentLines.current = next;
    setLines(next);
  }
  return <CartContext.Provider value={{ lines, update }}>{children}</CartContext.Provider>;
}

export function CartCount() {
  return useContext(CartContext)?.lines.reduce((sum, line) => sum + line.quantity, 0) ?? 0;
}

export function AddProduct({ product }: { product: Product }) {
  const cart = useContext(CartContext);
  const [option, setOption] = useState(product.options[0]);
  const [message, setMessage] = useState('');
  return <div><label className="field">사이즈 / 옵션<select value={option} onChange={event => { setOption(event.target.value); setMessage(''); }}>{product.options.map(value => <option key={value}>{value}</option>)}</select></label>
    <button className="button" onClick={() => { cart?.update(product.id, option, 1); setMessage(`${option} 옵션이 장바구니에 담겼습니다.`); }}>ADD TO CART <span aria-hidden="true">↗</span></button>
    <p role="status">{message}</p></div>;
}

export function CartContents() {
  const cart = useContext(CartContext);
  const lines = (cart?.lines ?? []).flatMap(line => {
    const product = products.find(item => item.id === line.id);
    return product ? [{ ...line, product }] : [];
  });
  const total = lines.reduce((sum, line) => sum + line.product.price * line.quantity, 0);
  return <>
    {lines.length === 0 && <p>장바구니가 비어 있습니다. <Link className="text-link" href="/store/">스토어로 이동 ↗</Link></p>}
    {lines.map(({ id, option, quantity, product }) => <article className="cart-row" key={JSON.stringify([id, option])}>
      <div><Link href={`/store/${id}/`}><strong>{product.title}</strong></Link><p>{option} · {price(product.price)}</p></div>
      <div className="quantity"><button aria-label={`${product.title} ${option} 수량 감소`} disabled={quantity <= 1} onClick={() => cart?.update(id, option, -1)}>−</button><span>{quantity}</span><button aria-label={`${product.title} ${option} 수량 증가`} disabled={quantity >= 99} onClick={() => cart?.update(id, option, 1)}>+</button></div>
      <button className="text-link" aria-label={`${product.title} ${option} 삭제`} onClick={() => cart?.update(id, option, -quantity)}>삭제</button>
    </article>)}
    <div className="cart-total"><strong>총금액 {price(total)}</strong><button className="button" disabled>CHECKOUT</button><small>프로토타입에서는 결제가 제공되지 않습니다.</small></div>
  </>;
}
