import localStockData from '@/data/stock.json';

/**
 * Modular stock disclosure adapter.
 *
 * Development currently reads static sample data from `src/data/stock.json`.
 * When Hostinger-hosted dynamic JSON is approved, replace or extend
 * `fetchStockDisclosure` here without changing any UI components.
 */
export function normalizeStockPayload(payload) {
  const items = Array.isArray(payload?.items) ? payload.items : [];

  return {
    isDevelopmentDummy: Boolean(payload?.isDevelopmentDummy),
    lastUpdated: payload?.lastUpdated || null,
    dataSourceLabel: payload?.dataSourceLabel || 'Pharmacy Stock Disclosure',
    dataNoticeEn: payload?.dataNoticeEn || '',
    dataNoticeHi: payload?.dataNoticeHi || '',
    items: items.map((item, index) => {
      const quantity = Number(item.quantity ?? 0);
      return {
        id: item.id || `ITEM-${index + 1}`,
        medicineName: String(item.medicineName || '').trim(),
        genericName: String(item.genericName || '').trim(),
        manufacturer: String(item.manufacturer || '').trim(),
        category: String(item.category || 'General').trim(),
        packSize: String(item.packSize || '-').trim(),
        quantity: Number.isFinite(quantity) ? quantity : 0,
        inStock: typeof item.inStock === 'boolean' ? item.inStock : quantity > 0,
        mrp: typeof item.mrp === 'number' ? item.mrp : null,
        ptr: typeof item.ptr === 'number' ? item.ptr : null,
        ptc: typeof item.ptc === 'number' ? item.ptc : null,
      };
    }),
  };
}

export function getStaticStockDisclosure() {
  return normalizeStockPayload(localStockData);
}

export async function fetchStockDisclosure(remoteUrl) {
  if (!remoteUrl) {
    return getStaticStockDisclosure();
  }

  const response = await fetch(remoteUrl, { cache: 'no-store' });
  if (!response.ok) {
    throw new Error(`Failed to fetch stock disclosure (${response.status})`);
  }

  const json = await response.json();
  return normalizeStockPayload(json);
}
