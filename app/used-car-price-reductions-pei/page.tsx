import type { Metadata } from 'next';
import { InventoryChanges } from '@/components/InventoryChanges';
export const metadata: Metadata = { title: 'Used-Car Price Reductions in PEI', description: 'Compare current PEI used vehicles with verified asking-price reductions backed by dated inventory observations. See current prices and inquire by VIN.', alternates: { canonical: '/used-car-price-reductions-pei' } };
export const dynamic = 'force-dynamic';
export default function Page() { return <InventoryChanges kind="reductions" />; }
