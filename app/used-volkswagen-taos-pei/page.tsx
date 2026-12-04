import type { Metadata } from 'next';
import { InventoryLanding } from '@/components/InventoryLanding';
import { taosLanding } from '@/lib/landing';
export const metadata: Metadata = { title: 'Used Volkswagen Taos for Sale in PEI', description: "Browse current used Taos listings, compare prices and kilometres, and ask about the exact vehicle before planning a Charlottetown viewing.", alternates: { canonical: '/used-volkswagen-taos-pei' }, openGraph: { title: 'Used Volkswagen Taos in PEI | DrivePEI', description: "Browse current used Taos listings, compare prices and kilometres, and ask about the exact vehicle before planning a Charlottetown viewing.", url: '/used-volkswagen-taos-pei' } };
export const revalidate = 900;
export default function Page() { return <InventoryLanding content={taosLanding}/>; }
