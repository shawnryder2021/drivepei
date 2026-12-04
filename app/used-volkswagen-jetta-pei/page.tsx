import type { Metadata } from 'next';
import { InventoryLanding } from '@/components/InventoryLanding';
import { jettaLanding } from '@/lib/landing';
export const metadata: Metadata = { title: 'Used Volkswagen Jetta for Sale in PEI', description: "Explore current used Jetta and Jetta GLI listings in PEI. Compare the exact year, transmission, price, kilometres and history before arranging a viewing.", alternates: { canonical: '/used-volkswagen-jetta-pei' }, openGraph: { title: 'Used Volkswagen Jetta in PEI | DrivePEI', description: "Explore current used Jetta and Jetta GLI listings in PEI. Compare the exact year, transmission, price, kilometres and history before arranging a viewing.", url: '/used-volkswagen-jetta-pei' } };
export const revalidate = 900;
export default function Page() { return <InventoryLanding content={jettaLanding}/>; }
