import { identidadeDoPiloto } from '@/lib/autos/acesso';
import Biblioteca from './Biblioteca';

export const dynamic = 'force-dynamic';

export default async function MeuEspacoPage() {
  return <Biblioteca titularAutos={await identidadeDoPiloto(process.env.AUTOS_LIGADO)} />;
}
