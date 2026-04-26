
export const HARDWARE_PRODUCTS = [
  // Processors
  {
    name: "Intel Core i9-14900K",
    description: "24 cores (8 P-cores + 16 E-cores) and up to 6.0 GHz. The ultimate processor for high-end gaming and professional work.",
    price: 185000,
    category: "Processors",
    imageURL: "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&q=80&w=800",
    stock: 12,
    ageGroup: "Extreme",
    isFeatured: true,
    rating: 4.9
  },
  {
    name: "AMD Ryzen 9 7950X3D",
    description: "16-core flagship with 3D V-Cache technology. Best-in-class gaming performance with exceptional multi-threaded power.",
    price: 195000,
    category: "Processors",
    imageURL: "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&q=80&w=800",
    stock: 8,
    ageGroup: "Extreme",
    isFeatured: true,
    rating: 5.0
  },
  {
    name: "Intel Core i7-14700K",
    description: "20 cores of pure performance. Perfect balance for gamers and streamers who demand more.",
    price: 135000,
    category: "Processors",
    imageURL: "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&q=80&w=800",
    stock: 25,
    ageGroup: "Professional",
    isFeatured: false,
    rating: 4.8
  },
  {
    name: "AMD Ryzen 7 7800X3D",
    description: "The gaming champion. Designed specialized 3D cache for unparalleled gaming frame rates.",
    price: 110000,
    category: "Processors",
    imageURL: "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&q=80&w=800",
    stock: 15,
    ageGroup: "Professional",
    isFeatured: true,
    rating: 4.9
  },
  {
    name: "Intel Core i5-13600K",
    description: "Mid-range powerhouse. Exceptional value for high-fps gaming and productivity.",
    price: 85000,
    category: "Processors",
    imageURL: "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&q=80&w=800",
    stock: 40,
    ageGroup: "Essential",
    isFeatured: false,
    rating: 4.7
  },

  // Graphics Cards
  {
    name: "NVIDIA GeForce RTX 4090",
    description: "24GB G6X memory. The fastest consumer GPU in the world, capable of true 4K high-refresh gaming.",
    price: 580000,
    category: "Graphics Cards",
    imageURL: "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&q=80&w=800",
    stock: 5,
    ageGroup: "Extreme",
    isFeatured: true,
    rating: 5.0
  },
  {
    name: "NVIDIA GeForce RTX 4080 Super",
    description: "16GB G6X memory. Incredible 4K performance with DLSS 3.5 support for the smoothest experience.",
    price: 325000,
    category: "Graphics Cards",
    imageURL: "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&q=80&w=800",
    stock: 10,
    ageGroup: "Extreme",
    isFeatured: false,
    rating: 4.8
  },
  {
    name: "AMD Radeon RX 7900 XTX",
    description: "24GB GDDR6 memory. AMD's flagship RDNA 3 architecture for premium rasterization and memory capacity.",
    price: 310000,
    category: "Graphics Cards",
    imageURL: "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&q=80&w=800",
    stock: 12,
    ageGroup: "Extreme",
    isFeatured: false,
    rating: 4.7
  },
  {
    name: "NVIDIA GeForce RTX 4070 Ti Super",
    description: "16GB G6X memory. The perfect GPU for ultra-high settings at 1440p resolution.",
    price: 245000,
    category: "Graphics Cards",
    imageURL: "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&q=80&w=800",
    stock: 18,
    ageGroup: "Professional",
    isFeatured: true,
    rating: 4.8
  },
  {
    name: "NVIDIA GeForce RTX 4060",
    description: "8GB G6 memory. Efficient 1080p powerhouse with next-gen features and low power draw.",
    price: 95000,
    category: "Graphics Cards",
    imageURL: "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&q=80&w=800",
    stock: 50,
    ageGroup: "Essential",
    isFeatured: false,
    rating: 4.5
  },

  // Motherboards
  {
    name: "ASUS ROG Maximus Z790 Hero",
    description: "Enthusiast motherboard with advanced cooling, DDR5 support, and PCIe 5.0 readiness for Intel 14th Gen.",
    price: 185000,
    category: "Motherboards",
    imageURL: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800",
    stock: 15,
    ageGroup: "Extreme",
    isFeatured: true,
    rating: 4.9
  },
  {
    name: "MSI MAG B760 Tomahawk WiFi",
    description: "Solid mid-range board with excellent VRM performance and integrated Wi-Fi 6E.",
    price: 68000,
    category: "Motherboards",
    imageURL: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800",
    stock: 22,
    ageGroup: "Professional",
    isFeatured: false,
    rating: 4.7
  },
  {
    name: "ASUS ProArt X670E-Creator WiFi",
    description: "Designed for professionals. Dual USB4, 10G Ethernet, and advanced connectivity for content creators.",
    price: 145000,
    category: "Motherboards",
    imageURL: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800",
    stock: 7,
    ageGroup: "Enterprise",
    isFeatured: true,
    rating: 4.8
  },
  {
    name: "Gigabyte B650 Gaming X AX",
    description: "The best value AM5 motherboard for Ryzen 7000 series with robust power delivery.",
    price: 58000,
    category: "Motherboards",
    imageURL: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800",
    stock: 30,
    ageGroup: "Essential",
    isFeatured: false,
    rating: 4.6
  },

  // Storage
  {
    name: "Samsung 990 Pro 2TB NVMe",
    description: "The ultimate PCIe 4.0 SSD. Speeds up to 7,450 MB/s for near-instant loading and massive file transfers.",
    price: 55000,
    category: "Storage",
    imageURL: "https://images.unsplash.com/photo-1597872200370-493ced2bcc44?auto=format&fit=crop&q=80&w=800",
    stock: 45,
    ageGroup: "Professional",
    isFeatured: true,
    rating: 4.9
  },
  {
    name: "WD Black SN850X 4TB",
    description: "High capacity, high speed. The serious choice for expanding library storage without sacrificing speed.",
    price: 98000,
    category: "Storage",
    imageURL: "https://images.unsplash.com/photo-1597872200370-493ced2bcc44?auto=format&fit=crop&q=80&w=800",
    stock: 12,
    ageGroup: "Extreme",
    isFeatured: false,
    rating: 4.8
  },
  {
    name: "Crucial T705 2TB Gen5 SSD",
    description: "Experience Gen5 speeds. Incredible 14,500 MB/s read speeds for the absolute cutting edge of storage tech.",
    price: 115000,
    category: "Storage",
    imageURL: "https://images.unsplash.com/photo-1597872200370-493ced2bcc44?auto=format&fit=crop&q=80&w=800",
    stock: 8,
    ageGroup: "Extreme",
    isFeatured: true,
    rating: 5.0
  },
  {
    name: "Seagate IronWolf Pro 18TB",
    description: "Enterprise grade NAS hard drive optimized for 24/7 reliability and massive data storage systems.",
    price: 125000,
    category: "Storage",
    imageURL: "https://images.unsplash.com/photo-1597872200370-493ced2bcc44?auto=format&fit=crop&q=80&w=800",
    stock: 15,
    ageGroup: "Enterprise",
    isFeatured: false,
    rating: 4.7
  },

  // Memory (RAM)
  {
    name: "Corsair Vengeance RGB 64GB DDR5 6000MHz",
    description: "High-performance DDR5 memory with customizable RGB lighting and premium heatspreaders.",
    price: 75000,
    category: "Memory",
    imageURL: "https://images.unsplash.com/photo-1541029071515-84cc54f84dc5?auto=format&fit=crop&q=80&w=800",
    stock: 25,
    ageGroup: "Extreme",
    isFeatured: true,
    rating: 4.8
  },
  {
    name: "G.Skill Trident Z5 RGB 32GB DDR5 7200MHz",
    description: "Ultra-fast memory kits for overclocking enthusiasts and high-FPS gaming systems.",
    price: 52000,
    category: "Memory",
    imageURL: "https://images.unsplash.com/photo-1541029071515-84cc54f84dc5?auto=format&fit=crop&q=80&w=800",
    stock: 30,
    ageGroup: "Professional",
    isFeatured: false,
    rating: 4.9
  },
  {
    name: "TeamGroup T-Force Vulcan 32GB DDR5 5600MHz",
    description: "Reliable DDR5 performance at an accessible price point for modern builds.",
    price: 35000,
    category: "Memory",
    imageURL: "https://images.unsplash.com/photo-1541029071515-84cc54f84dc5?auto=format&fit=crop&q=80&w=800",
    stock: 40,
    ageGroup: "Essential",
    isFeatured: false,
    rating: 4.6
  },
  {
    name: "Kingston FURY Renegade 128GB DDR5 Kit",
    description: "Massive memory capacity for workstations, virtualization, and heavy creative workflows.",
    price: 155000,
    category: "Memory",
    imageURL: "https://images.unsplash.com/photo-1541029071515-84cc54f84dc5?auto=format&fit=crop&q=80&w=800",
    stock: 5,
    ageGroup: "Enterprise",
    isFeatured: true,
    rating: 4.8
  },

  // Power Supplies (PSU)
  {
    name: "Corsair RM1000x Shift 80+ Gold",
    description: "Modular side-interface PSU for easier cable management and premium 1000W power delivery.",
    price: 65000,
    category: "Power Supply",
    imageURL: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&q=80&w=800",
    stock: 20,
    ageGroup: "Professional",
    isFeatured: false,
    rating: 4.9
  },
  {
    name: "ASUS ROG Thor 1200W Platinum II",
    description: "High-efficiency PSU with OLED display for real-time power draw monitoring and ARGB lighting.",
    price: 110000,
    category: "Power Supply",
    imageURL: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&q=80&w=800",
    stock: 10,
    ageGroup: "Extreme",
    isFeatured: true,
    rating: 5.0
  },
  {
    name: "MSI MAG A850GL PCIE5 80+ Gold",
    description: "ATX 3.0 ready power supply with native 12VHPWR cable for RTX 40 series graphics cards.",
    price: 45000,
    category: "Power Supply",
    imageURL: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&q=80&w=800",
    stock: 35,
    ageGroup: "Professional",
    isFeatured: false,
    rating: 4.7
  },

  // Cooling Solutions
  {
    name: "Lian Li Galahad II LCD 360",
    description: "AIO liquid cooler with high-res LCD screen on the block and stunning SL-Infinity fans.",
    price: 78000,
    category: "Cooling",
    imageURL: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&q=80&w=800",
    stock: 15,
    ageGroup: "Extreme",
    isFeatured: true,
    rating: 4.9
  },
  {
    name: "Noctua NH-D15 chromax.black",
    description: "The legendary air cooler, now in stealth black. Quiet, powerful, and reliable air cooling.",
    price: 42000,
    category: "Cooling",
    imageURL: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&q=80&w=800",
    stock: 25,
    ageGroup: "Professional",
    isFeatured: false,
    rating: 5.0
  },
  {
    name: "NZXT Kraken Elite 360 RGB",
    description: "Premium AIO cooling with a brilliant circular LCD and quiet performance.",
    price: 85000,
    category: "Cooling",
    imageURL: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&q=80&w=800",
    stock: 10,
    ageGroup: "Extreme",
    isFeatured: false,
    rating: 4.8
  },

  // Peripherals
  {
    name: "Logitech G Pro X Superlight 2",
    description: "Refined professional esport wireless mouse. Unbelievably light with LIGHTFORCE switches.",
    price: 45000,
    category: "Peripherals",
    imageURL: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=800",
    stock: 50,
    ageGroup: "Professional",
    isFeatured: true,
    rating: 4.9
  },
  {
    name: "Razer BlackWidow V4 Pro",
    description: "Premium mechanical gaming keyboard with dedicated macro keys and multi-function dial.",
    price: 58000,
    category: "Peripherals",
    imageURL: "https://images.unsplash.com/photo-1595043533161-1424621f00b1?auto=format&fit=crop&q=80&w=800",
    stock: 30,
    ageGroup: "Professional",
    isFeatured: false,
    rating: 4.7
  },
  {
    name: "SteelSeries Arctis Nova Pro Wireless",
    description: "Ultimate high-fidelity audio system with multi-system connect and active noise cancellation.",
    price: 85000,
    category: "Peripherals",
    imageURL: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800",
    stock: 20,
    ageGroup: "Extreme",
    isFeatured: true,
    rating: 4.9
  },

  // Monitors
  {
    name: "ASUS ROG Swift OLED PG27AQDM",
    description: "27-inch 1440p OLED gaming monitor with ultra-fast 240Hz refresh rate and near-zero response time.",
    price: 245000,
    category: "Display",
    imageURL: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=800",
    stock: 8,
    ageGroup: "Extreme",
    isFeatured: true,
    rating: 5.0
  },
  {
    name: "Samsung Odyssey Neo G9 49\"",
    description: "Super ultra-wide 32:9 display with Mini-LED technology for HDR dominance and immersion.",
    price: 450000,
    category: "Display",
    imageURL: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=800",
    stock: 5,
    ageGroup: "Extreme",
    isFeatured: true,
    rating: 4.8
  },
  {
    name: "Dell UltraSharp U2723QE 4K",
    description: "Professional productivity monitor with IPS Black technology for superior contrast and color accuracy.",
    price: 185000,
    category: "Display",
    imageURL: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=800",
    stock: 15,
    ageGroup: "Professional",
    isFeatured: false,
    rating: 4.9
  },

  // Final additions to reach 40
  {
    name: "TP-Link Archer AX6000 Wi-Fi 6",
    description: "High-performance router with 8 stream Wi-Fi and 2.5G WAN for seamless multi-device connectivity.",
    price: 75000,
    category: "Networking",
    imageURL: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=800",
    stock: 25,
    ageGroup: "Professional",
    isFeatured: true,
    rating: 4.7
  },
  {
    name: "Ubiquiti UniFi Dream Machine Pro",
    description: "Enterprise-grade console that integrates UniFi network management with security and gateway functions.",
    price: 165000,
    category: "Networking",
    imageURL: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=800",
    stock: 10,
    ageGroup: "Enterprise",
    isFeatured: true,
    rating: 4.9
  },
  {
    name: "Corsair 5000D Airflow Case",
    description: "Premium mid-tower ATX case with exceptional ventilation and spacious interior for high-end builds.",
    price: 48000,
    category: "Cooling",
    imageURL: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&q=80&w=800",
    stock: 30,
    ageGroup: "Essential",
    isFeatured: false,
    rating: 4.8
  },
  {
    name: "Lian Li PC-O11 Dynamic EVO",
    description: "The status-symbol case for custom liquid cooling enthusiasts with dual-chamber design.",
    price: 55000,
    category: "Cooling",
    imageURL: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&q=80&w=800",
    stock: 20,
    ageGroup: "Professional",
    isFeatured: false,
    rating: 4.9
  },
  {
    name: "Intel Arc A770 16GB",
    description: "Solid high-value graphics card with professional-grade AV1 encoding support.",
    price: 115000,
    category: "Graphics Cards",
    imageURL: "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&q=80&w=800",
    stock: 15,
    ageGroup: "Professional",
    isFeatured: false,
    rating: 4.4
  },
  {
    name: "AMD Ryzen 5 7600X",
    description: "Best choice for entry-level AM5 gaming rigs. Incredible single-core speed.",
    price: 68000,
    category: "Processors",
    imageURL: "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&q=80&w=800",
    stock: 45,
    ageGroup: "Essential",
    isFeatured: false,
    rating: 4.7
  }
];

export const HARDWARE_CATEGORIES = [
  { name: "Processors", icon: "Cpu", color: "from-blue-500 to-indigo-600" },
  { name: "Graphics Cards", icon: "Gamepad2", color: "from-emerald-500 to-teal-600" },
  { name: "Motherboards", icon: "CircuitBoard", color: "from-purple-500 to-pink-600" },
  { name: "Storage", icon: "HardDrive", color: "from-amber-500 to-orange-600" },
  { name: "Memory", icon: "Zap", color: "from-red-500 to-rose-600" },
  { name: "Networking", icon: "Network", color: "from-cyan-500 to-blue-600" },
  { name: "Display", icon: "Monitor", color: "from-indigo-500 to-violet-600" },
  { name: "Peripherals", icon: "MousePointer2", color: "from-slate-500 to-slate-700" },
  { name: "Power Supply", icon: "Battery", color: "from-yellow-500 to-orange-600" },
  { name: "Cooling", icon: "Wind", color: "from-sky-500 to-blue-400" }
];
