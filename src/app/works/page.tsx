import { PageTitle } from '@/components/Editorial';
import { WorksIndex } from '@/components/WorksIndex';
export const metadata = { title: 'Works' };
export default function Works() {
  return <div className="page"><PageTitle tag="THE ARCHIVE" title="WORKS" /><WorksIndex /></div>;
}
