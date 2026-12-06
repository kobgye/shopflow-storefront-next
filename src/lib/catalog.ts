export interface Product {
  id: number;
  categoryId: number;
  categoryName: string;
  sku: string;
  name: string;
  description: string;
  price: number;
  rating: number;
}

export const CATEGORIES = [
  { id: 1, name: 'Electronics' },
  { id: 2, name: 'Home & Kitchen' },
  { id: 3, name: 'Fitness' },
  { id: 4, name: 'Accessories' },
] as const;

const RAW: Array<[number, string, string, number]> = [
  [1, 'Aurora Wireless Headphones', 'Noise-cancelling over-ear headphones with 40h battery.', 129.99],
  [1, 'Volt 65W USB-C Charger', 'GaN fast charger with two USB-C ports.', 39.5],
  [1, 'PixelView 27" Monitor', 'QHD IPS monitor, 165Hz, HDR400.', 289.0],
  [1, 'MechType K87 Keyboard', 'Hot-swappable mechanical keyboard, gasket mount.', 89.99],
  [1, 'GlidePro Mouse', 'Lightweight 58g wireless gaming mouse.', 59.99],
  [1, 'EchoNest Smart Speaker', 'Room-filling smart speaker with voice assistant.', 74.25],
  [2, 'Terra Stoneware Dinner Set', '16-piece stoneware set, dishwasher safe.', 119.0],
  [2, 'BrewMaster Pour-Over Kit', 'Gooseneck kettle + glass dripper set.', 64.99],
  [2, 'Nordic Oak Desk Lamp', 'Dimmable LED lamp with warm/cool modes.', 49.99],
  [2, 'AromaPure Diffuser', 'Ultrasonic diffuser with 7 ambient lights.', 34.99],
  [2, 'ChefLine Knife Block', '6-piece German steel knife set with block.', 139.0],
  [2, 'CozyThrow Wool Blanket', 'Merino wool throw, 130x180cm.', 79.5],
  [3, 'FlexCore Yoga Mat', '6mm non-slip mat with carry strap.', 29.99],
  [3, 'PowerBand Resistance Set', '5 stackable bands up to 150 lbs total.', 24.99],
  [3, 'TrailBlaze Running Shoes', 'Responsive foam midsole, breathable mesh.', 109.99],
  [3, 'HydraSteel Bottle 1L', 'Vacuum insulated, keeps cold 24h.', 27.5],
  [3, 'PulseTrack Smart Watch', 'AMOLED display, HR + sleep tracking.', 149.99],
  [3, 'GripMax Adjustable Dumbbell', '2.5-24kg quick-dial dumbbell.', 199.0],
  [4, 'Voyager Leather Wallet', 'Full-grain leather bifold with RFID shield.', 54.99],
  [4, 'Metro Canvas Backpack', 'Water-repellent 20L pack with laptop sleeve.', 94.0],
  [4, 'Solstice Sunglasses', 'Polarized acetate frames, UV400.', 69.99],
  [4, 'Heritage Steel Watch', 'Sapphire glass, Japanese movement, 5ATM.', 229.0],
  [4, 'Nomad Travel Organizer', 'Cable & tech organizer, recycled fabric.', 22.99],
  [4, 'AeroKnit Cap', 'Featherlight running cap, UPF 50.', 19.99],
];

export const MOCK_PRODUCTS: Product[] = RAW.map(([categoryId, name, description, price], i) => ({
  id: i + 1,
  categoryId,
  categoryName: CATEGORIES[categoryId - 1].name,
  sku: `SKU-${String(categoryId).padStart(2, '0')}-${String(i + 1).padStart(3, '0')}`,
  name,
  description,
  price,
  rating: 3.9 + ((i * 37) % 11) / 10,
}));

interface ApiProduct {
  id: number;
  categoryId: number;
  sku: string;
  name: string;
  description?: string;
  price: number;
  isActive: boolean;
}

/**
 * Data layer: when NEXT_PUBLIC_API_URL points at a running ShopFlow API
 * (.NET or Node), products are fetched from it with ISR (revalidate 60s).
 * Otherwise the built-in catalog is used, so the storefront always builds
 * and demos standalone.
 */
export async function getProducts(): Promise<Product[]> {
  const base = process.env.NEXT_PUBLIC_API_URL;
  if (base) {
    try {
      const res = await fetch(`${base}/api/products?page=1&pageSize=100`, { next: { revalidate: 60 } });
      if (res.ok) {
        const data = (await res.json()) as { items: ApiProduct[] };
        return data.items
          .filter((p) => p.isActive)
          .map((p) => ({
            id: p.id,
            categoryId: p.categoryId,
            categoryName: CATEGORIES[p.categoryId - 1]?.name ?? 'General',
            sku: p.sku,
            name: p.name,
            description: p.description ?? '',
            price: p.price,
            rating: 4.5,
          }));
      }
    } catch {
      // fall through to the built-in catalog
    }
  }
  return MOCK_PRODUCTS;
}

export async function getProduct(id: number): Promise<Product | undefined> {
  const all = await getProducts();
  return all.find((p) => p.id === id);
}
