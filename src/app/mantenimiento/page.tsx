import { redirect } from 'next/navigation';

export const dynamic = 'force-dynamic';

export default function Mantenimiento() {
  redirect('/documentos/documento-1.pdf?v=2');
}
