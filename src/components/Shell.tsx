'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { site } from '@/config/site';
import { works, products } from '@/data/catalog';
import { CartCount, CartProvider } from './Cart';
import { Modal } from './Modal';
import { PlayerProvider } from './Player';

function Navigation({ close }: { close?: () => void }) {
  const path = usePathname().replace(/\/$/, '') || '/';
  return <nav aria-label="주 메뉴">{site.nav.map(({ href, label }) => {
    const base = href.replace(/\/$/, '') || '/';
    const active = base === '/' ? path === base : path === base || path.startsWith(base + '/');
    return <Link href={href} key={href} onClick={close} aria-current={active ? 'page' : undefined}>{label}</Link>;
  })}</nav>;
}

function Search({ close }: { close: () => void }) {
  const [query, setQuery] = useState('');
  const term = query.trim().toLowerCase();
  const matches = [...works.map(item => ({ ...item, href: `/works/${item.id}/`, type: item.category })),
    ...products.map(item => ({ ...item, href: `/store/${item.id}/`, type: 'Store' }))]
    .filter(item => `${item.title} ${item.type} ${item.description}`.toLowerCase().includes(term));
  return <Modal title="SEARCH" close={close}>
    <label className="field">작업물 및 상품 검색<input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search the archive…" /></label>
    {term && (matches.length ? matches.map(item => <Link className="list-row" href={item.href} key={item.href} onClick={close}>{item.title}<span>{item.type} ↗</span></Link>) : <p role="status">일치하는 결과가 없습니다.</p>)}
  </Modal>;
}

function Header() {
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  return <header className="header">
    <Link className="brand" href="/" aria-label={`${site.brand} 홈`}><span aria-hidden="true">{site.mark}</span>{site.brand}</Link>
    <div className="desktop-nav"><Navigation /></div>
    <div className="header-tools">
      <button aria-label="검색" onClick={() => setSearch(true)}><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="5.5" /><path d="m15 15 5 5" /></svg></button>
      <Link className="account" aria-label="로그인" href="/login/"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3" /><path d="M5 20v-2a7 5 0 0 1 14 0v2" /></svg></Link>
      <Link className="cart-link" href="/cart/" aria-label="장바구니"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l1 12H4L5 8Z M9 9V6a3 3 0 0 1 6 0v3" /></svg><CartCount /></Link>
      <button className="mobile-menu" aria-label="메뉴 열기" aria-haspopup="dialog" onClick={() => setMenu(true)}>☰</button>
    </div>
    {menu && <Modal title="MENU" close={() => setMenu(false)}><div className="mobile-nav"><Navigation close={() => setMenu(false)} /><Link href="/login/" onClick={() => setMenu(false)}>Log in</Link></div></Modal>}
    {search && <Search close={() => setSearch(false)} />}
  </header>;
}

function Footer() {
  return <footer className="footer"><Link className="brand" href="/"><span aria-hidden="true">{site.mark}</span>{site.brand}</Link>
    <span>{site.title} / VER {site.version}</span><Link href="/contact/">CONTACT ↗</Link></footer>;
}

export function Shell({ children }: { children: React.ReactNode }) {
  return <CartProvider><PlayerProvider><a className="skip" href="#main">본문으로 이동</a><Header /><main id="main">{children}</main><Footer /></PlayerProvider></CartProvider>;
}
