import store from '@/data/store.json';
import copyMap from '@/data/copy.json';
import { getStaticStockDisclosure } from '@/lib/stockSource';
import PharmacyApp from '@/components/PharmacyApp';

export default function HomePage() {
  const stockData = getStaticStockDisclosure();

  return (
    <PharmacyApp store={store} copyMap={copyMap} stockData={stockData} />
  );
}
