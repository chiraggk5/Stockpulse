const IMG_CHARGER = "/images/charger.jpg";
    const IMG_KEYBOARD = "/images/keyboard.jpg";
    const IMG_HEADPHONES = "/images/headphones.jpg";
    const IMG_DOCK = "/images/dock.jpg";
    const IMG_MOUSE = "/images/mouse.jpg";
    const IMG_LIGHTBAR = "/images/lightbar.jpg";
    const IMG_STAND = "/images/stand.jpg";
    const IMG_MIC = "/images/mic.jpg";

    const PROMOS = {
      DROP10: { code: 'DROP10', type: 'PERCENT', value: 10, min: 0, desc: '10% off any drop item' },
      PULSE25: { code: 'PULSE25', type: 'FIXED', value: 2500, min: 15000, desc: '$25 off orders $150+' }
    };

    const DEMO_BUYERS = [
      {
        name: 'Alex Chen',
        email: 'alex@stockpulse.io',
        password: 'password123',
        phone: '+91 98450 11234',
        memberSince: 'Aug 2025',
        tier: 'Drop Insider',
        isDemo: true,
        address: { fullName: 'Alex Chen', line1: '742 Indiranagar 100ft Rd', city: 'Bengaluru', postalCode: '560038' },
        prefs: { dropAlerts: true, waitlistAlerts: true, holdReminders: true, shipmentUpdates: true }
      },
      {
        name: 'Maya Patel',
        email: 'maya@stockpulse.io',
        password: 'password123',
        phone: '+91 98450 88421',
        memberSince: 'Nov 2025',
        tier: 'Verified Buyer',
        isDemo: true,
        address: { fullName: 'Maya Patel', line1: '214 Koramangala 4th Block', city: 'Bengaluru', postalCode: '560034' },
        prefs: { dropAlerts: true, waitlistAlerts: true, holdReminders: false, shipmentUpdates: true }
      }
    ];

    const INITIAL_STOCK = { p1: 40, p2: 19, p3: 5, p4: 3, p5: 14, p6: 0, p7: 11, p8: 24 };

    const PALETTES = [
      { id: 'obsidian-blue', name: 'Obsidian Blue', desc: 'Pitch black + electric blue', darkHex: '#3b82f6', lightHex: '#2563eb', bgHex: '#05070c' },
      { id: 'midnight-cyan', name: 'Midnight Cyan', desc: 'Carbon black + neon cyan', darkHex: '#06b6d4', lightHex: '#0891b2', bgHex: '#03070b' },
      { id: 'carbon-emerald', name: 'Carbon Emerald', desc: 'Matte onyx + crisp emerald', darkHex: '#10b981', lightHex: '#059669', bgHex: '#040907' },
      { id: 'noir-violet', name: 'Noir Violet', desc: 'Deep charcoal + vivid violet', darkHex: '#8b5cf6', lightHex: '#6d28d9', bgHex: '#07050d' },
      { id: 'graphite-amber', name: 'Graphite Amber', desc: 'Warm graphite + studio gold', darkHex: '#f59e0b', lightHex: '#d97706', bgHex: '#090807' }
    ];

    function loadSavedTheme() {
      try {
        const saved = localStorage.getItem('stockpulse_theme');
        if (saved === 'dark' || saved === 'light') return saved;
      } catch (e) {}
      return 'dark';
    }

    function loadSavedPalette() {
      try {
        const saved = localStorage.getItem('stockpulse_palette');
        if (PALETTES.some(p => p.id === saved)) return saved;
      } catch (e) {}
      return 'obsidian-blue';
    }

    const state = {
      theme: loadSavedTheme(),
      palette: loadSavedPalette(),
      saleEndsAt: Date.now() + 5 * 3600 * 1000 + 41 * 60 * 1000 + 56 * 1000,
      route: { page: 'home', param: null },
      history: [],
      profileTab: 'account', // account | wishlist | preferences
      authMode: 'signin', // signin | signup
      authError: '',
      showPassword: false,
      orderFilter: 'ALL',
      orderSearch: '',
      shippingMethod: 'standard', // standard | express
      checkoutDraft: null,
      user: { ...DEMO_BUYERS[0], address: { ...DEMO_BUYERS[0].address }, prefs: { ...DEMO_BUYERS[0].prefs } },
      accounts: DEMO_BUYERS.map(a => ({ ...a, address: { ...a.address }, prefs: { ...a.prefs } })),
      adminBatchFilter: 'ALL',
      stagedBatches: [
        {
          id: 'batch-05',
          code: 'Batch 05',
          title: 'Desk & Input Series',
          summary: 'CNC wireless pointing, magnetic charging, and high-wattage interconnects.',
          products: [
            {
              id: 'p9', batch: 'Batch 05', sku: 'SP-MS-PRO', name: 'Precision Wireless Aluminum Mouse', category: 'Keyboards',
              tagline: 'Machined scroll wheel with 8K polling and magnesium-aluminum frame',
              description: 'Ergonomic sculpted shell paired with a knurled stainless scroll wheel, optical switches, and dual 2.4GHz / Bluetooth connectivity.',
              specs: ['8000Hz Polling', 'CNC Metal Scroll', '90h USB-C Battery', '62g Balanced Weight'],
              priceCents: 11900, compareAtCents: 14900, badge: 'Batch 05', rating: 5.0, totalStock: 24, availableStock: 24,
              image: IMG_MOUSE, waitlist: [], reviews: []
            },
            {
              id: 'p10', batch: 'Batch 05', sku: 'SP-MAG-STD', name: 'Magnetic Qi2 Aluminum Desk Stand', category: 'Accessories & Power',
              tagline: 'Weighted 15W MagSafe stand milled from solid bead-blasted aluminum',
              description: 'Articulated friction hinge holds your phone in StandBy landscape or portrait mode with fast Qi2 wireless delivery.',
              specs: ['15W Qi2 Certified', 'CNC Anodized Base', '45° Tilt Hinge', 'USB-C Braided In'],
              priceCents: 8900, compareAtCents: 10900, badge: 'Batch 05', rating: 5.0, totalStock: 28, availableStock: 28,
              image: IMG_STAND, waitlist: [], reviews: []
            },
            {
              id: 'p11', batch: 'Batch 05', sku: 'SP-WR-75', name: 'Anodized 75% Aluminum Wrist Rest', category: 'Keyboards',
              tagline: '7-degree ergonomic slope matched to 75% mechanical decks',
              description: 'Bead-blasted 6063 aluminum palm support with recessed silicone feet that locks seamlessly against any 75% keyboard.',
              specs: ['6063 CNC Aluminum', '7° Typing Angle', 'Silicone Anti-Slip', '325mm Width'],
              priceCents: 5900, compareAtCents: 7500, badge: null, rating: 5.0, totalStock: 35, availableStock: 35,
              image: IMG_KEYBOARD, waitlist: [], reviews: []
            },
            {
              id: 'p12', batch: 'Batch 05', sku: 'SP-CBL-240', name: 'USB4 240W Braided Display Cable', category: 'Accessories & Power',
              tagline: '40Gbps data, 8K video, and 240W EPR power in a 1.5m sleeve',
              description: 'Coaxial shielded USB4 cable with anodized aluminum shells built for single-cable Thunderbolt docks and 140W+ chargers.',
              specs: ['240W PD 3.1 EPR', '40Gbps Transfer', '8K 60Hz Video', '1.5m Nylon Braid'],
              priceCents: 3900, compareAtCents: 4900, badge: null, rating: 5.0, totalStock: 50, availableStock: 50,
              image: IMG_CHARGER, waitlist: [], reviews: []
            }
          ]
        },
        {
          id: 'batch-06',
          code: 'Batch 06',
          title: 'Creator Studio Series',
          summary: 'Broadcast vocal capture, glare-free desk lighting, and reference monitoring.',
          products: [
            {
              id: 'p13', batch: 'Batch 06', sku: 'SP-MIC-PRO', name: 'Studio USB-C Condenser Mic', category: 'Audio',
              tagline: '24-bit/192kHz cardioid vocal mic in an all-metal desktop yoke',
              description: 'Large-diaphragm studio capsule with zero-latency headphone monitoring, hardware gain knob, and weighted isolation base.',
              specs: ['24-bit / 192kHz', 'Cardioid Capsule', 'Zero-Latency Monitor', 'All-Metal Stand'],
              priceCents: 18900, compareAtCents: 22900, badge: 'Batch 06', rating: 5.0, totalStock: 16, availableStock: 16,
              image: IMG_MIC, waitlist: [], reviews: []
            },
            {
              id: 'p14', batch: 'Batch 06', sku: 'SP-LGT-BAR', name: 'Halo Aluminum Monitor Light Bar', category: 'Displays & Video',
              tagline: 'Asymmetric CRI 97+ desk lamp with zero screen glare',
              description: 'Precision optical lens illuminates your desk surface without reflecting on glossy displays, with stepless 2700K–6500K dimming.',
              specs: ['CRI 97+ LEDs', 'Zero Screen Glare', '2700K–6500K Stepless', 'CNC Aluminum Body'],
              priceCents: 10900, compareAtCents: 13900, badge: 'Batch 06', rating: 5.0, totalStock: 22, availableStock: 22,
              image: IMG_LIGHTBAR, waitlist: [], reviews: []
            },
            {
              id: 'p15', batch: 'Batch 06', sku: 'SP-CAM-4K', name: '4K60 Low-Light Creator Webcam', category: 'Displays & Video',
              tagline: '1/1.2-inch Sony STARVIS sensor in a compact aluminum housing',
              description: 'Uncompressed 4K video over USB-C with glass f/1.8 lens, magnetic privacy shutter, and natural studio color science.',
              specs: ['4K 60fps Sensor', 'f/1.8 Glass Lens', 'Magnetic Shutter', 'USB-C Direct'],
              priceCents: 17900, compareAtCents: 21900, badge: null, rating: 5.0, totalStock: 14, availableStock: 14,
              image: IMG_LIGHTBAR, waitlist: [], reviews: []
            },
            {
              id: 'p16', batch: 'Batch 06', sku: 'SP-IEM-REF', name: 'Reference Mastering Monitor IEMs', category: 'Audio',
              tagline: 'Dual-driver machined aluminum in-ear monitors with braided cable',
              description: 'Balanced armature + planar hybrid tuning built for mixing, coding focus, and portable studio work with detachable 2-pin cable.',
              specs: ['Hybrid Dual Driver', 'CNC Shell', 'Detachable 2-Pin', '3.5mm + USB-C DAC'],
              priceCents: 14900, compareAtCents: 17900, badge: null, rating: 5.0, totalStock: 18, availableStock: 18,
              image: IMG_HEADPHONES, waitlist: [], reviews: []
            }
          ]
        }
      ],
      products: [
        {
          id: 'p1', sku: 'SP-GAN-140W', name: 'GaN 140W Travel Charger', category: 'Accessories & Power',
          tagline: 'Triple USB-C PD 3.1 power brick in a matte ceramic shell',
          description: 'Third-generation gallium nitride architecture fast-charges a 16-inch laptop, tablet, and phone simultaneously without thermal throttling.',
          specs: ['140W USB-C PD 3.1', '3x USB-C Ports', 'Foldable Prongs', '210g Ultra-Compact'],
          priceCents: 6900, compareAtCents: 8900, badge: 'Featured', rating: 5.0, totalStock: 40, availableStock: 40,
          image: IMG_CHARGER, waitlist: [],
          reviews: [
            { id: 'r1', author: 'Rohan K.', date: 'Dec 08, 2026', rating: 5, title: 'Zero coil whine', comment: 'Charges my MacBook Pro and phone at full speed while staying cool.' },
            { id: 'r2', author: 'Ananya S.', date: 'Dec 04, 2026', rating: 5, title: 'Clean matte finish', comment: 'Fits in a sling bag effortlessly. Worth grabbing in the drop.' }
          ]
        },
        {
          id: 'p2', sku: 'SP-TB4-DOCK', name: 'Thunderbolt 4 Pro Dock', category: 'Accessories & Power',
          tagline: 'CNC aluminum 12-port hub with 96W host charging',
          description: 'Single-cable workstation dock supporting dual 4K 60Hz displays, 2.5GbE networking, UHS-II SD reader, and 40Gbps downstream ports.',
          specs: ['40Gbps Thunderbolt 4', '96W Host Charging', 'Dual 4K 60Hz', '2.5GbE Ethernet'],
          priceCents: 19900, compareAtCents: 24900, badge: 'Pro Pick', rating: 5.0, totalStock: 25, availableStock: 19,
          image: IMG_DOCK, waitlist: [],
          reviews: [{ id: 'r3', author: 'Karthik M.', date: 'Dec 02, 2026', rating: 5, title: 'One-cable desk setup', comment: 'Heavy anodized aluminum chassis stays put on the desk.' }]
        },
        {
          id: 'p3', sku: 'SP-KB-75PRO', name: 'Tactile 75% Aluminum Keyboard', category: 'Keyboards',
          tagline: 'Gasket-mounted CNC chassis with hot-swap linear switches',
          description: 'Precision-milled 6063 aluminum case with triple acoustic foam layers, PBT keycaps, aluminum rotary encoder, and tri-mode wireless.',
          specs: ['Gasket Mount CNC', 'Hot-Swap PCB', 'QMK / VIA Ready', '4000mAh Battery'],
          priceCents: 16900, compareAtCents: 21900, badge: 'Limited Batch', rating: 5.0, totalStock: 18, availableStock: 5,
          image: IMG_KEYBOARD, waitlist: [],
          reviews: [{ id: 'r4', author: 'Sneha R.', date: 'Nov 29, 2026', rating: 5, title: 'Deep, clean acoustics', comment: 'Feels custom-built right out of the box.' }]
        },
        {
          id: 'p4', sku: 'SP-HP-ANC', name: 'Acoustic Studio ANC Headphones', category: 'Audio',
          tagline: 'Adaptive noise cancelling with 50-hour battery life',
          description: 'Custom 40mm beryllium-coated drivers tuned for neutral studio clarity, paired with memory-foam earcups and USB-C lossless audio.',
          specs: ['40mm Beryllium Drivers', 'Adaptive ANC', '50h Battery', 'USB-C Lossless'],
          priceCents: 22900, compareAtCents: 27900, badge: 'Low Stock', rating: 5.0, totalStock: 12, availableStock: 3,
          image: IMG_HEADPHONES, waitlist: [],
          reviews: [{ id: 'r5', author: 'Vikram D.', date: 'Nov 25, 2026', rating: 5, title: 'All-day comfort', comment: 'Clamping force is balanced and ANC blocks cafe noise cleanly.' }]
        },
        {
          id: 'p5', sku: 'SP-SSD-2TB', name: '2TB NVMe USB4 Pocket SSD', category: 'Accessories & Power',
          tagline: '3,800 MB/s sustained transfers in a finned heatsink',
          description: 'Machined aluminum enclosure dissipates heat silently during 4K ProRes video editing and large dataset transfers over 40Gbps USB4.',
          specs: ['2TB NVMe Storage', '3,800 MB/s Read', 'USB4 40Gbps', 'IP65 Resistant'],
          priceCents: 15900, compareAtCents: 19900, badge: 'New Drop', rating: 5.0, totalStock: 16, availableStock: 14,
          image: IMG_DOCK, waitlist: [],
          reviews: [{ id: 'r6', author: 'Dev P.', date: 'Nov 22, 2026', rating: 5, title: 'Sustained speed holds up', comment: 'Transferred 200GB project archive without thermal drop.' }]
        },
        {
          id: 'p6', sku: 'SP-KB-MINI', name: '65% Low-Profile Travel Board', category: 'Keyboards',
          tagline: 'Ultra-slim machined deck built for mobile developers',
          description: 'Low-profile tactile mechanical switches in a 14mm anodized aluminum frame with multi-host Bluetooth 5.3 switching.',
          specs: ['65% Compact Layout', '14mm Slim Profile', 'Tri-Mode Wireless', 'Aluminum Frame'],
          priceCents: 12900, compareAtCents: 15900, badge: null, rating: 5.0, totalStock: 20, availableStock: 0,
          image: IMG_KEYBOARD, waitlist: ['maya@stockpulse.io'],
          reviews: [{ id: 'r7', author: 'Nikhil B.', date: 'Nov 18, 2026', rating: 5, title: 'Fits right next to my laptop', comment: 'Finally a travel keyboard that feels genuinely crisp.' }]
        },
        {
          id: 'p7', sku: 'SP-DAC-AMP', name: 'Studio Reference DAC / Amp', category: 'Audio',
          tagline: 'Balanced 4.4mm desktop headphone amplifier',
          description: 'Delivers 32-bit/768kHz PCM decoding and 1.8W balanced output to drive studio planar magnetic headphones effortlessly.',
          specs: ['32-bit / 768kHz DAC', 'Balanced 4.4mm', '1.8W Output', 'CNC Volume Dial'],
          priceCents: 14900, compareAtCents: 18900, badge: 'Audiophile', rating: 5.0, totalStock: 15, availableStock: 11,
          image: IMG_HEADPHONES, waitlist: [],
          reviews: [{ id: 'r8', author: 'Arjun T.', date: 'Nov 15, 2026', rating: 5, title: 'Dead silent noise floor', comment: 'Drives 300-ohm studio cans with plenty of headroom.' }]
        },
        {
          id: 'p8', sku: 'SP-PWR-240', name: '240W Desktop GaN Charging Station', category: 'Displays & Video',
          tagline: '4-port workstation power block with braided AC cord',
          description: 'Powers two laptops, a portable monitor, and a phone simultaneously from a single compact matte desktop hub.',
          specs: ['240W Total Output', '4x USB-C PD 3.1', 'Smart Load Balance', '2m Braided Cable'],
          priceCents: 11900, compareAtCents: 14900, badge: 'Popular', rating: 5.0, totalStock: 30, availableStock: 24,
          image: IMG_CHARGER, waitlist: [],
          reviews: [{ id: 'r9', author: 'Meera V.', date: 'Nov 11, 2026', rating: 5, title: 'Replaced three bricks', comment: 'Cleared up my entire desk cable tray.' }]
        }
      ],
      reservations: [],
      orders: [
        {
          id: 'SP-2026-8412',
          userEmail: 'alex@stockpulse.io',
          createdAt: 'Dec 10, 2026 · 08:15 PM',
          month: 'Dec',
          status: 'IN_TRANSIT',
          trackingNumber: 'BLD-99402817-IN',
          carrier: 'BlueDart Express',
          eta: 'Dec 13, 2026',
          stepIndex: 2,
          shippingAddress: { fullName: 'Alex Chen', line1: '742 Indiranagar 100ft Rd', city: 'Bengaluru', postalCode: '560038' },
          subtotalCents: 19900,
          discountCents: 2500,
          shippingCents: 0,
          totalCents: 17400,
          promoCode: 'PULSE25',
          items: [
            { productId: 'p2', name: 'Thunderbolt 4 Pro Dock', category: 'Accessories & Power', quantity: 1, priceCents: 19900, image: IMG_DOCK }
          ],
          timeline: [
            { label: 'Order Confirmed', time: 'Dec 10, 08:15 PM', note: 'Atomic inventory lock converted to paid order.' },
            { label: 'Packed at Fulfillment Hub', time: 'Dec 11, 09:40 AM', note: 'Serial verified and sealed in Bengaluru Hub.' },
            { label: 'In Transit', time: 'Dec 11, 07:20 PM', note: 'Departed regional sorting facility via BlueDart Express.' },
            { label: 'Out for Delivery', time: 'Expected Dec 13', note: 'Local courier assignment pending.' },
            { label: 'Delivered', time: 'Expected Dec 13', note: 'Signature or OTP verification at doorstep.' }
          ]
        },
        {
          id: 'SP-2026-7904',
          userEmail: 'alex@stockpulse.io',
          createdAt: 'Nov 19, 2026 · 06:42 PM',
          month: 'Nov',
          status: 'DELIVERED',
          trackingNumber: 'BLD-77120493-IN',
          carrier: 'BlueDart Express',
          eta: 'Delivered Nov 22',
          stepIndex: 4,
          shippingAddress: { fullName: 'Alex Chen', line1: '742 Indiranagar 100ft Rd', city: 'Bengaluru', postalCode: '560038' },
          subtotalCents: 23800,
          discountCents: 2380,
          shippingCents: 0,
          totalCents: 21420,
          promoCode: 'DROP10',
          items: [
            { productId: 'p3', name: 'Tactile 75% Aluminum Keyboard', category: 'Keyboards', quantity: 1, priceCents: 16900, image: IMG_KEYBOARD },
            { productId: 'p1', name: 'GaN 140W Travel Charger', category: 'Accessories & Power', quantity: 1, priceCents: 6900, image: IMG_CHARGER }
          ],
          timeline: [
            { label: 'Order Confirmed', time: 'Nov 19, 06:42 PM', note: 'Payment authorized and inventory finalized.' },
            { label: 'Packed at Fulfillment Hub', time: 'Nov 20, 10:15 AM', note: 'Quality checked and packed.' },
            { label: 'In Transit', time: 'Nov 20, 08:05 PM', note: 'In transit to destination hub.' },
            { label: 'Out for Delivery', time: 'Nov 22, 09:10 AM', note: 'With delivery partner.' },
            { label: 'Delivered', time: 'Nov 22, 01:34 PM', note: 'Delivered and signed by Alex Chen.' }
          ]
        },
        {
          id: 'SP-2026-6521',
          userEmail: 'alex@stockpulse.io',
          createdAt: 'Oct 14, 2026 · 09:05 PM',
          month: 'Oct',
          status: 'DELIVERED',
          trackingNumber: 'DLV-55091822-IN',
          carrier: 'Delhivery Air',
          eta: 'Delivered Oct 17',
          stepIndex: 4,
          shippingAddress: { fullName: 'Alex Chen', line1: '742 Indiranagar 100ft Rd', city: 'Bengaluru', postalCode: '560038' },
          subtotalCents: 14900,
          discountCents: 1490,
          shippingCents: 0,
          totalCents: 13410,
          promoCode: 'DROP10',
          items: [
            { productId: 'p7', name: 'Studio Reference DAC / Amp', category: 'Audio', quantity: 1, priceCents: 14900, image: IMG_HEADPHONES }
          ],
          timeline: [
            { label: 'Order Confirmed', time: 'Oct 14, 09:05 PM', note: 'Payment captured.' },
            { label: 'Packed at Fulfillment Hub', time: 'Oct 15, 11:00 AM', note: 'Packed securely.' },
            { label: 'In Transit', time: 'Oct 15, 09:30 PM', note: 'Air freight transit.' },
            { label: 'Out for Delivery', time: 'Oct 17, 08:45 AM', note: 'Out for delivery.' },
            { label: 'Delivered', time: 'Oct 17, 12:18 PM', note: 'Delivered to Indiranagar address.' }
          ]
        },
        {
          id: 'SP-2026-8190',
          userEmail: 'maya@stockpulse.io',
          createdAt: 'Dec 06, 2026 · 04:20 PM',
          month: 'Dec',
          status: 'DELIVERED',
          trackingNumber: 'BLD-88310945-IN',
          carrier: 'BlueDart Express',
          eta: 'Delivered Dec 09',
          stepIndex: 4,
          shippingAddress: { fullName: 'Maya Patel', line1: '214 Koramangala 4th Block', city: 'Bengaluru', postalCode: '560034' },
          subtotalCents: 22900,
          discountCents: 2500,
          shippingCents: 0,
          totalCents: 20400,
          promoCode: 'PULSE25',
          items: [
            { productId: 'p4', name: 'Acoustic Studio ANC Headphones', category: 'Audio', quantity: 1, priceCents: 22900, image: IMG_HEADPHONES }
          ],
          timeline: [
            { label: 'Order Confirmed', time: 'Dec 06, 04:20 PM', note: 'Order confirmed.' },
            { label: 'Packed at Fulfillment Hub', time: 'Dec 07, 10:00 AM', note: 'Packed at Bengaluru hub.' },
            { label: 'In Transit', time: 'Dec 07, 06:40 PM', note: 'In transit.' },
            { label: 'Out for Delivery', time: 'Dec 09, 09:05 AM', note: 'Out for delivery.' },
            { label: 'Delivered', time: 'Dec 09, 02:15 PM', note: 'Delivered to Maya Patel.' }
          ]
        }
      ],
      activityLog: [
        { userEmail: 'alex@stockpulse.io', icon: 'truck', text: 'Order SP-2026-8412 departed sorting hub via BlueDart Express', time: 'Yesterday' },
        { userEmail: 'alex@stockpulse.io', icon: 'heart', text: 'Saved Tactile 75% Aluminum Keyboard to Wishlist', time: '2 days ago' },
        { userEmail: 'alex@stockpulse.io', icon: 'check-circle-2', text: 'Order SP-2026-7904 delivered to Indiranagar', time: 'Nov 22' },
        { userEmail: 'maya@stockpulse.io', icon: 'bell', text: 'Joined restock waitlist for 65% Low-Profile Travel Board', time: '3 days ago' },
        { userEmail: 'maya@stockpulse.io', icon: 'check-circle-2', text: 'Order SP-2026-8190 delivered to Koramangala', time: 'Dec 09' }
      ],
      wishlists: { 'alex@stockpulse.io': ['p3', 'p4'], 'maya@stockpulse.io': ['p6'] },
      idempotencyMap: {},
      category: 'All',
      search: '',
      inStockOnly: false,
      sortBy: 'featured',
      appliedPromo: null,
      demoTargetId: 'p1',
      demoLogs: [],
      toasts: []
    };

    let activeCharts = [];

    function destroyCharts() {
      activeCharts.forEach(c => { try { c.destroy(); } catch (e) {} });
      activeCharts = [];
    }

    function getActivePalette() {
      return PALETTES[0];
    }

    function applyTheme() {
      const isDark = state.theme === 'dark';
      document.documentElement.classList.toggle('dark', isDark);
      try { localStorage.setItem('stockpulse_theme', state.theme); } catch (e) {}
      const btn = document.getElementById('themeToggleBtn');
      if (btn) {
        btn.innerHTML = `<i data-lucide="${isDark ? 'sun' : 'moon'}" class="h-4 w-4"></i>`;
        btn.setAttribute('title', isDark ? 'Switch to light mode' : 'Switch to dark mode');
      }
    }

    function toggleTheme() {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      applyTheme();
      if (state.route.page === 'dashboard') {
        destroyCharts();
        mountDashboardCharts();
      }
      if (state.route.page === 'profile' && state.profileTab === 'preferences') {
        render();
        return;
      }
      if (window.lucide) lucide.createIcons();
    }

    function money(c) { return '$' + ((c || 0) / 100).toFixed(2); }
    function uid() { return 'id-' + Math.random().toString(36).slice(2, 10) + '-' + Date.now().toString(36); }
    function initials(n) { return (n || 'G').trim().split(/\s+/).slice(0, 2).map(s => s[0].toUpperCase()).join(''); }
    function esc(s) { return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

    function toast(title, message, type = 'success') {
      const id = uid();
      state.toasts.push({ id, title, message, type });
      renderToasts();
      setTimeout(() => {
        state.toasts = state.toasts.filter(t => t.id !== id);
        renderToasts();
      }, 4000);
    }

    function logActivity(icon, text) {
      if (!state.user) return;
      state.activityLog.unshift({ userEmail: state.user.email, icon, text, time: 'Just now' });
    }

    function copyText(text, label = 'Copied') {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => toast(label, text, 'info')).catch(() => fallbackCopy(text, label));
      } else {
        fallbackCopy(text, label);
      }
    }

    function fallbackCopy(text, label) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); toast(label, text, 'info'); } catch (e) {}
      document.body.removeChild(ta);
    }

    // --- Navigation, Hash Routing & Friendly Backtracking ---
    const PAGE_LABELS = {
      home: 'Home',
      shop: 'Shop',
      product: 'Product',
      bag: 'Bag',
      checkout: 'Checkout',
      orders: 'Orders',
      'order-detail': 'Order Tracking',
      dashboard: 'Dashboard',
      profile: 'Profile',
      signin: 'Sign In',
      demo: 'Demo Lab',
      admin: 'Admin Batches'
    };

    const VALID_PAGES = new Set(Object.keys(PAGE_LABELS));

    function parseHash() {
      const raw = (window.location.hash || '').replace(/^#\/?/, '');
      if (!raw) return { page: 'home', param: null };
      const parts = raw.split('/');
      const page = VALID_PAGES.has(parts[0]) ? parts[0] : 'home';
      const param = parts[1] ? decodeURIComponent(parts[1]) : null;
      return { page, param };
    }

    function navigate(page, param = null, options = {}) {
      const { pushHistory = true, syncHash = true } = options;
      if (!VALID_PAGES.has(page)) page = 'home';
      const cur = state.route;
      if (cur.page === page && cur.param === param) return;

      if (pushHistory) {
        state.history.push({ page: cur.page, param: cur.param });
        if (state.history.length > 30) state.history.shift();
      }
      state.route = { page, param };
      state.authError = '';
      if (page !== 'checkout') state.checkoutDraft = null;
      closeMobileMenu();

      if (syncHash) {
        const hash = param ? `#/${page}/${encodeURIComponent(param)}` : `#/${page}`;
        try {
          if (window.location.hash !== hash) {
            window.history.pushState({ page, param }, '', hash);
          }
        } catch (e) {}
      }

      window.scrollTo({ top: 0, behavior: 'smooth' });
      render();
    }

    function goBack(fallbackPage = 'home', fallbackParam = null) {
      if (state.history.length > 0) {
        const prev = state.history.pop();
        navigate(prev.page, prev.param, { pushHistory: false });
      } else {
        navigate(fallbackPage, fallbackParam, { pushHistory: false });
      }
    }

    function getBackLabel(fallbackLabel = 'Home') {
      if (state.history.length === 0) return `Back to ${fallbackLabel}`;
      const prev = state.history[state.history.length - 1];
      return `Back to ${PAGE_LABELS[prev.page] || fallbackLabel}`;
    }

    function renderBackBar(breadcrumbs, fallbackPage = 'home', fallbackLabel = 'Home') {
      const backText = getBackLabel(fallbackLabel);
      return `
        <div class="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div class="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <button data-go-back="${fallbackPage}" class="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shadow-2xs">
              <i data-lucide="arrow-left" class="h-3.5 w-3.5"></i>
              <span>${esc(backText)}</span>
            </button>
            <nav aria-label="Breadcrumb" class="hidden sm:flex items-center gap-1.5 pl-1">
              ${breadcrumbs.map((b, idx) => {
                const isLast = idx === breadcrumbs.length - 1;
                const catAttr = b.category ? `data-nav-category="${esc(b.category)}"` : '';
                return `${idx > 0 ? '<i data-lucide="chevron-right" class="h-3.5 w-3.5 text-slate-400 dark:text-slate-500"></i>' : ''}
                  ${isLast || !b.page
                    ? `<span class="font-semibold text-slate-900 dark:text-white truncate max-w-[220px]">${esc(b.label)}</span>`
                    : `<button data-nav-page="${b.page}" data-nav-param="${esc(b.param || '')}" ${catAttr} class="hover:text-slate-900 dark:hover:text-white transition-colors">${esc(b.label)}</button>`}`;
              }).join('')}
            </nav>
          </div>
        </div>
      `;
    }

    // --- User & Inventory Helpers ---
    function getUserWishlist() {
      if (!state.user) return [];
      if (!state.wishlists[state.user.email]) state.wishlists[state.user.email] = [];
      return state.wishlists[state.user.email];
    }

    function getUserReservations() {
      if (!state.user) return [];
      const now = Date.now();
      return state.reservations.filter(r => r.userEmail === state.user.email && r.status === 'HELD' && r.expiresAt > now);
    }

    function getUserOrders() {
      if (!state.user) return [];
      return state.orders.filter(o => o.userEmail === state.user.email);
    }

    function requireSignedIn(actionLabel = 'continue') {
      if (state.user) return true;
      toast('Sign in required', `Please sign in or create an account to ${actionLabel}.`, 'info');
      navigate('signin');
      return false;
    }

    function revalidatePromo() {
      if (!state.appliedPromo) return;
      const pr = PROMOS[state.appliedPromo];
      const resvs = getUserReservations();
      const subtotal = resvs.reduce((a, r) => a + r.priceCents * r.quantity, 0);
      if (!pr || resvs.length === 0 || subtotal < pr.min) {
        const removed = state.appliedPromo;
        state.appliedPromo = null;
        if (resvs.length > 0 && pr && subtotal < pr.min) {
          toast('Promo removed', `${removed} requires ${money(pr.min)} minimum subtotal.`, 'info');
        }
      }
    }

    function reserveProduct(productId, qty = 1, email = null, idempKey = uid()) {
      const safeQty = Math.max(1, Number(qty) || 1);
      const targetEmail = email || (state.user && state.user.email);
      if (!targetEmail) {
        requireSignedIn('reserve items');
        return { ok: false, status: 401, message: 'Sign in required' };
      }
      if (state.idempotencyMap[idempKey]) {
        return { ok: true, replayed: true, reservation: state.idempotencyMap[idempKey] };
      }
      const p = state.products.find(x => x.id === productId);
      if (!p || p.availableStock < safeQty) {
        return { ok: false, status: 409, message: 'Insufficient inventory available' };
      }
      p.availableStock = Math.max(0, p.availableStock - safeQty);
      const resv = {
        id: uid(),
        productId: p.id,
        productName: p.name,
        category: p.category,
        priceCents: p.priceCents,
        image: p.image,
        userEmail: targetEmail,
        quantity: safeQty,
        status: 'HELD',
        expiresAt: Date.now() + 10 * 60 * 1000
      };
      state.reservations.unshift(resv);
      state.idempotencyMap[idempKey] = resv;
      if (state.user && targetEmail === state.user.email) {
        logActivity('clock', `Reserved ${safeQty}x ${p.name} (10-min checkout hold)`);
      }
      return { ok: true, replayed: false, reservation: resv };
    }

    function cancelReservation(resId) {
      const r = state.reservations.find(x => x.id === resId);
      if (!r || r.status !== 'HELD') return;
      r.status = 'CANCELLED';
      const p = state.products.find(x => x.id === r.productId);
      if (p) p.availableStock = Math.min(p.totalStock, p.availableStock + r.quantity);
      revalidatePromo();
      toast('Hold released', `${r.productName} returned to live inventory.`, 'info');
      logActivity('rotate-ccw', `Released hold for ${r.productName}`);
      render();
    }

    function toggleWishlist(productId) {
      if (!requireSignedIn('save items to your wishlist')) return;
      const wl = getUserWishlist();
      const idx = wl.indexOf(productId);
      const p = state.products.find(x => x.id === productId);
      if (idx >= 0) {
        wl.splice(idx, 1);
        toast('Removed from wishlist', p ? p.name : '', 'info');
      } else {
        wl.push(productId);
        toast('Saved to wishlist', p ? p.name : '', 'success');
        if (p) logActivity('heart', `Saved ${p.name} to Wishlist`);
      }
      render();
    }

    function joinWaitlist(productId) {
      if (!requireSignedIn('join the restock waitlist')) return;
      const p = state.products.find(x => x.id === productId);
      if (!p) return;
      if (!p.waitlist.includes(state.user.email)) {
        p.waitlist.push(state.user.email);
        logActivity('bell', `Joined restock waitlist for ${p.name}`);
      }
      toast('Waitlist confirmed', `We'll alert you the instant ${p.name} is restocked.`, 'info');
      render();
    }

    function computeBagTotals() {
      const resvs = getUserReservations();
      const subtotal = resvs.reduce((a, r) => a + r.priceCents * r.quantity, 0);
      let discount = 0;
      if (state.appliedPromo) {
        const pr = PROMOS[state.appliedPromo];
        if (pr && subtotal >= pr.min) {
          discount = pr.type === 'PERCENT' ? Math.round(subtotal * pr.value / 100) : pr.value;
        }
      }
      const shipping = resvs.length === 0 ? 0 : (state.shippingMethod === 'express' ? 1200 : 0);
      const total = Math.max(0, subtotal - discount + shipping);
      return { resvs, subtotal, discount, shipping, total };
    }

    function formatCountdown(msLeft) {
      const s = Math.max(0, Math.floor(msLeft / 1000));
      const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
      return `${String(h).padStart(2,'0')}h : ${String(m).padStart(2,'0')}m : ${String(sec).padStart(2,'0')}s`;
    }

    function formatHold(msLeft) {
      const s = Math.max(0, Math.floor(msLeft / 1000));
      const m = Math.floor(s / 60), sec = s % 60;
      return `${String(m).padStart(2,'0')}:${String(sec).padStart(2,'0')}`;
    }

    function statusBadge(status) {
      if (status === 'DELIVERED') return '<span class="inline-flex items-center gap-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 ring-1 ring-emerald-200 dark:ring-emerald-800">Delivered</span>';
      if (status === 'IN_TRANSIT') return '<span class="inline-flex items-center gap-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700 dark:text-indigo-300 ring-1 ring-indigo-200 dark:ring-indigo-800">In Transit</span>';
      return '<span class="inline-flex items-center gap-1 rounded-full bg-amber-50 dark:bg-amber-950/60 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700 dark:text-amber-300 ring-1 ring-amber-200 dark:ring-amber-800">Processing</span>';
    }

    function getFilteredProducts() {
      let list = [...state.products];
      if (state.category !== 'All') list = list.filter(p => p.category === state.category);
      if (state.inStockOnly) list = list.filter(p => p.availableStock > 0);
      if (state.search.trim()) {
        const q = state.search.trim().toLowerCase();
        list = list.filter(p => p.name.toLowerCase().includes(q) || p.tagline.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
      }
      if (state.sortBy === 'price-asc') list.sort((a, b) => a.priceCents - b.priceCents);
      else if (state.sortBy === 'price-desc') list.sort((a, b) => b.priceCents - a.priceCents);
      else if (state.sortBy === 'stock-asc') list.sort((a, b) => a.availableStock - b.availableStock);
      else if (state.sortBy === 'rating') list.sort((a, b) => b.rating - a.rating);
      return list;
    }

    // --- Mobile Menu Controls ---
    function openMobileMenu() {
      const drawer = document.getElementById('mobileMenuDrawer');
      const body = document.getElementById('mobileMenuBody');
      const bagCount = getUserReservations().reduce((a, r) => a + r.quantity, 0);
      const wlCount = getUserWishlist().length;
      const items = [
        { page: 'home', icon: 'home', label: 'Home' },
        { page: 'shop', icon: 'store', label: 'Shop Live Drops' },
        { page: 'dashboard', icon: 'layout-dashboard', label: 'My Dashboard & Stats' },
        { page: 'orders', icon: 'truck', label: 'Orders & Tracking' },
        { page: 'bag', icon: 'shopping-bag', label: `Shopping Bag (${bagCount})` },
        { page: 'profile', icon: 'user', label: `Profile & Wishlist (${wlCount})` },
        { page: 'admin', icon: 'layers', label: 'Admin Batch Manager' },
        { page: 'demo', icon: 'flask-conical', label: 'Concurrency Demo Lab' }
      ];
      body.innerHTML = `
        <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/70 p-3.5 mb-3">
          ${state.user ? `
            <div class="flex items-center gap-3">
              <span class="flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 dark:bg-indigo-600 text-xs font-bold text-white">${initials(state.user.name)}</span>
              <div class="min-w-0">
                <p class="text-sm font-bold text-slate-900 dark:text-white truncate">${esc(state.user.name)}</p>
                <p class="text-xs text-slate-500 dark:text-slate-400 truncate">${esc(state.user.email)}</p>
              </div>
            </div>
          ` : `
            <p class="text-xs font-medium text-slate-600 dark:text-slate-300 mb-2">Browsing as Guest</p>
            <button data-nav-page="signin" class="w-full min-h-[40px] rounded-xl bg-slate-900 dark:bg-indigo-600 py-2 text-xs font-semibold text-white">Sign In / Create Account</button>
          `}
        </div>
        ${items.map(it => `
          <button data-nav-page="${it.page}" class="flex w-full min-h-[44px] items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${state.route.page === it.page ? 'bg-slate-900 dark:bg-indigo-600 text-white' : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'}">
            <i data-lucide="${it.icon}" class="h-4 w-4"></i>
            <span>${it.label}</span>
          </button>
        `).join('')}
        <div class="pt-3 mt-3 border-t border-slate-100 dark:border-slate-800 space-y-1.5">
          <button id="mobileThemeBtn" class="flex w-full min-h-[44px] items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800">
            <i data-lucide="${state.theme === 'dark' ? 'sun' : 'moon'}" class="h-4 w-4"></i>
            <span>${state.theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme'}</span>
          </button>
          ${state.user
            ? `<button id="mobileSignOutBtn" class="flex w-full min-h-[44px] items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40"><i data-lucide="log-out" class="h-4 w-4"></i><span>Sign Out</span></button>`
            : `<button data-nav-page="signin" class="flex w-full min-h-[44px] items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/40"><i data-lucide="log-in" class="h-4 w-4"></i><span>Sign In</span></button>`}
        </div>
      `;
      drawer.classList.remove('hidden');
      bindGlobalTriggers(body);
      document.getElementById('mobileThemeBtn')?.addEventListener('click', () => { toggleTheme(); openMobileMenu(); });
      document.getElementById('mobileSignOutBtn')?.addEventListener('click', handleSignOut);
      if (window.lucide) lucide.createIcons();
    }

    function closeMobileMenu() {
      document.getElementById('mobileMenuDrawer').classList.add('hidden');
    }

    function handleSignOut() {
      const prevName = state.user ? state.user.name : '';
      state.user = null;
      state.appliedPromo = null;
      state.checkoutDraft = null;
      closeMobileMenu();
      toast('Signed out', prevName ? `See you next drop, ${prevName}.` : 'Signed out cleanly.', 'info');
      navigate('signin', null, { pushHistory: false });
    }

    // --- Header & Bottom Bar Rendering ---
    function renderChrome() {
      applyTheme();
      const page = state.route.page;
      const isSubPage = ['product', 'checkout', 'order-detail', 'signin', 'demo', 'profile', 'admin'].includes(page);
      document.getElementById('mobileTopBackBtn').classList.toggle('hidden', !isSubPage);

      const desktopNav = document.getElementById('desktopNav');
      const navItems = [
        { page: 'home', label: 'Home' },
        { page: 'shop', label: 'Shop' },
        { page: 'dashboard', label: 'Dashboard' },
        { page: 'orders', label: 'Orders & Tracking' },
        { page: 'admin', label: 'Admin' }
      ];
      desktopNav.innerHTML = navItems.map(n => {
        const active = page === n.page || (n.page === 'shop' && page === 'product') || (n.page === 'orders' && page === 'order-detail');
        return `<button data-nav-page="${n.page}" class="rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${active ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-semibold' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/70 hover:text-slate-900 dark:hover:text-white'}">${n.label}</button>`;
      }).join('');
      bindGlobalTriggers(desktopNav);

      const bagCount = getUserReservations().reduce((a, r) => a + r.quantity, 0);
      document.getElementById('bagBadge').textContent = String(bagCount);

      const wlCount = getUserWishlist().length;
      const wb = document.getElementById('wishlistBadge');
      wb.textContent = String(wlCount);
      wb.classList.toggle('hidden', wlCount === 0);

      const authSlot = document.getElementById('authHeaderSlot');
      if (state.user) {
        authSlot.innerHTML = `
          <button data-nav-page="profile" class="inline-flex items-center gap-2 rounded-full border ${page === 'profile' ? 'border-slate-900 dark:border-indigo-500 bg-slate-900 dark:bg-indigo-600 text-white' : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-700'} py-1 pl-1.5 pr-2.5 sm:pr-3 text-xs font-semibold transition-colors">
            <span class="flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold ${page === 'profile' ? 'bg-white text-slate-900' : 'bg-slate-900 dark:bg-indigo-500 text-white'}">${initials(state.user.name)}</span>
            <span class="hidden sm:inline max-w-[100px] truncate">${esc(state.user.name)}</span>
          </button>
        `;
      } else {
        authSlot.innerHTML = `
          <button data-nav-page="signin" class="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-indigo-500 transition-colors">
            <i data-lucide="log-in" class="h-3.5 w-3.5"></i>
            <span>Sign In</span>
          </button>
        `;
      }
      bindGlobalTriggers(authSlot);

      // Mobile Bottom Tabs (5 balanced tabs)
      const mTabs = document.getElementById('mobileBottomTabs');
      const mobileLinks = [
        { page: 'home', icon: 'home', label: 'Home', active: page === 'home' },
        { page: 'shop', icon: 'store', label: 'Shop', active: page === 'shop' || page === 'product' },
        { page: 'dashboard', icon: 'layout-dashboard', label: 'Stats', active: page === 'dashboard' },
        { page: 'orders', icon: 'truck', label: 'Track', active: page === 'orders' || page === 'order-detail' },
        { page: 'bag', icon: 'shopping-bag', label: 'Bag', badge: bagCount, active: page === 'bag' || page === 'checkout' }
      ];
      mTabs.innerHTML = mobileLinks.map(m => `
        <button data-nav-page="${m.page}" class="relative flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors ${m.active ? 'text-indigo-600 dark:text-indigo-400 font-semibold' : 'text-slate-500 dark:text-slate-400'}">
          <div class="relative">
            <i data-lucide="${m.icon}" class="h-5 w-5"></i>
            ${m.badge > 0 ? `<span class="absolute -right-2 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-indigo-600 px-1 text-[10px] font-bold text-white">${m.badge}</span>` : ''}
          </div>
          <span>${m.label}</span>
        </button>
      `).join('');
      bindGlobalTriggers(mTabs);
    }

    function renderToasts() {
      const root = document.getElementById('toastRoot');
      root.innerHTML = state.toasts.map(t => {
        const cls = t.type === 'error'
          ? 'border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/95 text-rose-900 dark:text-rose-100'
          : t.type === 'info'
          ? 'border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-950/95 text-indigo-900 dark:text-indigo-100'
          : 'border-emerald-200 dark:border-emerald-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100';
        return `<div class="pointer-events-auto flex items-start gap-2.5 rounded-xl border p-3.5 shadow-lg ${cls}">
          <div class="flex-1 text-xs leading-relaxed">
            <p class="font-semibold">${esc(t.title)}</p>
            ${t.message ? `<p class="opacity-90">${esc(t.message)}</p>` : ''}
          </div>
        </div>`;
      }).join('');
    }

    // ==================== PAGE 0: LANDING PAGE ====================
    function renderHomePage() {
      const featured = state.products.slice(0, 4);
      const totalAvail = state.products.reduce((a, p) => a + p.availableStock, 0);
      const inStockSkus = state.products.filter(p => p.availableStock > 0).length;
      const avgRating = (state.products.reduce((a, p) => a + p.rating, 0) / state.products.length).toFixed(1);

      return `
        <!-- Editorial Hardware Hero -->
        <section class="mx-auto max-w-7xl px-4 pt-6 sm:pt-10 sm:px-6 lg:px-8">
          <div class="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-6">
            <div class="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-10">
              <div class="space-y-5">
                <div class="flex flex-wrap items-center gap-2.5 text-xs">
                  <span class="inline-flex items-center gap-1.5 rounded-md bg-indigo-50 dark:bg-indigo-950/70 px-2.5 py-1 font-semibold text-indigo-700 dark:text-indigo-300">
                    Batch 04 · Live
                  </span>
                  <span id="saleTimer" class="font-mono text-xs text-slate-500 dark:text-slate-400">
                    Ends in ${formatCountdown(state.saleEndsAt - Date.now())}
                  </span>
                </div>

                <h1 class="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.08]">
                  Precision desk hardware, released in small batches.
                </h1>

                <p class="max-w-lg text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                  CNC aluminum keyboards, reference audio, and GaN power bricks. Every reservation holds your unit exclusively for 10 minutes at checkout.
                </p>

                <div class="flex flex-wrap items-center gap-3 pt-2">
                  <button data-nav-page="shop" class="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-slate-900 dark:bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 dark:hover:bg-indigo-500 transition-colors">
                    <span>Shop Batch 04</span>
                    <i data-lucide="arrow-right" class="h-4 w-4"></i>
                  </button>
                  <button data-nav-page="${state.user ? 'dashboard' : 'signin'}" class="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent px-5 py-2.5 text-sm font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                    <span>${state.user ? 'My Dashboard' : 'Sign In'}</span>
                  </button>
                </div>
              </div>

              <div class="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800 grid grid-cols-3 gap-4">
                <div>
                  <p class="text-[11px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">In Stock</p>
                  <p class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-white tabular-nums">${totalAvail} <span class="text-xs font-normal text-slate-500">units</span></p>
                </div>
                <div>
                  <p class="text-[11px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">Checkout Hold</p>
                  <p class="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-white tabular-nums">10:00 <span class="text-xs font-normal text-slate-500">min</span></p>
                </div>
                <div>
                  <p class="text-[11px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">Drop Promo</p>
                  <p class="mt-1 text-lg sm:text-xl font-bold text-indigo-600 dark:text-indigo-400 font-mono">DROP10</p>
                </div>
              </div>
            </div>

            <!-- Right Product Showcase -->
            <div class="lg:col-span-5 flex flex-col gap-4">
              <div data-nav-page="product" data-nav-param="p3" class="group relative flex-1 cursor-pointer overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 min-h-[240px]">
                <img src="${IMG_KEYBOARD}" alt="Tactile 75% Aluminum Keyboard" class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                <div class="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 px-4 py-3 backdrop-blur">
                  <div class="min-w-0 pr-2">
                    <p class="text-xs font-semibold text-slate-900 dark:text-white truncate">Tactile 75% Aluminum Keyboard</p>
                    <p class="text-[11px] text-slate-500 dark:text-slate-400">${state.products[2].availableStock} of ${state.products[2].totalStock} remaining</p>
                  </div>
                  <span class="text-sm font-bold text-slate-900 dark:text-white shrink-0 tabular-nums">$169</span>
                </div>
              </div>

              <div class="grid grid-cols-2 gap-4">
                <div data-nav-page="product" data-nav-param="p1" class="group relative cursor-pointer overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 aspect-[4/3]">
                  <img src="${IMG_CHARGER}" alt="GaN 140W Travel Charger" class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                  <div class="absolute inset-x-2.5 bottom-2.5 flex items-center justify-between rounded-lg bg-white/95 dark:bg-slate-900/95 px-2.5 py-1.5 text-[11px] backdrop-blur">
                    <span class="font-semibold text-slate-900 dark:text-white truncate">GaN 140W</span>
                    <span class="font-bold text-slate-700 dark:text-slate-300 tabular-nums">$69</span>
                  </div>
                </div>
                <div data-nav-page="product" data-nav-param="p4" class="group relative cursor-pointer overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 aspect-[4/3]">
                  <img src="${IMG_HEADPHONES}" alt="Acoustic Studio ANC Headphones" class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                  <div class="absolute inset-x-2.5 bottom-2.5 flex items-center justify-between rounded-lg bg-white/95 dark:bg-slate-900/95 px-2.5 py-1.5 text-[11px] backdrop-blur">
                    <span class="font-semibold text-slate-900 dark:text-white truncate">Studio ANC</span>
                    <span class="font-bold text-slate-700 dark:text-slate-300 tabular-nums">$229</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Current Release Catalog Preview -->
        <section class="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
          <div class="flex items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4 mb-6">
            <div>
              <h2 class="text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-white">Current Release</h2>
              <p class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">${inStockSkus} of ${state.products.length} SKUs ready to ship · ★ ${avgRating} average rating</p>
            </div>
            <button data-nav-page="shop" class="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline shrink-0">
              <span>All products</span>
              <i data-lucide="arrow-right" class="h-3.5 w-3.5"></i>
            </button>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            ${featured.map(p => `
              <div data-nav-page="product" data-nav-param="${p.id}" class="group cursor-pointer overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-colors hover:border-slate-300 dark:hover:border-slate-700">
                <div class="relative aspect-[4/3] bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <img src="${p.image}" alt="${esc(p.name)}" class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                </div>
                <div class="p-4">
                  <p class="text-[11px] font-medium text-slate-500 dark:text-slate-400">${esc(p.category)}</p>
                  <h3 class="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white truncate">${esc(p.name)}</h3>
                  <div class="mt-3 flex items-center justify-between pt-2.5 border-t border-slate-100 dark:border-slate-800">
                    <span class="text-sm font-bold text-slate-900 dark:text-white tabular-nums">${money(p.priceCents)}</span>
                    <span class="text-[11px] font-medium ${p.availableStock <= 5 ? 'text-amber-600 dark:text-amber-400' : 'text-slate-500 dark:text-slate-400'}">${p.availableStock} left</span>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </section>

        <!-- Minimal Policy & Demo Footer Strip -->
        <section class="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
          <div class="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200 dark:divide-slate-800 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            <div class="p-6">
              <p class="text-xs font-semibold text-slate-900 dark:text-white">Protected 10-Minute Holds</p>
              <p class="mt-1.5 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">Reserved items stay locked to your bag while you check out—no cart sniping or double-selling.</p>
            </div>
            <div class="p-6">
              <p class="text-xs font-semibold text-slate-900 dark:text-white">Tracked Courier Delivery</p>
              <p class="mt-1.5 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">Follow every shipment from our Bengaluru fulfillment hub to your doorstep with tax invoices.</p>
            </div>
            <div class="p-6 flex flex-col justify-between gap-3">
              <div>
                <p class="text-xs font-semibold text-slate-900 dark:text-white">Inventory Engine Demo</p>
                <p class="mt-1 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">Test concurrent reservations, idempotency, and TTL recovery live.</p>
              </div>
              <button data-nav-page="demo" class="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline w-fit">
                <span>Open Demo Lab</span>
                <i data-lucide="arrow-right" class="h-3.5 w-3.5"></i>
              </button>
            </div>
          </div>
        </section>
      `;
    }

    // ==================== PAGE 1: SHOP ====================
    function renderShopPage() {
      const cats = ['All', 'Keyboards', 'Audio', 'Displays & Video', 'Accessories & Power'];
      const wl = getUserWishlist();
      const filtered = getFilteredProducts();

      return `
        <section class="mx-auto max-w-7xl px-4 pt-6 pb-6 sm:px-6 lg:px-8">
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <div class="flex flex-wrap items-center gap-2 mb-1.5">
                <span class="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/70 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700 dark:text-indigo-300 ring-1 ring-indigo-200 dark:ring-indigo-800">
                  <span class="h-1.5 w-1.5 rounded-full bg-indigo-600 dark:bg-indigo-400 animate-pulse"></span> Live Drop
                </span>
                <span id="saleTimer" class="rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 dark:text-slate-300 font-mono">
                  Ends in ${formatCountdown(state.saleEndsAt - Date.now())}
                </span>
              </div>
              <h1 class="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">Hardware Drop Catalog</h1>
            </div>
            <p class="text-xs text-slate-500 dark:text-slate-400">Showing <strong class="text-slate-900 dark:text-white">${filtered.length}</strong> of ${state.products.length} products</p>
          </div>

          <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-3.5 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div class="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 lg:pb-0">
              ${cats.map(c => `<button data-cat="${c}" class="shrink-0 min-h-[36px] rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${state.category === c ? 'bg-slate-900 dark:bg-indigo-600 text-white' : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'}">${c}</button>`).join('')}
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <div class="relative flex-1 sm:flex-initial">
                <i data-lucide="search" class="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400"></i>
                <input id="searchInput" value="${esc(state.search)}" placeholder="Search gear... ( / )" class="w-full sm:w-52 min-h-[38px] rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white placeholder:text-slate-400 py-2 pl-9 pr-4 text-xs focus:border-indigo-500 focus:outline-none" />
              </div>
              <label class="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300">
                <input id="inStockCheck" type="checkbox" ${state.inStockOnly ? 'checked' : ''} class="rounded border-slate-300 dark:border-slate-600 text-indigo-600" />
                <span>In Stock</span>
              </label>
              <select id="sortSelect" class="min-h-[38px] rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 focus:border-indigo-500 focus:outline-none">
                <option value="featured" ${state.sortBy === 'featured' ? 'selected' : ''}>Featured</option>
                <option value="price-asc" ${state.sortBy === 'price-asc' ? 'selected' : ''}>Price: Low → High</option>
                <option value="price-desc" ${state.sortBy === 'price-desc' ? 'selected' : ''}>Price: High → Low</option>
                <option value="stock-asc" ${state.sortBy === 'stock-asc' ? 'selected' : ''}>Low Stock First</option>
                <option value="rating" ${state.sortBy === 'rating' ? 'selected' : ''}>Top Rated</option>
              </select>
            </div>
          </div>

          ${filtered.length === 0 ? `
            <div class="mt-8 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 py-14 text-center px-4">
              <p class="text-sm font-semibold text-slate-900 dark:text-white">No products match your filters</p>
              <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">Try another search term or reset your filters.</p>
              <button id="clearFiltersBtn" class="mt-4 min-h-[40px] rounded-full bg-slate-900 dark:bg-indigo-600 px-5 py-2 text-xs font-semibold text-white">Reset Filters</button>
            </div>
          ` : `
            <div class="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              ${filtered.map(p => {
                const pct = p.totalStock > 0 ? Math.round((p.availableStock / p.totalStock) * 100) : 0;
                const soldOut = p.availableStock <= 0;
                const low = !soldOut && p.availableStock <= 5;
                const wished = wl.includes(p.id);
                const onWl = state.user && p.waitlist.includes(state.user.email);
                return `
                  <article class="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 transition-all hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-md">
                    <div data-nav-page="product" data-nav-param="${p.id}" class="relative aspect-[4/3] cursor-pointer overflow-hidden bg-slate-100 dark:bg-slate-800">
                      <img src="${p.image}" alt="${esc(p.name)}" class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${soldOut ? 'opacity-65 grayscale-[30%]' : ''}" />
                      <div class="absolute left-3 top-3 flex flex-wrap gap-1.5">
                        <span class="rounded-full bg-white/95 dark:bg-slate-900/90 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700 dark:text-slate-200 shadow-xs">${esc(p.category)}</span>
                        ${p.badge ? `<span class="rounded-full bg-slate-900 dark:bg-indigo-600 px-2.5 py-0.5 text-[11px] font-semibold text-white">${esc(p.badge)}</span>` : ''}
                      </div>
                      <button data-wish="${p.id}" class="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 dark:bg-slate-900/90 shadow-xs transition-colors ${wished ? 'text-rose-500' : 'text-slate-400 hover:text-rose-500'}" aria-label="Save to wishlist">
                        <i data-lucide="heart" class="h-4 w-4 ${wished ? 'fill-rose-500' : ''}"></i>
                      </button>
                    </div>
                    <div class="flex flex-1 flex-col p-4">
                      <div class="flex items-start justify-between gap-2">
                        <h3 data-nav-page="product" data-nav-param="${p.id}" class="cursor-pointer text-sm font-bold text-slate-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors leading-snug">${esc(p.name)}</h3>
                        <span class="inline-flex shrink-0 items-center gap-0.5 text-xs font-semibold text-amber-500">★ ${p.rating}</span>
                      </div>
                      <p class="mt-1 text-xs text-slate-500 dark:text-slate-400 line-clamp-2">${esc(p.tagline)}</p>
                      <div class="mt-3 flex items-baseline gap-2">
                        <span class="text-lg font-extrabold text-slate-900 dark:text-white">${money(p.priceCents)}</span>
                        ${p.compareAtCents ? `<span class="text-xs text-slate-400 line-through">${money(p.compareAtCents)}</span>` : ''}
                      </div>
                      <div class="mt-3.5 space-y-1.5">
                        <div class="flex items-center justify-between text-[11px] font-semibold">
                          <span class="${soldOut ? 'text-rose-600 dark:text-rose-400' : low ? 'text-amber-600 dark:text-amber-400' : 'text-emerald-600 dark:text-emerald-400'}">${soldOut ? 'Sold Out' : low ? `Only ${p.availableStock} left` : `${p.availableStock} available`}</span>
                          <span class="text-slate-400">${pct}%</span>
                        </div>
                        <div class="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                          <div class="h-full rounded-full transition-all duration-500 ${soldOut ? 'bg-slate-300 dark:bg-slate-700' : low ? 'bg-amber-500' : 'bg-emerald-500'}" style="width:${pct}%"></div>
                        </div>
                      </div>
                      <div class="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
                        ${soldOut ? `
                          <button data-waitlist="${p.id}" class="flex-1 min-h-[40px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                            ${onWl ? '✓ On Waitlist' : 'Notify When Restocked'}
                          </button>
                        ` : `
                          <button data-reserve="${p.id}" class="flex-1 min-h-[40px] rounded-xl bg-slate-900 dark:bg-indigo-600 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:hover:bg-indigo-500 transition-colors">
                            Reserve · 10m Hold
                          </button>
                        `}
                        <button data-nav-page="product" data-nav-param="${p.id}" class="min-h-[40px] rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                          Details
                        </button>
                      </div>
                    </div>
                  </article>
                `;
              }).join('')}
            </div>
          `}
        </section>
      `;
    }

    // ==================== PAGE 2: PRODUCT DETAIL ====================
    function renderProductPage(productId) {
      const p = state.products.find(x => x.id === productId) || state.products[0];
      const pct = p.totalStock > 0 ? Math.round((p.availableStock / p.totalStock) * 100) : 0;
      const soldOut = p.availableStock <= 0;
      const wished = getUserWishlist().includes(p.id);
      const onWl = state.user && p.waitlist.includes(state.user.email);
      const related = state.products.filter(x => x.id !== p.id).slice(0, 4);

      return `
        <section class="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
          ${renderBackBar([
            { label: 'Shop', page: 'shop', category: 'All' },
            { label: p.category, page: 'shop', category: p.category },
            { label: p.name }
          ], 'shop', 'Shop')}

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-8 shadow-sm">
            <div class="lg:col-span-6 space-y-4">
              <div class="overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-800 aspect-[4/3] ring-1 ring-slate-200/80 dark:ring-slate-700">
                <img src="${p.image}" alt="${esc(p.name)}" class="h-full w-full object-cover" />
              </div>
              <div class="grid grid-cols-3 gap-3 text-center">
                <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 p-3">
                  <p class="text-[11px] font-semibold text-slate-500 dark:text-slate-400">Checkout Hold</p>
                  <p class="mt-0.5 text-xs font-bold text-slate-900 dark:text-white">10 Minutes</p>
                </div>
                <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 p-3">
                  <p class="text-[11px] font-semibold text-slate-500 dark:text-slate-400">Shipping</p>
                  <p class="mt-0.5 text-xs font-bold text-slate-900 dark:text-white">Free Tracked</p>
                </div>
                <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 p-3">
                  <p class="text-[11px] font-semibold text-slate-500 dark:text-slate-400">Warranty</p>
                  <p class="mt-0.5 text-xs font-bold text-slate-900 dark:text-white">2-Year Care</p>
                </div>
              </div>
            </div>

            <div class="lg:col-span-6 flex flex-col justify-between space-y-5">
              <div class="space-y-4">
                <div class="flex flex-wrap items-center gap-2">
                  <span class="rounded-full bg-slate-100 dark:bg-slate-800 px-3 py-1 text-xs font-semibold text-slate-700 dark:text-slate-300">${esc(p.category)}</span>
                  <span class="font-mono text-xs text-slate-400">SKU: ${esc(p.sku)}</span>
                  <span class="ml-auto inline-flex items-center gap-1 text-xs font-bold text-amber-500">★ ${p.rating} (${p.reviews.length} reviews)</span>
                </div>

                <div>
                  <h1 class="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">${esc(p.name)}</h1>
                  <p class="mt-1.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">${esc(p.description)}</p>
                </div>

                <div class="flex items-baseline gap-3">
                  <span class="text-3xl font-extrabold text-slate-900 dark:text-white">${money(p.priceCents)}</span>
                  ${p.compareAtCents ? `<span class="text-sm text-slate-400 line-through">${money(p.compareAtCents)}</span>
                  <span class="rounded-full bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">Save ${money(p.compareAtCents - p.priceCents)}</span>` : ''}
                </div>

                <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 p-4 space-y-2">
                  <div class="flex items-center justify-between text-xs font-semibold">
                    <span class="${soldOut ? 'text-rose-600 dark:text-rose-400' : p.availableStock <= 5 ? 'text-amber-600 dark:text-amber-400' : 'text-emerald-700 dark:text-emerald-400'}">
                      ${soldOut ? 'Currently Sold Out' : `${p.availableStock} of ${p.totalStock} units remaining in this drop`}
                    </span>
                    <span class="text-slate-500 dark:text-slate-400">${pct}%</span>
                  </div>
                  <div class="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                    <div class="h-full rounded-full ${soldOut ? 'bg-slate-400' : p.availableStock <= 5 ? 'bg-amber-500' : 'bg-emerald-500'}" style="width:${pct}%"></div>
                  </div>
                </div>

                <div>
                  <h2 class="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">Key Specifications</h2>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    ${p.specs.map(s => `
                      <div class="flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200">
                        <i data-lucide="check" class="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400 shrink-0"></i>
                        <span>${esc(s)}</span>
                      </div>
                    `).join('')}
                  </div>
                </div>
              </div>

              <div class="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                ${soldOut ? `
                  <button data-waitlist="${p.id}" class="flex-1 min-h-[48px] rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-500 transition-colors">
                    ${onWl ? '✓ On Restock Waitlist' : 'Notify Me When Back in Stock'}
                  </button>
                ` : `
                  <button data-reserve-go="${p.id}" class="flex-1 min-h-[48px] rounded-xl bg-slate-900 dark:bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800 dark:hover:bg-indigo-500 transition-colors">
                    Reserve & Open Bag · ${money(p.priceCents)}
                  </button>
                  <button data-reserve="${p.id}" class="min-h-[48px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-3 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                    + Hold in Bag
                  </button>
                `}
                <button data-wish="${p.id}" class="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold ${wished ? 'text-rose-600 dark:text-rose-400 border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40' : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'}">
                  <i data-lucide="heart" class="h-4 w-4 ${wished ? 'fill-rose-500' : ''}"></i>
                  <span class="sm:hidden">${wished ? 'Saved' : 'Save'}</span>
                </button>
              </div>
            </div>
          </div>

          <!-- Verified Reviews -->
          <div class="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div class="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-7">
              <h2 class="text-lg font-bold text-slate-900 dark:text-white mb-4">Verified Buyer Reviews (${p.reviews.length})</h2>
              <div class="space-y-3.5">
                ${p.reviews.map(r => `
                  <div class="rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 p-4">
                    <div class="flex items-center justify-between gap-2">
                      <div class="flex items-center gap-2">
                        <span class="flex h-7 w-7 items-center justify-center rounded-full bg-slate-900 dark:bg-indigo-600 text-[10px] font-bold text-white">${initials(r.author)}</span>
                        <span class="text-xs font-bold text-slate-900 dark:text-white">${esc(r.author)}</span>
                        <span class="text-[11px] text-slate-400">· ${esc(r.date || 'Verified')}</span>
                      </div>
                      <span class="text-xs font-bold text-amber-500">${'★'.repeat(r.rating)}</span>
                    </div>
                    <p class="mt-2 text-xs font-semibold text-slate-900 dark:text-white">${esc(r.title)}</p>
                    <p class="mt-0.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">${esc(r.comment)}</p>
                  </div>
                `).join('')}
              </div>
            </div>

            <div class="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-7 h-fit">
              <h2 class="text-lg font-bold text-slate-900 dark:text-white mb-1">Write a Review</h2>
              <p class="text-xs text-slate-500 dark:text-slate-400 mb-4">Share your build quality and desk experience with the community.</p>
              <form id="reviewForm" data-product-id="${p.id}" class="space-y-3">
                <div>
                  <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Rating</label>
                  <select id="revRating" class="w-full min-h-[42px] rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-3 text-xs font-medium">
                    <option value="5">★★★★★ (5 — Outstanding)</option>
                    <option value="4">★★★★☆ (4 — Great)</option>
                    <option value="3">★★★☆☆ (3 — Good)</option>
                  </select>
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Headline</label>
                  <input id="revTitle" required placeholder="e.g., Rock-solid build quality" class="w-full min-h-[42px] rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-3 text-xs focus:border-indigo-500 focus:outline-none" />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Your Review</label>
                  <textarea id="revComment" required rows="3" placeholder="What stood out about this gear?" class="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white p-3 text-xs focus:border-indigo-500 focus:outline-none"></textarea>
                </div>
                <button type="submit" class="w-full min-h-[44px] rounded-xl bg-slate-900 dark:bg-indigo-600 text-xs font-semibold text-white hover:bg-slate-800 dark:hover:bg-indigo-500 transition-colors">Post Review</button>
              </form>
            </div>
          </div>

          <!-- Related Hardware -->
          <div class="mt-10">
            <h2 class="text-base font-bold text-slate-900 dark:text-white mb-4">More from this Drop</h2>
            <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
              ${related.map(rp => `
                <button data-nav-page="product" data-nav-param="${rp.id}" class="text-left group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden hover:shadow-md transition-all">
                  <div class="aspect-[4/3] bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <img src="${rp.image}" alt="${esc(rp.name)}" class="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  </div>
                  <div class="p-3">
                    <p class="text-xs font-bold text-slate-900 dark:text-white truncate">${esc(rp.name)}</p>
                    <p class="mt-0.5 text-xs font-semibold text-slate-600 dark:text-slate-400">${money(rp.priceCents)}</p>
                  </div>
                </button>
              `).join('')}
            </div>
          </div>
        </section>
      `;
    }

    // ==================== PAGE 3: BAG ====================
    function renderBagPage() {
      const { resvs, subtotal, discount, total } = computeBagTotals();

      return `
        <section class="mx-auto max-w-6xl px-4 pt-6 sm:px-6 lg:px-8">
          ${renderBackBar([{ label: 'Shop', page: 'shop' }, { label: 'Shopping Bag' }], 'shop', 'Shop')}

          <div class="mb-6">
            <h1 class="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">Your Bag</h1>
            <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">Reserved units are exclusively held for 10 minutes while you complete checkout.</p>
          </div>

          ${!state.user ? `
            <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-10 text-center">
              <p class="text-sm font-bold text-slate-900 dark:text-white">Sign in to view your active holds</p>
              <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">Your 10-minute checkout reservations are tied to your StockPulse account.</p>
              <button data-nav-page="signin" class="mt-4 min-h-[44px] rounded-full bg-slate-900 dark:bg-indigo-600 px-6 py-2.5 text-xs font-semibold text-white">Sign In</button>
            </div>
          ` : resvs.length === 0 ? `
            <div class="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-12 text-center">
              <div class="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 mb-3">
                <i data-lucide="shopping-bag" class="h-6 w-6"></i>
              </div>
              <p class="text-base font-bold text-slate-900 dark:text-white">Your bag is empty</p>
              <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">Reserve any live drop item to start a protected 10-minute checkout hold.</p>
              <button data-nav-page="shop" class="mt-5 min-h-[44px] rounded-full bg-slate-900 dark:bg-indigo-600 px-6 py-2.5 text-xs font-semibold text-white hover:bg-slate-800 dark:hover:bg-indigo-500">Browse Live Drop</button>
            </div>
          ` : `
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div class="lg:col-span-8 space-y-3.5">
                ${resvs.map(r => `
                  <div class="flex flex-col sm:flex-row sm:items-center gap-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-2xs">
                    <img src="${r.image}" alt="${esc(r.productName)}" data-nav-page="product" data-nav-param="${r.productId}" class="h-24 w-full sm:h-20 sm:w-28 cursor-pointer rounded-xl object-cover bg-slate-100 dark:bg-slate-800 shrink-0" />
                    <div class="flex-1 min-w-0">
                      <div class="flex items-start justify-between gap-2">
                        <h3 data-nav-page="product" data-nav-param="${r.productId}" class="cursor-pointer text-sm font-bold text-slate-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400">${esc(r.productName)}</h3>
                        <span class="text-sm font-extrabold text-slate-900 dark:text-white shrink-0">${money(r.priceCents * r.quantity)}</span>
                      </div>
                      <p class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Qty ${r.quantity} · ${money(r.priceCents)} each</p>
                      <div class="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                        <span class="inline-flex items-center gap-1.5 rounded-full bg-amber-50 dark:bg-amber-950/60 px-2.5 py-1 text-[11px] font-semibold text-amber-700 dark:text-amber-300 ring-1 ring-amber-200 dark:ring-amber-800">
                          <i data-lucide="clock" class="h-3 w-3"></i>
                          Hold expires in <span class="font-mono" data-hold-exp="${r.expiresAt}">${formatHold(r.expiresAt - Date.now())}</span>
                        </span>
                        <button data-release="${r.id}" class="text-xs font-semibold text-rose-600 dark:text-rose-400 hover:underline">Release Hold</button>
                      </div>
                    </div>
                  </div>
                `).join('')}
              </div>

              <div class="lg:col-span-4">
                <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4 sticky top-20">
                  <h2 class="text-base font-bold text-slate-900 dark:text-white">Order Summary</h2>
                  <form id="promoForm" class="flex gap-2">
                    <input id="promoInput" value="${esc(state.appliedPromo || '')}" placeholder="Promo (DROP10 / PULSE25)" class="flex-1 min-h-[42px] rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-3 text-xs uppercase focus:border-indigo-500 focus:outline-none" />
                    <button type="submit" class="min-h-[42px] rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700">Apply</button>
                  </form>
                  ${state.appliedPromo ? `
                    <div class="flex items-center justify-between rounded-xl bg-emerald-50 dark:bg-emerald-950/60 px-3 py-2 text-xs text-emerald-800 dark:text-emerald-300">
                      <span><strong>${state.appliedPromo}</strong> applied</span>
                      <button id="removePromoBtn" class="font-semibold underline">Remove</button>
                    </div>
                  ` : ''}
                  <div class="space-y-2 border-t border-slate-100 dark:border-slate-800 pt-3 text-xs">
                    <div class="flex justify-between text-slate-600 dark:text-slate-400"><span>Subtotal</span><span class="font-semibold text-slate-900 dark:text-white">${money(subtotal)}</span></div>
                    ${discount > 0 ? `<div class="flex justify-between text-emerald-600 dark:text-emerald-400"><span>Promo Discount</span><span class="font-semibold">-${money(discount)}</span></div>` : ''}
                    <div class="flex justify-between text-slate-600 dark:text-slate-400"><span>Estimated Shipping</span><span class="font-semibold text-emerald-600 dark:text-emerald-400">Free</span></div>
                    <div class="flex justify-between border-t border-slate-100 dark:border-slate-800 pt-2.5 text-base font-extrabold text-slate-900 dark:text-white"><span>Total</span><span>${money(total)}</span></div>
                  </div>
                  <button data-nav-page="checkout" class="w-full min-h-[48px] rounded-xl bg-slate-900 dark:bg-indigo-600 text-sm font-semibold text-white hover:bg-slate-800 dark:hover:bg-indigo-500 transition-colors">
                    Proceed to Checkout →
                  </button>
                </div>
              </div>
            </div>
          `}
        </section>
      `;
    }

    // ==================== PAGE 4: CHECKOUT ====================
    function renderCheckoutPage() {
      if (!state.user) return renderSignInPage();
      const { resvs, subtotal, discount, shipping, total } = computeBagTotals();
      if (resvs.length === 0) return renderBagPage();
      const addr = state.checkoutDraft || state.user.address || { fullName: state.user.name, line1: '', city: '', postalCode: '' };

      return `
        <section class="mx-auto max-w-5xl px-4 pt-6 sm:px-6 lg:px-8">
          ${renderBackBar([
            { label: 'Shop', page: 'shop' },
            { label: 'Bag', page: 'bag' },
            { label: 'Checkout' }
          ], 'bag', 'Bag')}

          <div class="mb-6 flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span class="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">✓</span>
            <span class="text-slate-800 dark:text-slate-200">1. Bag</span>
            <span class="h-px flex-1 bg-slate-200 dark:bg-slate-700 max-w-[40px]"></span>
            <span class="inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 dark:bg-indigo-600 text-white">2</span>
            <span class="text-slate-900 dark:text-white">2. Shipping & Payment</span>
            <span class="h-px flex-1 bg-slate-200 dark:bg-slate-700 max-w-[40px]"></span>
            <span class="inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-200 dark:bg-slate-800 text-slate-500">3</span>
            <span>3. Live Tracking</span>
          </div>

          <form id="checkoutForm" class="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div class="lg:col-span-7 space-y-5">
              <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
                <h2 class="text-base font-bold text-slate-900 dark:text-white">Shipping Destination</h2>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div class="sm:col-span-2">
                    <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
                    <input id="shipName" required value="${esc(addr.fullName)}" class="w-full min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-3.5 text-sm focus:border-indigo-500 focus:outline-none" />
                  </div>
                  <div class="sm:col-span-2">
                    <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Street Address</label>
                    <input id="shipLine1" required value="${esc(addr.line1)}" class="w-full min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-3.5 text-sm focus:border-indigo-500 focus:outline-none" />
                  </div>
                  <div>
                    <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">City</label>
                    <input id="shipCity" required value="${esc(addr.city)}" class="w-full min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-3.5 text-sm focus:border-indigo-500 focus:outline-none" />
                  </div>
                  <div>
                    <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Postal Code</label>
                    <input id="shipZip" required value="${esc(addr.postalCode)}" class="w-full min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-3.5 text-sm focus:border-indigo-500 focus:outline-none" />
                  </div>
                </div>
              </div>

              <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-3">
                <h2 class="text-base font-bold text-slate-900 dark:text-white">Delivery Speed</h2>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label class="flex cursor-pointer items-center justify-between rounded-2xl border p-3.5 ${state.shippingMethod === 'standard' ? 'border-slate-900 dark:border-indigo-500 bg-slate-50 dark:bg-indigo-950/30' : 'border-slate-200 dark:border-slate-700'}">
                    <div class="flex items-center gap-2.5">
                      <input type="radio" name="shipMethod" value="standard" ${state.shippingMethod === 'standard' ? 'checked' : ''} class="text-indigo-600" />
                      <div>
                        <p class="text-xs font-bold text-slate-900 dark:text-white">Standard Tracked</p>
                        <p class="text-[11px] text-slate-500 dark:text-slate-400">3–4 business days</p>
                      </div>
                    </div>
                    <span class="text-xs font-bold text-emerald-600 dark:text-emerald-400">Free</span>
                  </label>
                  <label class="flex cursor-pointer items-center justify-between rounded-2xl border p-3.5 ${state.shippingMethod === 'express' ? 'border-slate-900 dark:border-indigo-500 bg-slate-50 dark:bg-indigo-950/30' : 'border-slate-200 dark:border-slate-700'}">
                    <div class="flex items-center gap-2.5">
                      <input type="radio" name="shipMethod" value="express" ${state.shippingMethod === 'express' ? 'checked' : ''} class="text-indigo-600" />
                      <div>
                        <p class="text-xs font-bold text-slate-900 dark:text-white">Priority Air Express</p>
                        <p class="text-[11px] text-slate-500 dark:text-slate-400">Next-day courier</p>
                      </div>
                    </div>
                    <span class="text-xs font-bold text-slate-900 dark:text-white">$12.00</span>
                  </label>
                </div>
              </div>

              <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6">
                <h2 class="text-base font-bold text-slate-900 dark:text-white mb-2">Payment Method</h2>
                <div class="flex items-center justify-between rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 px-4 py-3">
                  <div class="flex items-center gap-3">
                    <span class="rounded-lg bg-slate-900 dark:bg-indigo-600 px-2 py-1 text-[10px] font-bold text-white">VISA</span>
                    <div>
                      <p class="text-xs font-bold text-slate-900 dark:text-white">Saved Card ending in •••• 4242</p>
                      <p class="text-[11px] text-slate-500 dark:text-slate-400">Instant atomic checkout capture</p>
                    </div>
                  </div>
                  <i data-lucide="shield-check" class="h-4 w-4 text-emerald-500"></i>
                </div>
              </div>
            </div>

            <div class="lg:col-span-5">
              <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4 sticky top-20">
                <h2 class="text-base font-bold text-slate-900 dark:text-white">Items Held (${resvs.length})</h2>
                <div class="space-y-3 max-h-60 overflow-y-auto pr-1">
                  ${resvs.map(r => `
                    <div class="flex items-center gap-3">
                      <img src="${r.image}" alt="${esc(r.productName)}" class="h-12 w-14 rounded-lg object-cover bg-slate-100 dark:bg-slate-800" />
                      <div class="flex-1 min-w-0">
                        <p class="text-xs font-semibold text-slate-900 dark:text-white truncate">${esc(r.productName)}</p>
                        <p class="text-[11px] text-slate-500 dark:text-slate-400">Qty ${r.quantity} · <span class="font-mono text-amber-600 dark:text-amber-400" data-hold-exp="${r.expiresAt}">${formatHold(r.expiresAt - Date.now())}</span></p>
                      </div>
                      <span class="text-xs font-bold text-slate-900 dark:text-white">${money(r.priceCents * r.quantity)}</span>
                    </div>
                  `).join('')}
                </div>
                <div class="space-y-2 border-t border-slate-100 dark:border-slate-800 pt-3 text-xs">
                  <div class="flex justify-between text-slate-600 dark:text-slate-400"><span>Subtotal</span><span class="font-semibold text-slate-900 dark:text-white">${money(subtotal)}</span></div>
                  ${discount > 0 ? `<div class="flex justify-between text-emerald-600 dark:text-emerald-400"><span>Promo (${state.appliedPromo})</span><span class="font-semibold">-${money(discount)}</span></div>` : ''}
                  <div class="flex justify-between text-slate-600 dark:text-slate-400"><span>Shipping</span><span class="font-semibold text-slate-900 dark:text-white">${shipping > 0 ? money(shipping) : 'Free'}</span></div>
                  <div class="flex justify-between border-t border-slate-100 dark:border-slate-800 pt-2.5 text-base font-extrabold text-slate-900 dark:text-white"><span>Total Due</span><span>${money(total)}</span></div>
                </div>
                <button type="submit" class="w-full min-h-[48px] rounded-xl bg-slate-900 dark:bg-indigo-600 text-sm font-semibold text-white hover:bg-slate-800 dark:hover:bg-indigo-500 transition-colors">
                  Pay ${money(total)} & Confirm Order
                </button>
              </div>
            </div>
          </form>
        </section>
      `;
    }

    // ==================== PAGE 5: ORDERS & TRACKING LIST ====================
    function renderOrdersPage() {
      if (!state.user) {
        return `
          <section class="mx-auto max-w-4xl px-4 pt-10 text-center">
            <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-10">
              <h1 class="text-xl font-extrabold text-slate-900 dark:text-white">Sign in to track your orders</h1>
              <p class="mt-1.5 text-xs text-slate-500 dark:text-slate-400">View live courier timelines, past drop receipts, and downloadable tax invoices.</p>
              <button data-nav-page="signin" class="mt-5 min-h-[44px] rounded-full bg-slate-900 dark:bg-indigo-600 px-6 py-2.5 text-xs font-semibold text-white">Sign In</button>
            </div>
          </section>
        `;
      }
      const allOrders = getUserOrders();
      const filtered = allOrders.filter(o => {
        if (state.orderFilter !== 'ALL' && o.status !== state.orderFilter) return false;
        if (state.orderSearch.trim()) {
          const q = state.orderSearch.trim().toLowerCase();
          return o.id.toLowerCase().includes(q) || o.trackingNumber.toLowerCase().includes(q) || o.items.some(i => i.name.toLowerCase().includes(q));
        }
        return true;
      });

      const filters = [
        { key: 'ALL', label: `All (${allOrders.length})` },
        { key: 'IN_TRANSIT', label: `In Transit (${allOrders.filter(o => o.status === 'IN_TRANSIT').length})` },
        { key: 'PROCESSING', label: `Processing (${allOrders.filter(o => o.status === 'PROCESSING').length})` },
        { key: 'DELIVERED', label: `Delivered (${allOrders.filter(o => o.status === 'DELIVERED').length})` }
      ];

      return `
        <section class="mx-auto max-w-6xl px-4 pt-6 sm:px-6 lg:px-8">
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <h1 class="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">Orders & Shipment Tracking</h1>
              <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">Select any order to view live courier milestones and printable tax invoices.</p>
            </div>
            <button data-nav-page="dashboard" class="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 w-fit">
              <i data-lucide="bar-chart-3" class="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400"></i>
              <span>View Spending Stats</span>
            </button>
          </div>

          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <div class="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
              ${filters.map(f => `
                <button data-order-filter="${f.key}" class="shrink-0 min-h-[36px] rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${state.orderFilter === f.key ? 'bg-slate-900 dark:bg-indigo-600 text-white' : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'}">${f.label}</button>
              `).join('')}
            </div>
            <input id="orderSearchInput" value="${esc(state.orderSearch)}" placeholder="Search order ID or item..." class="w-full sm:w-64 min-h-[38px] rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white placeholder:text-slate-400 px-4 py-2 text-xs focus:border-indigo-500 focus:outline-none" />
          </div>

          ${filtered.length === 0 ? `
            <div class="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-12 text-center">
              <p class="text-sm font-bold text-slate-900 dark:text-white">No orders found</p>
              <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">Reserve and check out a drop item to see live tracking here.</p>
              <button data-nav-page="shop" class="mt-4 min-h-[42px] rounded-full bg-slate-900 dark:bg-indigo-600 px-5 py-2 text-xs font-semibold text-white">Explore Live Drop</button>
            </div>
          ` : `
            <div class="space-y-4">
              ${filtered.map(o => {
                const progress = Math.round(((o.stepIndex + 1) / 5) * 100);
                return `
                  <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-sm transition-all">
                    <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-3.5">
                      <div class="flex flex-wrap items-center gap-2.5">
                        <span class="font-mono text-xs font-bold text-slate-900 dark:text-white">${esc(o.id)}</span>
                        ${statusBadge(o.status)}
                        <span class="text-xs text-slate-500 dark:text-slate-400">${esc(o.createdAt)}</span>
                      </div>
                      <div class="flex items-center gap-3">
                        <span class="text-sm font-extrabold text-slate-900 dark:text-white">${money(o.totalCents)}</span>
                        <button data-nav-page="order-detail" data-nav-param="${o.id}" class="inline-flex min-h-[36px] items-center gap-1 rounded-full bg-slate-900 dark:bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 dark:hover:bg-indigo-500">
                          <span>Track & Invoice</span>
                          <i data-lucide="chevron-right" class="h-3.5 w-3.5"></i>
                        </button>
                      </div>
                    </div>

                    <div class="mt-3.5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                      <div class="md:col-span-7 space-y-2">
                        ${o.items.map(it => `
                          <div class="flex items-center gap-3">
                            <img src="${it.image}" alt="${esc(it.name)}" class="h-12 w-14 rounded-lg object-cover bg-slate-100 dark:bg-slate-800 shrink-0" />
                            <div class="min-w-0">
                              <p class="text-xs font-bold text-slate-900 dark:text-white truncate">${esc(it.name)}</p>
                              <p class="text-[11px] text-slate-500 dark:text-slate-400">Qty ${it.quantity} · ${money(it.priceCents)}</p>
                            </div>
                          </div>
                        `).join('')}
                      </div>
                      <div class="md:col-span-5 rounded-xl bg-slate-50 dark:bg-slate-800/70 p-3">
                        <div class="flex items-center justify-between text-[11px] font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                          <span>${esc(o.carrier)} · ${esc(o.eta)}</span>
                          <span>${progress}%</span>
                        </div>
                        <div class="h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                          <div class="h-full rounded-full ${o.status === 'DELIVERED' ? 'bg-emerald-500' : 'bg-indigo-600 dark:bg-indigo-500'}" style="width:${progress}%"></div>
                        </div>
                        <p class="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400 truncate">${esc(o.timeline[o.stepIndex]?.note || '')}</p>
                      </div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          `}
        </section>
      `;
    }

    // ==================== PAGE 6: ORDER DETAIL & LIVE TRACKING ====================
    function renderOrderDetailPage(orderId) {
      if (!state.user) return renderSignInPage();
      const o = getUserOrders().find(x => x.id === orderId) || getUserOrders()[0];
      if (!o) return renderOrdersPage();

      return `
        <section class="mx-auto max-w-5xl px-4 pt-6 sm:px-6 lg:px-8">
          <div class="no-print">
            ${renderBackBar([
              { label: 'Orders & Tracking', page: 'orders' },
              { label: o.id }
            ], 'orders', 'Orders')}
          </div>

          <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-8 shadow-sm space-y-6">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-5">
              <div>
                <div class="flex flex-wrap items-center gap-2.5">
                  <h1 class="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white font-mono">${esc(o.id)}</h1>
                  ${statusBadge(o.status)}
                </div>
                <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">Placed ${esc(o.createdAt)} · ${esc(o.carrier)} · ${esc(o.eta)}</p>
              </div>
              <div class="no-print flex flex-wrap items-center gap-2">
                <button data-copy="${esc(o.trackingNumber)}" class="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700">
                  <i data-lucide="copy" class="h-3.5 w-3.5"></i>
                  <span class="font-mono">${esc(o.trackingNumber)}</span>
                </button>
                <button id="printInvoiceBtn" class="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-slate-900 dark:bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 dark:hover:bg-indigo-500">
                  <i data-lucide="printer" class="h-3.5 w-3.5"></i>
                  <span>Print Invoice</span>
                </button>
              </div>
            </div>

            <div>
              <h2 class="text-sm font-bold text-slate-900 dark:text-white mb-4">Live Shipment Milestones</h2>
              <div class="space-y-4">
                ${o.timeline.map((step, idx) => {
                  const done = idx <= o.stepIndex;
                  const current = idx === o.stepIndex;
                  return `
                    <div class="flex gap-3.5">
                      <div class="flex flex-col items-center">
                        <span class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${done ? (current ? 'bg-indigo-600 text-white ring-4 ring-indigo-100 dark:ring-indigo-900/60' : 'bg-emerald-500 text-white') : 'bg-slate-100 dark:bg-slate-800 text-slate-400'}">
                          ${done ? '✓' : idx + 1}
                        </span>
                        ${idx < o.timeline.length - 1 ? `<span class="w-0.5 flex-1 my-1 ${idx < o.stepIndex ? 'bg-emerald-400' : 'bg-slate-200 dark:bg-slate-700'}"></span>` : ''}
                      </div>
                      <div class="pb-3 flex-1">
                        <div class="flex flex-wrap items-center justify-between gap-2">
                          <p class="text-xs sm:text-sm font-bold ${done ? 'text-slate-900 dark:text-white' : 'text-slate-400 dark:text-slate-500'}">${esc(step.label)}</p>
                          <span class="text-[11px] font-medium text-slate-500 dark:text-slate-400">${esc(step.time)}</span>
                        </div>
                        <p class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">${esc(step.note)}</p>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-12 gap-5 border-t border-slate-100 dark:border-slate-800 pt-6">
              <div class="md:col-span-7 space-y-3">
                <h3 class="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Items in Shipment</h3>
                ${o.items.map(it => `
                  <div class="flex items-center justify-between gap-3 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 p-3">
                    <div class="flex items-center gap-3 min-w-0">
                      <img src="${it.image}" alt="${esc(it.name)}" class="h-12 w-14 rounded-lg object-cover bg-white dark:bg-slate-900 shrink-0" />
                      <div class="min-w-0">
                        <button data-nav-page="product" data-nav-param="${it.productId}" class="text-left text-xs font-bold text-slate-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 truncate block">${esc(it.name)}</button>
                        <p class="text-[11px] text-slate-500 dark:text-slate-400">Qty ${it.quantity} × ${money(it.priceCents)}</p>
                      </div>
                    </div>
                    <span class="text-xs font-bold text-slate-900 dark:text-white shrink-0">${money(it.priceCents * it.quantity)}</span>
                  </div>
                `).join('')}
              </div>

              <div class="md:col-span-5 space-y-4">
                <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 p-4 text-xs space-y-1">
                  <p class="font-bold text-slate-900 dark:text-white mb-1">Shipping Address</p>
                  <p class="text-slate-700 dark:text-slate-200">${esc(o.shippingAddress.fullName)}</p>
                  <p class="text-slate-600 dark:text-slate-400">${esc(o.shippingAddress.line1)}</p>
                  <p class="text-slate-600 dark:text-slate-400">${esc(o.shippingAddress.city)}, ${esc(o.shippingAddress.postalCode)}</p>
                </div>
                <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 text-xs space-y-2">
                  <div class="flex justify-between text-slate-600 dark:text-slate-400"><span>Subtotal</span><span class="font-semibold text-slate-900 dark:text-white">${money(o.subtotalCents)}</span></div>
                  ${o.discountCents > 0 ? `<div class="flex justify-between text-emerald-600 dark:text-emerald-400"><span>Promo (${esc(o.promoCode || 'PROMO')})</span><span class="font-semibold">-${money(o.discountCents)}</span></div>` : ''}
                  <div class="flex justify-between text-slate-600 dark:text-slate-400"><span>Shipping</span><span class="font-semibold text-slate-900 dark:text-white">${o.shippingCents > 0 ? money(o.shippingCents) : 'Free'}</span></div>
                  <div class="flex justify-between border-t border-slate-100 dark:border-slate-800 pt-2 text-sm font-extrabold text-slate-900 dark:text-white"><span>Total Paid</span><span>${money(o.totalCents)}</span></div>
                </div>
              </div>
            </div>
          </div>
        </section>
      `;
    }

    // ==================== PAGE 7: USER DASHBOARD ====================
    function renderDashboardPage() {
      if (!state.user) {
        return `
          <section class="mx-auto max-w-4xl px-4 pt-10 text-center">
            <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-10">
              <h1 class="text-xl font-extrabold text-slate-900 dark:text-white">Sign in to open your personal dashboard</h1>
              <p class="mt-1.5 text-xs text-slate-500 dark:text-slate-400">Track active shipments, review spending analytics, manage holds, and monitor waitlisted drops.</p>
              <button data-nav-page="signin" class="mt-5 min-h-[44px] rounded-full bg-slate-900 dark:bg-indigo-600 px-6 py-2.5 text-xs font-semibold text-white">Sign In / Create Account</button>
            </div>
          </section>
        `;
      }

      const orders = getUserOrders();
      const resvs = getUserReservations();
      const wl = getUserWishlist();
      const waitlisted = state.products.filter(p => p.waitlist.includes(state.user.email));
      const totalSpent = orders.reduce((a, o) => a + o.totalCents, 0);
      const totalSaved = orders.reduce((a, o) => a + (o.discountCents || 0), 0);
      const activeShipment = orders.find(o => o.status !== 'DELIVERED') || orders[0];
      const userActs = state.activityLog.filter(a => a.userEmail === state.user.email).slice(0, 5);

      return `
        <section class="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8 space-y-6">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-7 shadow-2xs">
            <div class="flex items-center gap-4">
              <span class="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-slate-900 dark:bg-indigo-600 text-lg font-extrabold text-white">${initials(state.user.name)}</span>
              <div>
                <div class="flex flex-wrap items-center gap-2">
                  <h1 class="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">Welcome back, ${esc(state.user.name.split(' ')[0])}</h1>
                  <span class="rounded-full bg-indigo-50 dark:bg-indigo-950/70 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700 dark:text-indigo-300 ring-1 ring-indigo-200 dark:ring-indigo-800">${esc(state.user.tier || 'Member')}</span>
                </div>
                <p class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Member since ${esc(state.user.memberSince || 'Dec 2026')} · ${esc(state.user.email)}</p>
              </div>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <button data-nav-page="profile" class="min-h-[40px] rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700">Edit Profile</button>
              <button data-nav-page="shop" class="min-h-[40px] rounded-xl bg-slate-900 dark:bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:hover:bg-indigo-500">Shop Live Drop →</button>
            </div>
          </div>

          <div class="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
            <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5">
              <p class="text-xs font-semibold text-slate-500 dark:text-slate-400">Total Spent</p>
              <p class="mt-1.5 text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">${money(totalSpent)}</p>
              <p class="mt-1 text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">${orders.length} order${orders.length === 1 ? '' : 's'} placed</p>
            </div>
            <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5">
              <p class="text-xs font-semibold text-slate-500 dark:text-slate-400">Promo Savings</p>
              <p class="mt-1.5 text-2xl sm:text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">${money(totalSaved)}</p>
              <p class="mt-1 text-[11px] text-slate-500 dark:text-slate-400">Saved via drop codes</p>
            </div>
            <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5">
              <p class="text-xs font-semibold text-slate-500 dark:text-slate-400">Active Holds</p>
              <p class="mt-1.5 text-2xl sm:text-3xl font-extrabold text-indigo-600 dark:text-indigo-400">${resvs.length}</p>
              <p class="mt-1 text-[11px] text-slate-500 dark:text-slate-400">${resvs.length > 0 ? 'Protected in your bag' : 'No active timers'}</p>
            </div>
            <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5">
              <p class="text-xs font-semibold text-slate-500 dark:text-slate-400">Saved & Waitlist</p>
              <p class="mt-1.5 text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">${wl.length + waitlisted.length}</p>
              <p class="mt-1 text-[11px] text-slate-500 dark:text-slate-400">${wl.length} wishlist · ${waitlisted.length} waitlist</p>
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div class="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6">
              <div class="mb-4">
                <h2 class="text-sm sm:text-base font-bold text-slate-900 dark:text-white">Monthly Spend Trend</h2>
                <p class="text-xs text-slate-500 dark:text-slate-400">Completed hardware drop purchases (USD)</p>
              </div>
              <div class="relative h-60">
                <canvas id="spendBarChart"></canvas>
              </div>
            </div>

            <div class="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6">
              <div class="mb-4">
                <h2 class="text-sm sm:text-base font-bold text-slate-900 dark:text-white">Spend by Category</h2>
                <p class="text-xs text-slate-500 dark:text-slate-400">Breakdown across your hardware gear</p>
              </div>
              <div class="relative h-60">
                <canvas id="categoryDoughnutChart"></canvas>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div class="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
              <div class="flex items-center justify-between">
                <h2 class="text-sm sm:text-base font-bold text-slate-900 dark:text-white">Latest Shipment Tracker</h2>
                <button data-nav-page="orders" class="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">All Orders →</button>
              </div>
              ${activeShipment ? `
                <div class="rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 p-4 space-y-3">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <div class="flex items-center gap-2">
                      <span class="font-mono text-xs font-bold text-slate-900 dark:text-white">${esc(activeShipment.id)}</span>
                      ${statusBadge(activeShipment.status)}
                    </div>
                    <span class="text-xs font-semibold text-slate-600 dark:text-slate-300">${esc(activeShipment.carrier)} · ${esc(activeShipment.eta)}</span>
                  </div>
                  <div class="grid grid-cols-5 gap-1.5 pt-1">
                    ${activeShipment.timeline.map((s, i) => `
                      <div class="space-y-1">
                        <div class="h-1.5 rounded-full ${i <= activeShipment.stepIndex ? (activeShipment.status === 'DELIVERED' ? 'bg-emerald-500' : 'bg-indigo-600 dark:bg-indigo-500') : 'bg-slate-200 dark:bg-slate-700'}"></div>
                        <p class="text-[10px] font-medium truncate ${i <= activeShipment.stepIndex ? 'text-slate-800 dark:text-slate-200' : 'text-slate-400 dark:text-slate-500'}">${esc(s.label.split(' ')[0])}</p>
                      </div>
                    `).join('')}
                  </div>
                  <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200/70 dark:border-slate-700">
                    <p class="text-xs text-slate-600 dark:text-slate-300">${esc(activeShipment.items[0].name)}${activeShipment.items.length > 1 ? ` + ${activeShipment.items.length - 1} more` : ''}</p>
                    <button data-nav-page="order-detail" data-nav-param="${activeShipment.id}" class="text-xs font-bold text-slate-900 dark:text-indigo-400 hover:underline">Open Full Timeline →</button>
                  </div>
                </div>
              ` : `
                <div class="rounded-2xl border border-dashed border-slate-200 dark:border-slate-700 p-6 text-center text-xs text-slate-500 dark:text-slate-400">
                  No shipments yet. Your live package tracker will appear here after your first order.
                </div>
              `}

              ${waitlisted.length > 0 ? `
                <div class="pt-2">
                  <h3 class="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Restock Waitlist Watch</h3>
                  <div class="space-y-2">
                    ${waitlisted.map(wp => `
                      <div class="flex items-center justify-between rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5">
                        <span class="text-xs font-semibold text-slate-900 dark:text-white">${esc(wp.name)}</span>
                        <span class="rounded-full bg-amber-50 dark:bg-amber-950/60 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700 dark:text-amber-300">Alert Armed</span>
                      </div>
                    `).join('')}
                  </div>
                </div>
              ` : ''}
            </div>

            <div class="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6">
              <h2 class="text-sm sm:text-base font-bold text-slate-900 dark:text-white mb-4">Recent Activity</h2>
              ${userActs.length === 0 ? `
                <p class="text-xs text-slate-500 dark:text-slate-400">Your recent reservations, orders, and saved items will appear here.</p>
              ` : `
                <div class="space-y-3">
                  ${userActs.map(act => `
                    <div class="flex items-start gap-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3">
                      <span class="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-2xs">
                        <i data-lucide="${act.icon}" class="h-3.5 w-3.5"></i>
                      </span>
                      <div class="min-w-0 flex-1">
                        <p class="text-xs font-medium text-slate-800 dark:text-slate-200 leading-snug">${esc(act.text)}</p>
                        <p class="text-[11px] text-slate-400 mt-0.5">${esc(act.time)}</p>
                      </div>
                    </div>
                  `).join('')}
                </div>
              `}
            </div>
          </div>
        </section>
      `;
    }

    function mountDashboardCharts() {
      if (!window.Chart || !state.user) return;
      const isDark = state.theme === 'dark';
      const pal = getActivePalette();
      const accentHex = isDark ? pal.darkHex : pal.lightHex;
      const gridColor = isDark ? '#1b2538' : '#f1f5f9';
      const tickColor = isDark ? '#94a3b8' : '#64748b';
      const orders = getUserOrders();

      const months = ['Sep', 'Oct', 'Nov', 'Dec'];
      const totalsByMonth = months.map(m =>
        orders.filter(o => o.month === m).reduce((acc, o) => acc + o.totalCents, 0) / 100
      );
      const barCtx = document.getElementById('spendBarChart');
      if (barCtx) {
        activeCharts.push(new Chart(barCtx, {
          type: 'bar',
          data: {
            labels: months,
            datasets: [{
              label: 'Spend ($)',
              data: totalsByMonth,
              backgroundColor: accentHex,
              borderRadius: 8,
              maxBarThickness: 44
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
              y: { beginAtZero: true, grid: { color: gridColor }, ticks: { color: tickColor, callback: v => '$' + v, font: { size: 11 } } },
              x: { grid: { display: false }, ticks: { color: tickColor, font: { size: 11 } } }
            }
          }
        }));
      }

      const catTotals = {};
      orders.forEach(o => o.items.forEach(it => {
        const cat = it.category || 'Hardware';
        catTotals[cat] = (catTotals[cat] || 0) + (it.priceCents * it.quantity) / 100;
      }));
      const labels = Object.keys(catTotals);
      const values = Object.values(catTotals);
      const doughCtx = document.getElementById('categoryDoughnutChart');
      if (doughCtx) {
        activeCharts.push(new Chart(doughCtx, {
          type: 'doughnut',
          data: {
            labels: labels.length ? labels : ['No purchases yet'],
            datasets: [{
              data: values.length ? values : [1],
              backgroundColor: values.length ? [accentHex, '#10b981', '#f59e0b', isDark ? '#e2e8f0' : '#0f172a'] : [isDark ? '#334155' : '#e2e8f0'],
              borderWidth: 0
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '66%',
            plugins: {
              legend: { position: 'bottom', labels: { color: tickColor, boxWidth: 10, font: { size: 11 } } }
            }
          }
        }));
      }
    }

    // ==================== PAGE 8: USER PROFILE & PREFERENCES ====================
    function renderProfilePage() {
      if (!state.user) return renderSignInPage();
      const u = state.user;
      const wlItems = state.products.filter(p => getUserWishlist().includes(p.id));
      const tabs = [
        { key: 'account', label: 'Account & Address' },
        { key: 'wishlist', label: `Saved Wishlist (${wlItems.length})` },
        { key: 'preferences', label: 'Theme & Alerts' }
      ];

      return `
        <section class="mx-auto max-w-5xl px-4 pt-6 sm:px-6 lg:px-8">
          ${renderBackBar([{ label: 'Dashboard', page: 'dashboard' }, { label: 'Profile & Settings' }], 'dashboard', 'Dashboard')}

          <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 p-5 sm:p-7 bg-slate-50/70 dark:bg-slate-800/40">
              <div class="flex items-center gap-4">
                <span class="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-900 dark:bg-indigo-600 text-lg font-extrabold text-white">${initials(u.name)}</span>
                <div>
                  <h1 class="text-xl font-extrabold text-slate-900 dark:text-white">${esc(u.name)}</h1>
                  <p class="text-xs text-slate-500 dark:text-slate-400">${esc(u.email)} · ${esc(u.tier || 'Verified Buyer')}</p>
                </div>
              </div>
              <button id="profileSignOutBtn" class="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-950/50 px-4 py-2 text-xs font-semibold text-rose-700 dark:text-rose-300 hover:bg-rose-100 dark:hover:bg-rose-950 w-full sm:w-auto">
                <i data-lucide="log-out" class="h-3.5 w-3.5"></i>
                <span>Sign Out</span>
              </button>
            </div>

            <div class="flex items-center gap-1 overflow-x-auto no-scrollbar border-b border-slate-100 dark:border-slate-800 px-5 sm:px-7 pt-2">
              ${tabs.map(t => `
                <button data-profile-tab="${t.key}" class="shrink-0 border-b-2 px-3.5 py-3 text-xs font-semibold transition-colors ${state.profileTab === t.key ? 'border-slate-900 dark:border-indigo-400 text-slate-900 dark:text-white' : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'}">${t.label}</button>
              `).join('')}
            </div>

            <div class="p-5 sm:p-7">
              ${state.profileTab === 'account' ? `
                <form id="profileForm" class="space-y-5 max-w-2xl">
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
                      <input id="profName" required value="${esc(u.name)}" class="w-full min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-3.5 text-sm focus:border-indigo-500 focus:outline-none" />
                    </div>
                    <div>
                      <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Phone Number</label>
                      <input id="profPhone" value="${esc(u.phone || '')}" placeholder="+91 98450 00000" class="w-full min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-3.5 text-sm focus:border-indigo-500 focus:outline-none" />
                    </div>
                    <div class="sm:col-span-2">
                      <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Default Shipping Street</label>
                      <input id="profLine1" value="${esc(u.address?.line1 || '')}" class="w-full min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-3.5 text-sm focus:border-indigo-500 focus:outline-none" />
                    </div>
                    <div>
                      <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">City</label>
                      <input id="profCity" value="${esc(u.address?.city || '')}" class="w-full min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-3.5 text-sm focus:border-indigo-500 focus:outline-none" />
                    </div>
                    <div>
                      <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Postal Code</label>
                      <input id="profZip" value="${esc(u.address?.postalCode || '')}" class="w-full min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-3.5 text-sm focus:border-indigo-500 focus:outline-none" />
                    </div>
                  </div>
                  <button type="submit" class="min-h-[44px] rounded-xl bg-slate-900 dark:bg-indigo-600 px-6 py-2.5 text-xs font-semibold text-white hover:bg-slate-800 dark:hover:bg-indigo-500">Save Profile Changes</button>
                </form>
              ` : state.profileTab === 'wishlist' ? `
                ${wlItems.length === 0 ? `
                  <div class="py-10 text-center">
                    <p class="text-sm font-bold text-slate-900 dark:text-white">Your wishlist is empty</p>
                    <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">Tap the heart icon on any product to bookmark it for quick checkout.</p>
                    <button data-nav-page="shop" class="mt-4 min-h-[42px] rounded-full bg-slate-900 dark:bg-indigo-600 px-5 py-2 text-xs font-semibold text-white">Browse Shop</button>
                  </div>
                ` : `
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    ${wlItems.map(p => `
                      <div class="flex items-center gap-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 p-3.5">
                        <img src="${p.image}" alt="${esc(p.name)}" data-nav-page="product" data-nav-param="${p.id}" class="h-16 w-20 cursor-pointer rounded-xl object-cover bg-slate-100 dark:bg-slate-800 shrink-0" />
                        <div class="flex-1 min-w-0">
                          <p data-nav-page="product" data-nav-param="${p.id}" class="cursor-pointer text-xs font-bold text-slate-900 dark:text-white truncate hover:text-indigo-600 dark:hover:text-indigo-400">${esc(p.name)}</p>
                          <p class="text-xs font-semibold text-slate-600 dark:text-slate-400 mt-0.5">${money(p.priceCents)} · ${p.availableStock > 0 ? `${p.availableStock} left` : 'Sold out'}</p>
                          <div class="mt-2 flex items-center gap-2">
                            ${p.availableStock > 0
                              ? `<button data-reserve="${p.id}" class="rounded-lg bg-slate-900 dark:bg-indigo-600 px-3 py-1.5 text-[11px] font-semibold text-white">Reserve</button>`
                              : `<button data-waitlist="${p.id}" class="rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-[11px] font-semibold text-slate-700 dark:text-slate-200">Waitlist</button>`}
                            <button data-wish="${p.id}" class="text-[11px] font-semibold text-rose-600 dark:text-rose-400 hover:underline">Remove</button>
                          </div>
                        </div>
                      </div>
                    `).join('')}
                  </div>
                `}
              ` : `
                <div class="space-y-4 max-w-xl">
                  <div class="flex items-center justify-between gap-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 p-4">
                    <div>
                      <p class="text-xs font-bold text-slate-900 dark:text-white">Appearance Mode</p>
                      <p class="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Obsidian Blue · ${state.theme === 'dark' ? 'Dark' : 'Light'} mode active.</p>
                    </div>
                    <button id="prefThemeToggleBtn" class="min-h-[38px] rounded-lg bg-slate-900 dark:bg-indigo-600 px-4 py-1.5 text-xs font-semibold text-white shrink-0">
                      ${state.theme === 'dark' ? 'Switch to Light' : 'Switch to Dark'}
                    </button>
                  </div>
                  ${[
                    { key: 'dropAlerts', title: 'Live Drop Launch Alerts', desc: 'Get notified 15 minutes before limited hardware batches unlock.' },
                    { key: 'waitlistAlerts', title: 'Instant Restock Alerts', desc: 'Priority alert when a waitlisted SKU receives returned or fresh stock.' },
                    { key: 'holdReminders', title: '2-Minute Hold Expiry Warning', desc: 'Reminder before your 10-minute checkout lock expires.' },
                    { key: 'shipmentUpdates', title: 'Courier Tracking Milestones', desc: 'Live updates when your package ships and goes out for delivery.' }
                  ].map(pref => `
                    <label class="flex cursor-pointer items-center justify-between gap-4 rounded-2xl border border-slate-200 dark:border-slate-800 p-4">
                      <div>
                        <p class="text-xs font-bold text-slate-900 dark:text-white">${pref.title}</p>
                        <p class="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">${pref.desc}</p>
                      </div>
                      <input type="checkbox" data-pref-key="${pref.key}" ${u.prefs?.[pref.key] ? 'checked' : ''} class="h-4 w-4 rounded border-slate-300 dark:border-slate-600 text-indigo-600" />
                    </label>
                  `).join('')}
                </div>
              `}
            </div>
          </div>
        </section>
      `;
    }

    // ==================== PAGE 9: DEDICATED SIGN IN / SIGN UP ====================
    function renderSignInPage() {
      const isSignIn = state.authMode === 'signin';
      const pwType = state.showPassword ? 'text' : 'password';
      return `
        <section class="mx-auto max-w-md px-4 pt-6 sm:pt-10 pb-8">
          ${renderBackBar([{ label: 'Home', page: 'home' }, { label: isSignIn ? 'Sign In' : 'Create Account' }], 'home', 'Home')}

          <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm">
            <div class="text-center mb-6">
              <span class="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900 dark:bg-indigo-600 text-sm font-extrabold text-white shadow-sm">SP</span>
              <h1 class="mt-3 text-xl font-extrabold text-slate-900 dark:text-white">${isSignIn ? 'Sign in to StockPulse' : 'Create your account'}</h1>
              <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">${isSignIn ? 'Access your dashboard, active holds, and shipment tracker.' : 'Join limited hardware drops with protected 10-minute checkout holds.'}</p>
            </div>

            <div class="grid grid-cols-2 rounded-xl bg-slate-100 dark:bg-slate-800 p-1 mb-5">
              <button data-auth-mode="signin" class="min-h-[36px] rounded-lg text-xs font-semibold transition-colors ${isSignIn ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-2xs' : 'text-slate-600 dark:text-slate-400'}">Sign In</button>
              <button data-auth-mode="signup" class="min-h-[36px] rounded-lg text-xs font-semibold transition-colors ${!isSignIn ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-2xs' : 'text-slate-600 dark:text-slate-400'}">Create Account</button>
            </div>

            ${state.authError ? `
              <div class="mb-4 rounded-xl border border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/60 px-3.5 py-2.5 text-xs font-medium text-rose-700 dark:text-rose-300">${esc(state.authError)}</div>
            ` : ''}

            ${isSignIn ? `
              <form id="dedicatedSignInForm" class="space-y-3.5">
                <div>
                  <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Email Address</label>
                  <input id="signInEmail" type="email" required placeholder="you@example.com" class="w-full min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-3.5 text-sm focus:border-indigo-500 focus:outline-none" />
                </div>
                <div>
                  <div class="flex items-center justify-between mb-1">
                    <label class="text-xs font-semibold text-slate-700 dark:text-slate-300">Password</label>
                    <button type="button" id="togglePwBtn" class="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">${state.showPassword ? 'Hide' : 'Show'}</button>
                  </div>
                  <input id="signInPassword" type="${pwType}" required placeholder="Enter your password" class="w-full min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-3.5 text-sm focus:border-indigo-500 focus:outline-none" />
                </div>
                <button type="submit" class="w-full min-h-[46px] rounded-xl bg-slate-900 dark:bg-indigo-600 text-sm font-semibold text-white hover:bg-slate-800 dark:hover:bg-indigo-500 transition-colors">Sign In</button>
              </form>
            ` : `
              <form id="dedicatedSignUpForm" class="space-y-3.5">
                <div>
                  <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
                  <input id="signUpName" required placeholder="Priya Sharma" class="w-full min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-3.5 text-sm focus:border-indigo-500 focus:outline-none" />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Email Address</label>
                  <input id="signUpEmail" type="email" required placeholder="priya@example.com" class="w-full min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-3.5 text-sm focus:border-indigo-500 focus:outline-none" />
                </div>
                <div>
                  <div class="flex items-center justify-between mb-1">
                    <label class="text-xs font-semibold text-slate-700 dark:text-slate-300">Password</label>
                    <button type="button" id="togglePwBtn" class="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">${state.showPassword ? 'Hide' : 'Show'}</button>
                  </div>
                  <input id="signUpPassword" type="${pwType}" minlength="6" required placeholder="At least 6 characters" class="w-full min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-3.5 text-sm focus:border-indigo-500 focus:outline-none" />
                </div>
                <button type="submit" class="w-full min-h-[46px] rounded-xl bg-slate-900 dark:bg-indigo-600 text-sm font-semibold text-white hover:bg-slate-800 dark:hover:bg-indigo-500 transition-colors">Create Account</button>
              </form>
            `}

            <!-- Separate Quick Demo Buyer Accounts (Admin Removed) -->
            <div class="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800">
              <p class="text-center text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-3">Or quick-preview with a demo buyer</p>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                ${DEMO_BUYERS.map(db => `
                  <button data-demo-login="${db.email}" class="flex items-center gap-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 px-3 py-2.5 text-left hover:border-indigo-400 hover:bg-indigo-50/40 dark:hover:bg-indigo-950/40 transition-colors">
                    <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-900 dark:bg-indigo-600 text-[11px] font-bold text-white">${initials(db.name)}</span>
                    <div class="min-w-0">
                      <p class="text-xs font-bold text-slate-900 dark:text-white truncate">${esc(db.name)}</p>
                      <p class="text-[10px] text-slate-500 dark:text-slate-400 truncate">${esc(db.tier)}</p>
                    </div>
                  </button>
                `).join('')}
              </div>
            </div>
          </div>
        </section>
      `;
    }

    // ==================== PAGE 10: DEMO CONCURRENCY LAB ====================
    function renderDemoPage() {
      const target = state.products.find(p => p.id === state.demoTargetId) || state.products[0];
      const tests = [
        { id: 't1', title: '1. Burst Race (10 Buyers)', desc: 'Fires 10 concurrent reservations on the selected SKU to prove zero overselling.' },
        { id: 't2', title: '2. Idempotency Retry', desc: 'Sends duplicate reservation requests with the same Idempotency-Key; returns 1 hold.' },
        { id: 't3', title: '3. Hold Expiry & Stock Recovery', desc: 'Creates a hold, expires its TTL immediately, and restores the unit to live stock.' },
        { id: 't4', title: '4. Multi-Buyer Contention', desc: 'Simulates Alex & Maya racing for the final available units simultaneously.' },
        { id: 't5', title: '5. Promo Threshold Check', desc: 'Verifies DROP10 (10% off) vs PULSE25 ($25 off $150+ minimum) validation.' }
      ];

      return `
        <section class="mx-auto max-w-5xl px-4 pt-6 sm:px-6 lg:px-8">
          ${renderBackBar([{ label: 'Home', page: 'home' }, { label: 'Concurrency Demo Lab' }], 'home', 'Home')}

          <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-7 shadow-sm space-y-6">
            <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-5">
              <div>
                <h1 class="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">Concurrency & Engine Demo Lab</h1>
                <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">Run interactive stress tests against the atomic reservation engine.</p>
              </div>
              <div class="flex flex-wrap items-center gap-2">
                <select id="demoTargetSelect" class="min-h-[40px] rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 text-xs font-semibold text-slate-800 dark:text-slate-100">
                  ${state.products.map(p => `<option value="${p.id}" ${p.id === target.id ? 'selected' : ''}>${esc(p.name)} (${p.availableStock} left)</option>`).join('')}
                </select>
                <button id="resetDemoStockBtn" class="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700">
                  <i data-lucide="rotate-ccw" class="h-3.5 w-3.5"></i>
                  <span>Reset Stock</span>
                </button>
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              ${tests.map(t => `
                <button data-run-test="${t.id}" class="text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 p-4 hover:border-indigo-400 dark:hover:border-indigo-500 hover:bg-indigo-50/40 dark:hover:bg-indigo-950/30 transition-all">
                  <p class="text-xs font-bold text-slate-900 dark:text-white">${t.title}</p>
                  <p class="mt-1 text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">${t.desc}</p>
                </button>
              `).join('')}
            </div>

            <div class="rounded-2xl bg-slate-950 p-4 sm:p-5 text-slate-100 border border-slate-800">
              <div class="flex items-center justify-between mb-3">
                <span class="text-xs font-bold uppercase tracking-wider text-slate-400">Live Test Output</span>
                <button id="clearLogsBtn" class="text-[11px] font-semibold text-slate-400 hover:text-white">Clear</button>
              </div>
              <div class="space-y-2 max-h-64 overflow-y-auto font-mono text-xs">
                ${state.demoLogs.length === 0
                  ? '<p class="text-slate-500">Click any test card above to run a live scenario.</p>'
                  : state.demoLogs.map(l => `
                    <div class="rounded-lg bg-slate-900 px-3 py-2 border border-slate-800">
                      <span class="${l.ok ? 'text-emerald-400' : 'text-amber-400'} font-bold">[${l.time}] ${esc(l.title)}</span>
                      <p class="text-slate-300 mt-0.5">${esc(l.detail)}</p>
                    </div>
                  `).join('')}
              </div>
            </div>
          </div>
        </section>
      `;
    }

    function runDemoTest(testId) {
      const p = state.products.find(x => x.id === state.demoTargetId) || state.products[0];
      const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      const pushLog = (title, detail, ok = true) => {
        state.demoLogs.unshift({ time, title, detail, ok });
        render();
      };

      if (testId === 't1') {
        const before = p.availableStock;
        let won = 0, rejected = 0;
        for (let i = 0; i < 10; i++) {
          const r = reserveProduct(p.id, 1, `burst${i}@stockpulse.io`);
          if (r.ok) won++; else rejected++;
        }
        pushLog('Burst Race (10 Buyers)', `${p.name}: stock ${before} → ${p.availableStock}. ${won} locked atomically, ${rejected} got 409 Conflict. Zero oversell.`);
      } else if (testId === 't2') {
        const key = 'idem-' + Date.now();
        const r1 = reserveProduct(p.id, 1, 'retry@stockpulse.io', key);
        const r2 = reserveProduct(p.id, 1, 'retry@stockpulse.io', key);
        pushLog('Idempotency Retry', r1.ok ? `Key ${key}: 1st call locked unit, 2nd call replayed=${r2.replayed} (same hold ID ${r1.reservation.id.slice(0, 10)}).` : 'Selected SKU is sold out — click Reset Stock or pick another SKU.', r1.ok);
      } else if (testId === 't3') {
        const r = reserveProduct(p.id, 1, 'ttl@stockpulse.io');
        if (!r.ok) return pushLog('Hold Expiry', 'Selected SKU is sold out — click Reset Stock or pick another SKU.', false);
        r.reservation.expiresAt = Date.now() - 1000;
        r.reservation.status = 'EXPIRED';
        p.availableStock = Math.min(p.totalStock, p.availableStock + 1);
        pushLog('Hold Expiry & Recovery', `Hold ${r.reservation.id.slice(0, 10)} expired cleanly; ${p.name} stock restored to ${p.availableStock}.`);
      } else if (testId === 't4') {
        const rA = reserveProduct(p.id, 1, 'demo-alex@stockpulse.io');
        const rM = reserveProduct(p.id, 1, 'demo-maya@stockpulse.io');
        pushLog('Multi-Buyer Contention', `Buyer A: ${rA.ok ? 'LOCKED' : '409'} · Buyer B: ${rM.ok ? 'LOCKED' : '409'} · Remaining stock: ${p.availableStock}.`);
      } else if (testId === 't5') {
        const sub = p.priceCents;
        const d10 = Math.round(sub * 0.1);
        const p25Ok = sub >= PROMOS.PULSE25.min;
        pushLog('Promo Threshold Check', `${p.name} (${money(sub)}): DROP10 saves ${money(d10)}; PULSE25 is ${p25Ok ? 'ELIGIBLE (-$25.00)' : 'REJECTED (needs $150+ subtotal)'}.`);
      }
    }

    function resetDemoStock() {
      state.products.forEach(p => {
        if (INITIAL_STOCK[p.id] !== undefined) p.availableStock = INITIAL_STOCK[p.id];
      });
      state.reservations = state.reservations.filter(r => state.user && r.userEmail === state.user.email);
      toast('Demo stock reset', 'All batch quantities restored to initial drop levels.', 'info');
      render();
    }


    // ==================== PAGE 11: ADMIN BATCH MANAGER ====================
    function publishStagedProduct(batchId, productId) {
      const batch = state.stagedBatches.find(b => b.id === batchId);
      if (!batch) return;
      const idx = batch.products.findIndex(p => p.id === productId);
      if (idx < 0) return;
      const [item] = batch.products.splice(idx, 1);
      state.products.unshift(item);
      INITIAL_STOCK[item.id] = item.availableStock;
      toast('Added to live store', `${item.name} (${item.availableStock} units) is now live in Shop.`, 'success');
      render();
    }

    function publishEntireBatch(batchId) {
      const batch = state.stagedBatches.find(b => b.id === batchId);
      if (!batch || batch.products.length === 0) return;
      const count = batch.products.length;
      const items = batch.products.splice(0, count);
      items.reverse().forEach(item => {
        state.products.unshift(item);
        INITIAL_STOCK[item.id] = item.availableStock;
      });
      toast(`${batch.code} published`, `${count} products from ${batch.title} are now live in Shop.`, 'success');
      render();
    }

    function unpublishLiveProduct(productId) {
      const idx = state.products.findIndex(p => p.id === productId);
      if (idx < 0) return;
      const [item] = state.products.splice(idx, 1);
      const targetCode = item.batch || 'Batch 05';
      let batch = state.stagedBatches.find(b => b.code === targetCode) || state.stagedBatches[0];
      batch.products.unshift(item);
      toast('Moved to staged batch', `${item.name} returned to ${batch.code}.`, 'info');
      render();
    }

    function restockLiveProduct(productId, delta) {
      const p = state.products.find(x => x.id === productId);
      if (!p) return;
      p.totalStock += delta;
      p.availableStock += delta;
      const wlCount = p.waitlist.length;
      p.waitlist = [];
      toast('Stock updated', `Added +${delta} units to ${p.name}.${wlCount ? ` Notified ${wlCount} waitlisted buyer(s).` : ''}`, 'success');
      render();
    }

    function renderAdminPage() {
      const stagedCount = state.stagedBatches.reduce((a, b) => a + b.products.length, 0);
      const totalAvail = state.products.reduce((a, p) => a + p.availableStock, 0);
      const totalRevenue = state.orders.reduce((a, o) => a + o.totalCents, 0);
      const batchCodes = ['ALL', ...new Set(state.products.map(p => p.batch || 'Batch 04'))];
      const liveList = state.adminBatchFilter === 'ALL'
        ? state.products
        : state.products.filter(p => (p.batch || 'Batch 04') === state.adminBatchFilter);

      return `
        <section class="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8 space-y-6">
          ${renderBackBar([{ label: 'Home', page: 'home' }, { label: 'Admin Batch Manager' }], 'home', 'Home')}

          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h1 class="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Admin · Release Batches</h1>
              <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">Stage upcoming hardware drops, publish full batches to the live catalog, or restock active SKUs.</p>
            </div>
            <button data-nav-page="shop" class="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 w-fit">
              <span>View Live Store (${state.products.length})</span>
              <i data-lucide="arrow-right" class="h-3.5 w-3.5"></i>
            </button>
          </div>

          <!-- KPI Strip -->
          <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
              <p class="text-[11px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">Live Products</p>
              <p class="mt-1 text-2xl font-bold text-slate-900 dark:text-white tabular-nums">${state.products.length}</p>
            </div>
            <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
              <p class="text-[11px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">Ready in Batches</p>
              <p class="mt-1 text-2xl font-bold text-indigo-600 dark:text-indigo-400 tabular-nums">${stagedCount}</p>
            </div>
            <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
              <p class="text-[11px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">Live Units Available</p>
              <p class="mt-1 text-2xl font-bold text-slate-900 dark:text-white tabular-nums">${totalAvail}</p>
            </div>
            <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
              <p class="text-[11px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">Drop Revenue</p>
              <p class="mt-1 text-2xl font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">${money(totalRevenue)}</p>
            </div>
          </div>

          <!-- Upcoming Staged Batches -->
          <div class="space-y-4">
            <h2 class="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Ready-to-Launch Batches</h2>
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
              ${state.stagedBatches.map(b => {
                const units = b.products.reduce((a, p) => a + p.availableStock, 0);
                return `
                  <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden flex flex-col">
                    <div class="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 dark:border-slate-800 p-5">
                      <div>
                        <div class="flex items-center gap-2">
                          <span class="rounded-md bg-indigo-50 dark:bg-indigo-950/70 px-2 py-0.5 text-[11px] font-semibold text-indigo-700 dark:text-indigo-300">${esc(b.code)}</span>
                          <h3 class="text-base font-bold text-slate-900 dark:text-white">${esc(b.title)}</h3>
                        </div>
                        <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">${esc(b.summary)}</p>
                      </div>
                      <button data-publish-batch="${b.id}" ${b.products.length === 0 ? 'disabled' : ''} class="min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${b.products.length === 0 ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-not-allowed' : 'bg-slate-900 dark:bg-indigo-600 text-white hover:bg-slate-800 dark:hover:bg-indigo-500'}">
                        ${b.products.length === 0 ? 'All Published' : `Publish Batch (${b.products.length})`}
                      </button>
                    </div>

                    <div class="p-4 flex-1 space-y-2.5">
                      ${b.products.length === 0 ? `
                        <div class="rounded-xl border border-dashed border-slate-200 dark:border-slate-800 py-8 text-center text-xs text-slate-500 dark:text-slate-400">
                          Every product in ${esc(b.code)} is currently live in the store.
                        </div>
                      ` : b.products.map(p => `
                        <div class="flex items-center justify-between gap-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 p-3">
                          <div class="flex items-center gap-3 min-w-0">
                            <img src="${p.image}" alt="${esc(p.name)}" class="h-12 w-16 rounded-lg object-cover bg-slate-200 dark:bg-slate-800 shrink-0" />
                            <div class="min-w-0">
                              <p class="text-xs font-semibold text-slate-900 dark:text-white truncate">${esc(p.name)}</p>
                              <p class="text-[11px] text-slate-500 dark:text-slate-400">${esc(p.category)} · ${money(p.priceCents)} · ${p.availableStock} units</p>
                            </div>
                          </div>
                          <button data-publish-item="${p.id}" data-batch-id="${b.id}" class="shrink-0 min-h-[34px] rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1 text-[11px] font-semibold text-slate-800 dark:text-slate-100 hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                            + Add Live
                          </button>
                        </div>
                      `).join('')}
                    </div>

                    <div class="border-t border-slate-100 dark:border-slate-800 px-5 py-2.5 text-[11px] text-slate-500 dark:text-slate-400 flex justify-between">
                      <span>${b.products.length} staged SKU${b.products.length === 1 ? '' : 's'}</span>
                      <span>${units} units queued</span>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>

          <!-- Stage Custom Product Form -->
          <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6">
            <h2 class="text-sm font-bold text-slate-900 dark:text-white mb-1">Stage New Product</h2>
            <p class="text-xs text-slate-500 dark:text-slate-400 mb-4">Add a custom hardware SKU to an upcoming batch or publish it straight to the live catalog.</p>
            <form id="addCustomProductForm" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
              <input id="newProdName" required placeholder="Product Name" class="lg:col-span-2 min-h-[40px] rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-3 text-xs focus:border-indigo-500 focus:outline-none" />
              <select id="newProdCat" class="min-h-[40px] rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-3 text-xs">
                <option value="Keyboards">Keyboards</option>
                <option value="Audio">Audio</option>
                <option value="Displays & Video">Displays & Video</option>
                <option value="Accessories & Power">Accessories & Power</option>
              </select>
              <input id="newProdPrice" type="number" min="10" step="1" required placeholder="Price ($)" class="min-h-[40px] rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-3 text-xs focus:border-indigo-500 focus:outline-none" />
              <input id="newProdStock" type="number" min="1" step="1" required placeholder="Batch Qty" class="min-h-[40px] rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-3 text-xs focus:border-indigo-500 focus:outline-none" />
              <select id="newProdDest" class="min-h-[40px] rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-3 text-xs">
                <option value="batch-05">Stage in Batch 05</option>
                <option value="batch-06">Stage in Batch 06</option>
                <option value="LIVE">Publish Live Now</option>
              </select>
              <button type="submit" class="sm:col-span-2 lg:col-span-6 min-h-[40px] rounded-lg bg-slate-900 dark:bg-indigo-600 px-5 text-xs font-semibold text-white hover:bg-slate-800 dark:hover:bg-indigo-500 w-full sm:w-fit">
                Add Product
              </button>
            </form>
          </div>

          <!-- Live Inventory & Restock Table -->
          <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
            <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 p-5">
              <div>
                <h2 class="text-sm font-bold text-slate-900 dark:text-white">Live Store Inventory</h2>
                <p class="text-xs text-slate-500 dark:text-slate-400">One-click restock or pull SKUs back into staged batches.</p>
              </div>
              <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                ${batchCodes.map(bc => `
                  <button data-admin-batch="${bc}" class="shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${state.adminBatchFilter === bc ? 'bg-slate-900 dark:bg-indigo-600 text-white' : 'border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'}">${bc === 'ALL' ? 'All Live' : bc}</button>
                `).join('')}
              </div>
            </div>
            <div class="divide-y divide-slate-100 dark:divide-slate-800">
              ${liveList.map(p => `
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4">
                  <div class="flex items-center gap-3 min-w-0">
                    <img src="${p.image}" alt="${esc(p.name)}" class="h-11 w-14 rounded-lg object-cover bg-slate-100 dark:bg-slate-800 shrink-0" />
                    <div class="min-w-0">
                      <div class="flex items-center gap-2">
                        <p class="text-xs font-semibold text-slate-900 dark:text-white truncate">${esc(p.name)}</p>
                        <span class="rounded bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 text-[10px] font-medium text-slate-500 dark:text-slate-400 shrink-0">${esc(p.batch || 'Batch 04')}</span>
                      </div>
                      <p class="text-[11px] text-slate-500 dark:text-slate-400">${esc(p.sku)} · ${money(p.priceCents)} · <strong class="${p.availableStock <= 5 ? 'text-amber-600 dark:text-amber-400' : 'text-emerald-600 dark:text-emerald-400'}">${p.availableStock}/${p.totalStock} left</strong>${p.waitlist.length ? ` · ${p.waitlist.length} waitlisted` : ''}</p>
                    </div>
                  </div>
                  <div class="flex flex-wrap items-center gap-1.5 shrink-0">
                    <button data-restock-id="${p.id}" data-restock-qty="5" class="rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1 text-[11px] font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800">+5</button>
                    <button data-restock-id="${p.id}" data-restock-qty="15" class="rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1 text-[11px] font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800">+15</button>
                    <button data-unpublish-id="${p.id}" class="rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1 text-[11px] font-medium text-slate-500 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400">Move to Batch</button>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </section>
      `;
    }

    // --- Event Binding ---
    function bindGlobalTriggers(scope) {
      scope.querySelectorAll('[data-nav-page]').forEach(el => {
        el.addEventListener('click', e => {
          e.stopPropagation();
          if (el.dataset.navCategory) state.category = el.dataset.navCategory;
          navigate(el.dataset.navPage, el.dataset.navParam || null);
        });
      });

      scope.querySelectorAll('[data-go-back]').forEach(el => {
        el.addEventListener('click', () => goBack(el.dataset.goBack || 'home'));
      });

      scope.querySelectorAll('[data-wish]').forEach(el => {
        el.addEventListener('click', e => {
          e.stopPropagation();
          toggleWishlist(el.dataset.wish);
        });
      });

      scope.querySelectorAll('[data-reserve]').forEach(el => {
        el.addEventListener('click', e => {
          e.stopPropagation();
          const r = reserveProduct(el.dataset.reserve, 1);
          if (r.ok) {
            toast('Reserved for 10 minutes', `${r.reservation.productName} added to your bag.`, 'success');
            render();
          } else if (r.status === 409) {
            toast('Sold out', r.message, 'error');
          }
        });
      });

      scope.querySelectorAll('[data-reserve-go]').forEach(el => {
        el.addEventListener('click', e => {
          e.stopPropagation();
          const r = reserveProduct(el.dataset.reserveGo, 1);
          if (r.ok) {
            toast('Reserved for 10 minutes', `${r.reservation.productName} locked in your bag.`, 'success');
            navigate('bag');
          } else if (r.status === 409) {
            toast('Sold out', r.message, 'error');
          }
        });
      });

      scope.querySelectorAll('[data-waitlist]').forEach(el => {
        el.addEventListener('click', e => {
          e.stopPropagation();
          joinWaitlist(el.dataset.waitlist);
        });
      });

      scope.querySelectorAll('[data-copy]').forEach(el => {
        el.addEventListener('click', () => copyText(el.dataset.copy, 'Tracking number copied'));
      });
    }

    function preserveCaretAndRender(inputId, updater) {
      const el = document.getElementById(inputId);
      const start = el ? el.selectionStart : null;
      const end = el ? el.selectionEnd : null;
      updater();
      render();
      const next = document.getElementById(inputId);
      if (next) {
        next.focus();
        if (start !== null && end !== null) {
          try { next.setSelectionRange(start, end); } catch (e) {}
        }
      }
    }

    function captureCheckoutDraft() {
      const name = document.getElementById('shipName');
      if (!name) return;
      state.checkoutDraft = {
        fullName: name.value,
        line1: document.getElementById('shipLine1')?.value || '',
        city: document.getElementById('shipCity')?.value || '',
        postalCode: document.getElementById('shipZip')?.value || ''
      };
    }

    function bindPageEvents() {
      const root = document.getElementById('appRoot');
      bindGlobalTriggers(root);

      // Shop events
      root.querySelectorAll('[data-cat]').forEach(b => b.addEventListener('click', () => { state.category = b.dataset.cat; render(); }));
      const searchIn = document.getElementById('searchInput');
      if (searchIn) searchIn.addEventListener('input', e => preserveCaretAndRender('searchInput', () => { state.search = e.target.value; }));
      const stockChk = document.getElementById('inStockCheck');
      if (stockChk) stockChk.addEventListener('change', e => { state.inStockOnly = e.target.checked; render(); });
      const sortSel = document.getElementById('sortSelect');
      if (sortSel) sortSel.addEventListener('change', e => { state.sortBy = e.target.value; render(); });
      const clearBtn = document.getElementById('clearFiltersBtn');
      if (clearBtn) clearBtn.addEventListener('click', () => { state.category = 'All'; state.search = ''; state.inStockOnly = false; state.sortBy = 'featured'; render(); });

      // Product review form (recalculates product rating cleanly)
      const revForm = document.getElementById('reviewForm');
      if (revForm) revForm.addEventListener('submit', e => {
        e.preventDefault();
        if (!requireSignedIn('post a verified review')) return;
        const title = document.getElementById('revTitle').value.trim();
        const comment = document.getElementById('revComment').value.trim();
        if (!title || !comment) return toast('Missing fields', 'Please fill out both headline and review.', 'error');
        const p = state.products.find(x => x.id === revForm.dataset.productId);
        if (!p) return;
        p.reviews.unshift({
          id: uid(),
          author: state.user.name,
          date: 'Just now',
          rating: Number(document.getElementById('revRating').value),
          title,
          comment
        });
        p.rating = Number((p.reviews.reduce((a, r) => a + r.rating, 0) / p.reviews.length).toFixed(1));
        toast('Review posted', `Thanks for reviewing ${p.name}!`, 'success');
        logActivity('star', `Posted a review on ${p.name}`);
        render();
      });

      // Bag events
      root.querySelectorAll('[data-release]').forEach(b => b.addEventListener('click', () => cancelReservation(b.dataset.release)));
      const promoForm = document.getElementById('promoForm');
      if (promoForm) promoForm.addEventListener('submit', e => {
        e.preventDefault();
        const code = (document.getElementById('promoInput').value || '').trim().toUpperCase();
        const pr = PROMOS[code];
        const { subtotal } = computeBagTotals();
        if (!pr) return toast('Invalid promo', 'Try DROP10 or PULSE25.', 'error');
        if (subtotal < pr.min) return toast('Minimum not met', `${code} requires ${money(pr.min)} subtotal.`, 'error');
        state.appliedPromo = code;
        toast('Promo applied', pr.desc, 'success');
        render();
      });
      const rmPromo = document.getElementById('removePromoBtn');
      if (rmPromo) rmPromo.addEventListener('click', () => { state.appliedPromo = null; render(); });

      // Checkout events (preserves form draft on shipping method toggle)
      ['shipName', 'shipLine1', 'shipCity', 'shipZip'].forEach(id => {
        document.getElementById(id)?.addEventListener('input', captureCheckoutDraft);
      });
      root.querySelectorAll('input[name="shipMethod"]').forEach(r => r.addEventListener('change', e => {
        captureCheckoutDraft();
        state.shippingMethod = e.target.value;
        render();
      }));
      const checkoutForm = document.getElementById('checkoutForm');
      if (checkoutForm) checkoutForm.addEventListener('submit', e => {
        e.preventDefault();
        const { resvs, subtotal, discount, shipping, total } = computeBagTotals();
        if (resvs.length === 0) return;
        const addr = {
          fullName: document.getElementById('shipName').value.trim(),
          line1: document.getElementById('shipLine1').value.trim(),
          city: document.getElementById('shipCity').value.trim(),
          postalCode: document.getElementById('shipZip').value.trim()
        };
        if (!addr.fullName || !addr.line1 || !addr.city || !addr.postalCode) {
          return toast('Incomplete address', 'Please fill out all shipping fields.', 'error');
        }
        const orderId = 'SP-2026-' + Math.floor(1000 + Math.random() * 9000);
        const order = {
          id: orderId,
          userEmail: state.user.email,
          createdAt: 'Dec 12, 2026 · Just now',
          month: 'Dec',
          status: 'PROCESSING',
          trackingNumber: 'BLD-' + Math.floor(10000000 + Math.random() * 89999999) + '-IN',
          carrier: state.shippingMethod === 'express' ? 'BlueDart Priority Air' : 'BlueDart Express',
          eta: state.shippingMethod === 'express' ? 'Tomorrow' : 'Dec 15, 2026',
          stepIndex: 0,
          shippingAddress: addr,
          subtotalCents: subtotal,
          discountCents: discount,
          shippingCents: shipping,
          totalCents: total,
          promoCode: state.appliedPromo,
          items: resvs.map(r => ({ productId: r.productId, name: r.productName, category: r.category, quantity: r.quantity, priceCents: r.priceCents, image: r.image })),
          timeline: [
            { label: 'Order Confirmed', time: 'Just now', note: 'Atomic inventory lock finalized and payment captured.' },
            { label: 'Packed at Fulfillment Hub', time: 'Pending', note: 'Queued for Bengaluru fulfillment hub packing.' },
            { label: 'In Transit', time: 'Pending', note: 'Awaiting carrier pickup.' },
            { label: 'Out for Delivery', time: 'Pending', note: 'Local courier delivery.' },
            { label: 'Delivered', time: 'Pending', note: 'Doorstep delivery confirmation.' }
          ]
        };
        resvs.forEach(r => r.status = 'CONFIRMED');
        state.orders.unshift(order);
        state.user.address = addr;
        state.checkoutDraft = null;
        state.appliedPromo = null;
        logActivity('package-check', `Placed order ${orderId} (${money(total)})`);
        toast('Order Confirmed!', `Tracking ${orderId} is now live.`, 'success');
        navigate('order-detail', orderId);
      });

      // Orders filter & search
      root.querySelectorAll('[data-order-filter]').forEach(b => b.addEventListener('click', () => { state.orderFilter = b.dataset.orderFilter; render(); }));
      const oSearch = document.getElementById('orderSearchInput');
      if (oSearch) oSearch.addEventListener('input', e => preserveCaretAndRender('orderSearchInput', () => { state.orderSearch = e.target.value; }));

      // Print invoice
      document.getElementById('printInvoiceBtn')?.addEventListener('click', () => window.print());

      // Profile events
      root.querySelectorAll('[data-profile-tab]').forEach(b => b.addEventListener('click', () => { state.profileTab = b.dataset.profileTab; render(); }));
      document.getElementById('profileSignOutBtn')?.addEventListener('click', handleSignOut);
      document.getElementById('prefThemeToggleBtn')?.addEventListener('click', toggleTheme);
      const profForm = document.getElementById('profileForm');
      if (profForm) profForm.addEventListener('submit', e => {
        e.preventDefault();
        const name = document.getElementById('profName').value.trim();
        if (!name) return toast('Name required', 'Please enter a valid display name.', 'error');
        state.user.name = name;
        state.user.phone = document.getElementById('profPhone').value.trim();
        state.user.address = {
          fullName: name,
          line1: document.getElementById('profLine1').value.trim(),
          city: document.getElementById('profCity').value.trim(),
          postalCode: document.getElementById('profZip').value.trim()
        };
        const acc = state.accounts.find(a => a.email === state.user.email);
        if (acc) Object.assign(acc, state.user);
        toast('Profile updated', 'Your details and default checkout address are saved.', 'success');
        render();
      });
      root.querySelectorAll('[data-pref-key]').forEach(chk => chk.addEventListener('change', e => {
        if (!state.user.prefs) state.user.prefs = {};
        state.user.prefs[chk.dataset.prefKey] = e.target.checked;
        toast('Preferences saved', 'Notification settings updated.', 'info');
      }));

      // Sign In / Sign Up events
      root.querySelectorAll('[data-auth-mode]').forEach(b => b.addEventListener('click', () => {
        state.authMode = b.dataset.authMode;
        state.authError = '';
        render();
      }));
      document.getElementById('togglePwBtn')?.addEventListener('click', () => {
        state.showPassword = !state.showPassword;
        const input = document.getElementById('signInPassword') || document.getElementById('signUpPassword');
        const btn = document.getElementById('togglePwBtn');
        if (input) input.type = state.showPassword ? 'text' : 'password';
        if (btn) btn.textContent = state.showPassword ? 'Hide' : 'Show';
      });
      const siForm = document.getElementById('dedicatedSignInForm');
      if (siForm) siForm.addEventListener('submit', e => {
        e.preventDefault();
        const email = document.getElementById('signInEmail').value.trim().toLowerCase();
        const pass = document.getElementById('signInPassword').value;
        const found = state.accounts.find(a => a.email.toLowerCase() === email && a.password === pass);
        if (!found) {
          state.authError = 'Invalid email or password. Create a new account or pick a demo buyer below.';
          render();
          return;
        }
        state.user = { ...found, address: { ...found.address }, prefs: { ...found.prefs } };
        state.authError = '';
        toast('Welcome back!', `Signed in as ${state.user.name}.`, 'success');
        navigate('dashboard');
      });
      const suForm = document.getElementById('dedicatedSignUpForm');
      if (suForm) suForm.addEventListener('submit', e => {
        e.preventDefault();
        const name = document.getElementById('signUpName').value.trim();
        const email = document.getElementById('signUpEmail').value.trim().toLowerCase();
        const password = document.getElementById('signUpPassword').value;
        if (!name) {
          state.authError = 'Please enter your full name.';
          render();
          return;
        }
        if (state.accounts.some(a => a.email.toLowerCase() === email)) {
          state.authError = 'An account with this email already exists. Switch to Sign In.';
          render();
          return;
        }
        const newAcc = {
          name,
          email,
          password,
          phone: '',
          memberSince: 'Dec 2026',
          tier: 'New Member',
          isDemo: false,
          address: { fullName: name, line1: '', city: 'Bengaluru', postalCode: '' },
          prefs: { dropAlerts: true, waitlistAlerts: true, holdReminders: true, shipmentUpdates: true }
        };
        state.accounts.push(newAcc);
        state.user = { ...newAcc, address: { ...newAcc.address }, prefs: { ...newAcc.prefs } };
        state.wishlists[email] = [];
        logActivity('user-plus', 'Created your StockPulse buyer account');
        toast('Account created!', `Welcome to StockPulse, ${name}.`, 'success');
        navigate('dashboard');
      });
      root.querySelectorAll('[data-demo-login]').forEach(b => b.addEventListener('click', () => {
        const found = state.accounts.find(a => a.email === b.dataset.demoLogin);
        if (!found) return;
        state.user = { ...found, address: { ...found.address }, prefs: { ...found.prefs } };
        toast('Demo buyer active', `Signed in as ${state.user.name}.`, 'info');
        navigate('dashboard');
      }));

      // Demo Lab events
      document.getElementById('demoTargetSelect')?.addEventListener('change', e => { state.demoTargetId = e.target.value; });
      document.getElementById('resetDemoStockBtn')?.addEventListener('click', resetDemoStock);
      root.querySelectorAll('[data-run-test]').forEach(b => b.addEventListener('click', () => runDemoTest(b.dataset.runTest)));
      document.getElementById('clearLogsBtn')?.addEventListener('click', () => { state.demoLogs = []; render(); });

      // Admin Batch Manager events
      root.querySelectorAll('[data-publish-batch]').forEach(b => b.addEventListener('click', () => publishEntireBatch(b.dataset.publishBatch)));
      root.querySelectorAll('[data-publish-item]').forEach(b => b.addEventListener('click', () => publishStagedProduct(b.dataset.batchId, b.dataset.publishItem)));
      root.querySelectorAll('[data-unpublish-id]').forEach(b => b.addEventListener('click', () => unpublishLiveProduct(b.dataset.unpublishId)));
      root.querySelectorAll('[data-restock-id]').forEach(b => b.addEventListener('click', () => restockLiveProduct(b.dataset.restockId, Number(b.dataset.restockQty))));
      root.querySelectorAll('[data-admin-batch]').forEach(b => b.addEventListener('click', () => { state.adminBatchFilter = b.dataset.adminBatch; render(); }));
      const addForm = document.getElementById('addCustomProductForm');
      if (addForm) addForm.addEventListener('submit', e => {
        e.preventDefault();
        const name = document.getElementById('newProdName').value.trim();
        const category = document.getElementById('newProdCat').value;
        const price = Math.round(Number(document.getElementById('newProdPrice').value) * 100);
        const stock = Math.max(1, Number(document.getElementById('newProdStock').value));
        const dest = document.getElementById('newProdDest').value;
        if (!name || price <= 0) return;
        const imgMap = { 'Keyboards': IMG_MOUSE, 'Audio': IMG_MIC, 'Displays & Video': IMG_LIGHTBAR, 'Accessories & Power': IMG_STAND };
        const destBatch = state.stagedBatches.find(b => b.id === dest);
        const item = {
          id: 'p-' + Date.now().toString(36),
          batch: destBatch ? destBatch.code : 'Batch 04',
          sku: 'SP-' + name.replace(/[^A-Za-z0-9]/g, '').slice(0, 6).toUpperCase(),
          name, category,
          tagline: 'Custom small-batch hardware release',
          description: `${name} crafted for precision desk setups with a 10-minute checkout hold guarantee.`,
          specs: ['CNC Construction', '2-Year Care', 'Limited Batch', 'Tracked Shipping'],
          priceCents: price, compareAtCents: null, badge: destBatch ? destBatch.code : 'New', rating: 5.0,
          totalStock: stock, availableStock: stock, image: imgMap[category] || IMG_DOCK, waitlist: [], reviews: []
        };
        if (dest === 'LIVE') {
          state.products.unshift(item);
          INITIAL_STOCK[item.id] = stock;
          toast('Published live', `${name} added directly to the live store.`, 'success');
        } else if (destBatch) {
          destBatch.products.unshift(item);
          toast('Staged in ' + destBatch.code, `${name} ready to publish.`, 'info');
        }
        render();
      });
    }

    // --- Main Render ---
    function render() {
      destroyCharts();
      renderChrome();
      const root = document.getElementById('appRoot');
      const { page, param } = state.route;

      if (page === 'home') root.innerHTML = renderHomePage();
      else if (page === 'shop') root.innerHTML = renderShopPage();
      else if (page === 'product') root.innerHTML = renderProductPage(param);
      else if (page === 'bag') root.innerHTML = renderBagPage();
      else if (page === 'checkout') root.innerHTML = renderCheckoutPage();
      else if (page === 'orders') root.innerHTML = renderOrdersPage();
      else if (page === 'order-detail') root.innerHTML = renderOrderDetailPage(param);
      else if (page === 'dashboard') root.innerHTML = renderDashboardPage();
      else if (page === 'profile') root.innerHTML = renderProfilePage();
      else if (page === 'signin') root.innerHTML = renderSignInPage();
      else if (page === 'demo') root.innerHTML = renderDemoPage();
      else if (page === 'admin') root.innerHTML = renderAdminPage();
      else root.innerHTML = renderHomePage();

      bindPageEvents();
      if (page === 'dashboard') mountDashboardCharts();
      if (window.lucide) lucide.createIcons();
    }

    // --- Top-Level Static Event Listeners ---
    document.getElementById('brandLogoBtn').addEventListener('click', () => navigate('home'));
    document.getElementById('mobileTopBackBtn').addEventListener('click', () => goBack('home'));
    document.getElementById('themeToggleBtn').addEventListener('click', toggleTheme);

    document.getElementById('demoNavBtn').addEventListener('click', () => navigate('demo'));
    document.getElementById('wishlistNavBtn').addEventListener('click', () => {
      if (!requireSignedIn('view your wishlist')) return;
      state.profileTab = 'wishlist';
      navigate('profile');
    });
    document.getElementById('bagNavBtn').addEventListener('click', () => navigate('bag'));
    document.getElementById('mobileMenuBtn').addEventListener('click', openMobileMenu);
    document.getElementById('closeMobileMenuBtn').addEventListener('click', closeMobileMenu);
    document.getElementById('mobileMenuBackdrop').addEventListener('click', closeMobileMenu);

    window.addEventListener('hashchange', () => {
      const parsed = parseHash();
      navigate(parsed.page, parsed.param, { pushHistory: false, syncHash: false });
    });

    window.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeMobileMenu();
      if (e.key === '/' && state.route.page === 'shop' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
        e.preventDefault();
        document.getElementById('searchInput')?.focus();
      }
    });

    // Live 1-second timer for drop countdown & active checkout holds
    setInterval(() => {
      const st = document.getElementById('saleTimer');
      if (st) st.textContent = 'Ends in ' + formatCountdown(state.saleEndsAt - Date.now());
      let expiredAny = false;
      const now = Date.now();
      state.reservations.forEach(r => {
        if (r.status === 'HELD' && r.expiresAt <= now) {
          r.status = 'EXPIRED';
          const p = state.products.find(x => x.id === r.productId);
          if (p) p.availableStock = Math.min(p.totalStock, p.availableStock + r.quantity);
          expiredAny = true;
        }
      });
      document.querySelectorAll('[data-hold-exp]').forEach(el => {
        el.textContent = formatHold(Number(el.dataset.holdExp) - now);
      });
      if (expiredAny) {
        revalidatePromo();
        toast('Hold expired', 'An unpurchased hold returned to live inventory.', 'info');
        render();
      }
    }, 1000);

    // Boot from hash if present, else Landing Page
    state.route = parseHash();
    render();
