import { permiteAutos } from '@/lib/autos/acesso';
import Biblioteca from './Biblioteca';

export const dynamic = 'force-dynamic';

export default async function MeuEspacoPage() {
  return <Biblioteca autosDisponivel={await permiteAutos(process.env.AUTOS_LIGADO)} />;
}
