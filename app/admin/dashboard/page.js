import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { ADMIN_TOKEN } from '../../../lib/admin-auth';
import DashboardClient from './DashboardClient';

export default function DashboardPage() {
  const tok = cookies().get('adm_tok')?.value;
  if (tok !== ADMIN_TOKEN) redirect('/admin');
  return <DashboardClient />;
}
