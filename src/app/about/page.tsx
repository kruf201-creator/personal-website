/* eslint-disable @next/next/no-img-element -- 로컬 WebP */
import { PageTitle } from '@/components/Editorial';
import { artist } from '@/data/catalog';
export const metadata = { title: 'About' };
export default function About() {
  return <div className="page"><PageTitle tag={artist.location} title="ABOUT" />
    <div className="detail"><img src={artist.image} alt="LOW SIGNAL 프로필 이미지" /><div className="prose">
      <h2>ARTIST</h2><p>{artist.artistBio}</p><h2>PRODUCER</h2><p>{artist.producerBio}</p>
      <h2>HISTORY</h2><ul>{artist.history.map(entry => <li key={entry}>{entry}</li>)}</ul></div></div>
  </div>;
}
