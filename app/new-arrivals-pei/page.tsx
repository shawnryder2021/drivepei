import type { Metadata } from 'next';
import { InventoryChanges } from '@/components/InventoryChanges';
export const metadata: Metadata = { title: 'New Used-Car Arrivals in PEI', description: 'See used vehicles first recorded in DrivePEI’s tracked inventory feed within 14 days. Compare current PEI cars, SUVs and trucks and request a viewing.', alternates: { canonical: '/new-arrivals-pei' } };
export const dynamic = 'force-dynamic';
export default function Page() { return <InventoryChanges kind="arrivals" />; }
