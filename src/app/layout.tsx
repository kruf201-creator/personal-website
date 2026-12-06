import type { Metadata } from 'next';
import { site } from '@/config/site';
import { Shell } from '@/components/Shell';
import '@/styles/tokens.css';
import '@/styles/global.css';

export const metadata: Metadata = {
  title: { default: site.brand, template: `%s — ${site.brand}` },
  description: site.description,
};

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ko"><body><Shell>{children}</Shell></body></html>;
}
