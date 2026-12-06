import { PageTitle } from '@/components/Editorial';
import { ContactForm } from '@/components/MockForms';
import { artist } from '@/data/catalog';
export const metadata = { title: 'Contact' };
export default function Contact() {
  return <div className="page"><PageTitle tag="STUDIO INQUIRIES" title="CONTACT" /><div className="detail"><div className="prose">
    <h2>EMAIL</h2><p>{artist.email} <small>(예시)</small></p><h2>SOCIAL</h2><ul>{artist.social.map(({ label, href }) => <li key={label}>{href ? <a href={href}>{label} ↗</a> : <span>{label} · 준비 중</span>}</li>)}</ul>
  </div><ContactForm /></div></div>;
}
