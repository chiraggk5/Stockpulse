import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pool, closePool } from '../src/db/pool.js';

export const DEMO_SALE_ID = '11111111-1111-4111-8111-111111111111';

export const DEMO_USERS = [
  { id: 'aaaa1111-1111-4111-8111-111111111101', email: 'alex@stockpulse.io', name: 'Alex Chen', role: 'buyer', password: 'demo-password' },
  { id: 'aaaa1111-1111-4111-8111-111111111102', email: 'maya@stockpulse.io', name: 'Maya Patel', role: 'buyer', password: 'demo-password' },
  { id: 'aaaa1111-1111-4111-8111-111111111199', email: 'admin@stockpulse.io', name: 'Store Admin', role: 'admin', password: 'admin-password' },
];

export const DEMO_PRODUCTS = [
  { id: '22222222-2222-4222-8222-222222222201', sku: 'SP-KB-001', category: 'Keyboards', name: 'Pulse65 Mechanical Keyboard', description: 'CNC aluminum 65% board with hot-swap tactile switches and gasket mount.', price_cents: 14900, total_stock: 50, image_url: '/images/kb-pulse65.jpg' },
  { id: '22222222-2222-4222-8222-222222222202', sku: 'SP-HD-002', category: 'Audio', name: 'Studio ANC Headphones', description: 'Adaptive noise cancellation with 40-hour battery and lossless USB-C audio.', price_cents: 22900, total_stock: 25, image_url: '/images/hd-studio-anc.jpg' },
  { id: '22222222-2222-4222-8222-222222222203', sku: 'SP-MS-003', category: 'Keyboards', name: 'Ultralight 4K Wireless Mouse', description: '49g magnesium shell engineered for precision with 4000Hz polling receiver.', price_cents: 9900, total_stock: 15, image_url: '/images/ms-ultralight.jpg' },
  { id: '22222222-2222-4222-8222-222222222204', sku: 'SP-MN-004', category: 'Displays & Video', name: '27" OLED 240Hz Monitor', description: 'Ultra-thin bezel-less OLED panel with 0.03ms response and sculpted stand.', price_cents: 69900, total_stock: 8, image_url: '/images/mn-oled27.jpg' },
  { id: '22222222-2222-4222-8222-222222222205', sku: 'SP-DK-005', category: 'Accessories & Power', name: 'Thunderbolt 4 Pro Dock', description: 'Precision-milled aluminum hub with 96W host charging and dual 4K60 output.', price_cents: 18900, total_stock: 30, image_url: '/images/dk-tb4.jpg' },
  { id: '22222222-2222-4222-8222-222222222206', sku: 'SP-CH-006', category: 'Accessories & Power', name: 'GaN 140W Travel Charger', description: 'Pocket-sized three-port USB-C PD 3.1 power cube with smart thermal control.', price_cents: 6900, total_stock: 40, image_url: '/images/ch-gan140.jpg' },
  { id: '22222222-2222-4222-8222-222222222207', sku: 'SP-MC-007', category: 'Audio', name: 'Broadcast USB-C Condenser Mic', description: 'Cardioid studio condenser capsule with integrated aluminum desk stand.', price_cents: 12900, total_stock: 20, image_url: '/images/mic-studio.jpg' },
  { id: '22222222-2222-4222-8222-222222222208', sku: 'SP-WC-008', category: 'Displays & Video', name: '4K HDR Magnetic Webcam', description: 'Machined space-gray housing with multi-element glass optics and low-light HDR.', price_cents: 15900, total_stock: 18, image_url: '/images/cam-4k.jpg' },
  { id: '22222222-2222-4222-8222-222222222209', sku: 'SP-LS-009', category: 'Accessories & Power', name: 'Sculpted Aluminum Laptop Stand', description: 'Single-piece bead-blasted aluminum riser with ergonomic 18-degree tilt.', price_cents: 7900, total_stock: 35, image_url: '/images/st-laptop.jpg' },
  { id: '22222222-2222-4222-8222-222222222210', sku: 'SP-DM-010', category: 'Keyboards', name: 'Merino Wool Felt Desk Mat', description: 'Dense charcoal merino wool surface with stitched full-grain leather edge.', price_cents: 5900, total_stock: 45, image_url: '/images/mat-wool.jpg' },
  { id: '22222222-2222-4222-8222-222222222211', sku: 'SP-MG-011', category: 'Accessories & Power', name: '3-in-1 Magnetic Desk Charger', description: 'Weighted matte-white and aluminum Qi2 stand for phone, watch, and earbuds.', price_cents: 11900, total_stock: 22, image_url: '/images/ch-magsafe3.jpg' },
  { id: '22222222-2222-4222-8222-222222222212', sku: 'SP-SD-012', category: 'Accessories & Power', name: 'Portable 2TB NVMe SSD', description: 'Ribbed graphite aluminum enclosure delivering 2000MB/s over USB 3.2 Gen 2x2.', price_cents: 17900, total_stock: 12, image_url: '/images/ssd-2tb.jpg' },
];

export async function seedDatabase() {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    await client.query(
      `INSERT INTO flash_sales (id, name, starts_at, ends_at, is_active)
       VALUES ($1, $2, NOW() - INTERVAL '1 hour', NOW() + INTERVAL '24 hours', TRUE)
       ON CONFLICT (id) DO UPDATE
       SET starts_at = EXCLUDED.starts_at,
           ends_at   = EXCLUDED.ends_at,
           is_active = TRUE`,
      [DEMO_SALE_ID, 'Midnight Hardware Drop']
    );

    for (const u of DEMO_USERS) {
      await client.query(
        `INSERT INTO users (id, email, name, role, password)
         VALUES ($1, $2, $3, $4, $5)
         ON CONFLICT (email) DO UPDATE
         SET name = EXCLUDED.name, role = EXCLUDED.role`,
        [u.id, u.email, u.name, u.role, u.password]
      );
    }

    for (const p of DEMO_PRODUCTS) {
      await client.query(
        `INSERT INTO products (id, sale_id, sku, category, name, description, price_cents, total_stock, available_stock, image_url)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $8, $9)
         ON CONFLICT (sku) DO UPDATE
         SET category = EXCLUDED.category,
             name = EXCLUDED.name,
             description = EXCLUDED.description,
             price_cents = EXCLUDED.price_cents,
             total_stock = EXCLUDED.total_stock,
             available_stock = EXCLUDED.total_stock,
             image_url = EXCLUDED.image_url`,
        [p.id, DEMO_SALE_ID, p.sku, p.category, p.name, p.description, p.price_cents, p.total_stock, p.image_url]
      );
    }

    await client.query('COMMIT');
    console.log(`[seed] Seeded ${DEMO_USERS.length} accounts and ${DEMO_PRODUCTS.length} products.`);
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  seedDatabase()
    .then(() => closePool())
    .catch((err) => {
      console.error('[seed] Failed:', err);
      process.exitCode = 1;
      return closePool();
    });
}
