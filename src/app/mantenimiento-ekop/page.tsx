import { redirect } from 'next/navigation';

export const dynamic = 'force-dynamic';

export default function MantenimientoEkop() {
  redirect('/documentos/documento-2.pdf?v=2');
}
