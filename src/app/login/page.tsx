import { PageTitle } from '@/components/Editorial';
import { AccountForm } from '@/components/MockForms';
export const metadata = { title: 'Login' };
export default function Login() {
  return <div className="page"><PageTitle tag="STUDIO ACCOUNT" title="ACCOUNT" /><AccountForm /></div>;
}
