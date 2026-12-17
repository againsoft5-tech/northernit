import { bestEmi } from "./emi";
export type Use = "gaming" | "student" | "freelancer" | "business" | "ultrabook";

export type Product = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  series: string;
  kind: "laptop" | "accessory";
  accessoryType?: string;
  price: number;
  oldPrice?: number;
  cpu: string;
  gpu: string;
  ram: number; // GB
  storage: number; // GB
  display: string;
  panel: string;
  refresh: number;
  battery: string;
  weight: number; // kg
  os: string;
  uses: Use[];
  rating: number;
  reviews: number;
  stock: number;
  badge?: string;
  warranty: string;
  hue: number;
  year: number;
  blurb: string;
  images?: string[];
};

const L = (p: Omit<Product, "kind" | "warranty"> & { warranty?: string }): Product => ({
  kind: "laptop",
  warranty: "2 years brand warranty",
  ...p,
});

export const products: Product[] = [
  L({ id: "p01", slug: "lenovo-loq-15iax9-rtx-4050", name: "Lenovo LOQ 15IAX9", brand: "Lenovo", series: "LOQ", price: 104500, oldPrice: 112000, cpu: "Intel Core i5-12450HX", gpu: "NVIDIA RTX 4050 6GB", ram: 16, storage: 512, display: '15.6" FHD IPS', panel: "IPS", refresh: 144, battery: "60Wh", weight: 2.38, os: "Windows 11", uses: ["gaming", "student"], rating: 4.7, reviews: 86, stock: 9, badge: "Best seller", hue: 212, year: 2025, blurb: "The sensible entry into RTX gaming. Runs current titles at 1080p and still handles a full semester of coursework." , images: ["/products/loq15-1.jpg", "/products/loq15-2.jpg", "/products/loq15-3.jpg", "/products/loq15-4.jpg"] }),
  L({ id: "p02", slug: "asus-tuf-gaming-a15-fa506nf", name: "ASUS TUF Gaming A15 FA506NF", brand: "ASUS", series: "TUF", price: 89900, oldPrice: 96500, cpu: "AMD Ryzen 5 7535HS", gpu: "NVIDIA RTX 2050 4GB", ram: 16, storage: 512, display: '15.6" FHD IPS', panel: "IPS", refresh: 144, battery: "48Wh", weight: 2.3, os: "Windows 11", uses: ["gaming", "student"], rating: 4.5, reviews: 63, stock: 14, hue: 28, year: 2025, blurb: "Military-grade chassis, a 144Hz panel and a price that leaves room for a mouse and a bag." , images: ["/products/tuf-a15-1.png", "/products/tuf-a15-2.png"] }),
  L({ id: "p03", slug: "hp-victus-16-rtx-4060", name: "HP Victus 16-r0", brand: "HP", series: "Victus", price: 139500, cpu: "Intel Core i7-13700H", gpu: "NVIDIA RTX 4060 8GB", ram: 16, storage: 1024, display: '16.1" FHD IPS', panel: "IPS", refresh: 144, battery: "70Wh", weight: 2.32, os: "Windows 11", uses: ["gaming", "freelancer"], rating: 4.6, reviews: 41, stock: 6, badge: "New", hue: 160, year: 2025, blurb: "A 16-inch screen, 1 TB of storage and an RTX 4060. Good for gaming at night and Premiere by day." , images: ["/products/victus16-1.png", "/products/victus16-2.png", "/products/victus16-3.png"] }),
  L({ id: "p04", slug: "asus-rog-strix-g16-rtx-4070", name: "ASUS ROG Strix G16 G614JIR", brand: "ASUS", series: "ROG", price: 289000, oldPrice: 305000, cpu: "Intel Core i9-14900HX", gpu: "NVIDIA RTX 4070 8GB", ram: 32, storage: 1024, display: '16" QHD+ 240Hz', panel: "IPS", refresh: 240, battery: "90Wh", weight: 2.5, os: "Windows 11", uses: ["gaming", "freelancer"], rating: 4.8, reviews: 19, stock: 3, hue: 350, year: 2025, blurb: "Top-tier HX silicon, a 240Hz QHD+ panel and a vapour chamber that keeps it composed under load." , images: ["/products/rog-g16-1.png", "/products/rog-g16-2.png", "/products/rog-g16-3.png"] }),
  L({ id: "p05", slug: "msi-thin-15-b13ucx", name: "MSI Thin 15 B13UCX", brand: "MSI", series: "Thin", price: 94800, cpu: "Intel Core i5-13420H", gpu: "NVIDIA RTX 2050 4GB", ram: 16, storage: 512, display: '15.6" FHD 144Hz', panel: "IPS", refresh: 144, battery: "52Wh", weight: 1.86, os: "Windows 11", uses: ["gaming", "student"], rating: 4.3, reviews: 28, stock: 8, hue: 8, year: 2025, blurb: "Lighter than most gaming laptops. Easy to carry between hostel and class." }),
  L({ id: "p06", slug: "lenovo-legion-5-15arp9", name: "Lenovo Legion 5 15ARP9", brand: "Lenovo", series: "Legion", price: 168000, oldPrice: 179000, cpu: "AMD Ryzen 7 7745HX", gpu: "NVIDIA RTX 4060 8GB", ram: 16, storage: 512, display: '15.6" WQXGA 165Hz', panel: "IPS", refresh: 165, battery: "80Wh", weight: 2.4, os: "Windows 11", uses: ["gaming", "freelancer"], rating: 4.9, reviews: 54, stock: 5, badge: "Staff pick", hue: 252, year: 2025, blurb: "The all-rounder. Sharp 2.5K panel, a very good keyboard and thermals that stay quiet." , images: ["/products/legion5-1.jpg", "/products/legion5-2.jpg", "/products/legion5-3.jpg"] }),
  L({ id: "p07", slug: "acer-nitro-v-anv15-51", name: "Acer Nitro V 15 ANV15-51", brand: "Acer", series: "Nitro", price: 99900, cpu: "Intel Core i5-13420H", gpu: "NVIDIA RTX 3050 6GB", ram: 16, storage: 512, display: '15.6" FHD 144Hz', panel: "IPS", refresh: 144, battery: "57Wh", weight: 2.1, os: "Windows 11", uses: ["gaming"], rating: 4.2, reviews: 33, stock: 11, hue: 140, year: 2025, blurb: "Straightforward 1080p gaming with a good cooling design and a spare SSD slot." }),
  L({ id: "p08", slug: "dell-inspiron-15-3530-i5", name: "Dell Inspiron 15 3530", brand: "Dell", series: "Inspiron", price: 62500, cpu: "Intel Core i5-1335U", gpu: "Intel Iris Xe", ram: 8, storage: 512, display: '15.6" FHD 120Hz', panel: "WVA", refresh: 120, battery: "41Wh", weight: 1.65, os: "Windows 11", uses: ["student", "business"], rating: 4.4, reviews: 122, stock: 30, badge: "Value", hue: 200, year: 2025, blurb: "A dependable daily driver with a full-size keyboard and numpad. Hard to fault at this price." , images: ["/products/inspiron15-1.png", "/products/inspiron15-2.png", "/products/inspiron15-3.png"] }),
  L({ id: "p09", slug: "hp-15-fd0xxx-i3", name: "HP Laptop 15-fd0", brand: "HP", series: "HP Laptop", price: 48900, oldPrice: 52500, cpu: "Intel Core i3-1315U", gpu: "Intel UHD", ram: 8, storage: 256, display: '15.6" FHD', panel: "IPS", refresh: 60, battery: "41Wh", weight: 1.59, os: "Windows 11", uses: ["student"], rating: 4.1, reviews: 97, stock: 40, hue: 190, year: 2025, blurb: "Everything a first-year student needs: documents, browsing, Zoom, and a battery that lasts the lecture." }),
  L({ id: "p10", slug: "lenovo-ideapad-slim-3-15ian8", name: "Lenovo IdeaPad Slim 3 15IAN8", brand: "Lenovo", series: "IdeaPad", price: 44500, cpu: "Intel Core i3-N305", gpu: "Intel UHD", ram: 8, storage: 256, display: '15.6" FHD TN', panel: "TN", refresh: 60, battery: "47Wh", weight: 1.62, os: "Windows 11", uses: ["student"], rating: 4.0, reviews: 74, stock: 25, hue: 222, year: 2024, blurb: "The lowest sensible price for a new laptop with a proper SSD and a full warranty." , images: ["/products/ideapad-slim3-1.jpg", "/products/ideapad-slim3-2.jpg", "/products/ideapad-slim3-3.jpg"] }),
  L({ id: "p11", slug: "asus-vivobook-15-x1504va", name: "ASUS Vivobook 15 X1504VA", brand: "ASUS", series: "Vivobook", price: 67900, cpu: "Intel Core i5-1335U", gpu: "Intel Iris Xe", ram: 16, storage: 512, display: '15.6" FHD IPS', panel: "IPS", refresh: 60, battery: "42Wh", weight: 1.7, os: "Windows 11", uses: ["student", "freelancer"], rating: 4.4, reviews: 68, stock: 17, hue: 40, year: 2025, blurb: "16 GB of RAM at a student price. Spreadsheets, Canva and a dozen Chrome tabs without complaint." }),
  L({ id: "p12", slug: "asus-zenbook-14-oled-um3406", name: "ASUS Zenbook 14 OLED UM3406", brand: "ASUS", series: "Zenbook", price: 142000, oldPrice: 149500, cpu: "AMD Ryzen 7 8840HS", gpu: "AMD Radeon 780M", ram: 16, storage: 1024, display: '14" 3K OLED 120Hz', panel: "OLED", refresh: 120, battery: "75Wh", weight: 1.2, os: "Windows 11", uses: ["ultrabook", "freelancer"], rating: 4.8, reviews: 31, stock: 4, badge: "OLED", hue: 18, year: 2025, blurb: "A 3K OLED panel in a 1.2 kg body. Colour work looks the way it should." , images: ["/products/zenbook14-1.png", "/products/zenbook14-2.png"] }),
  L({ id: "p13", slug: "dell-xps-13-9340-ultra-7", name: "Dell XPS 13 9340", brand: "Dell", series: "XPS", price: 229000, cpu: "Intel Core Ultra 7 155H", gpu: "Intel Arc", ram: 32, storage: 1024, display: '13.4" FHD+ InfinityEdge', panel: "IPS", refresh: 120, battery: "55Wh", weight: 1.19, os: "Windows 11 Pro", uses: ["ultrabook", "business"], rating: 4.7, reviews: 12, stock: 2, hue: 205, year: 2025, blurb: "Machined aluminium, a seamless glass trackpad and an edge-to-edge display. Built to be admired." , images: ["/products/xps13-1.png", "/products/xps13-2.png", "/products/xps13-3.png"] }),
  L({ id: "p14", slug: "apple-macbook-air-13-m4", name: "Apple MacBook Air 13 M4", brand: "Apple", series: "MacBook Air", price: 149000, cpu: "Apple M4 10-core", gpu: "Apple 8-core GPU", ram: 16, storage: 256, display: '13.6" Liquid Retina', panel: "IPS", refresh: 60, battery: "53.8Wh", weight: 1.24, os: "macOS", uses: ["ultrabook", "student", "freelancer"], rating: 4.9, reviews: 77, stock: 7, badge: "Top rated", warranty: "1 year Apple warranty", hue: 215, year: 2026, blurb: "Silent, quick and good for a full working day away from the charger.", images: ["/products/mba13-1.jpg", "/products/mba13-2.jpg", "/products/mba13-3.jpg", "/products/mba13-4.jpg"] }),
  L({ id: "p15", slug: "apple-macbook-pro-14-m4-pro", name: "Apple MacBook Pro 14 M4 Pro", brand: "Apple", series: "MacBook Pro", price: 345000, cpu: "Apple M4 Pro 12-core", gpu: "Apple 16-core GPU", ram: 24, storage: 512, display: '14.2" Liquid Retina XDR', panel: "Mini-LED", refresh: 120, battery: "72.4Wh", weight: 1.55, os: "macOS", uses: ["freelancer", "ultrabook"], rating: 4.9, reviews: 14, stock: 2, warranty: "1 year Apple warranty", hue: 235, year: 2025, blurb: "For video editors and developers who cannot wait on renders and compiles.", images: ["/products/mbp14-1.jpg", "/products/mbp14-2.jpg", "/products/mbp14-3.jpg", "/products/mbp14-4.jpg"] }),
  L({ id: "p16", slug: "lenovo-thinkpad-e14-gen6", name: "Lenovo ThinkPad E14 Gen 6", brand: "Lenovo", series: "ThinkPad", price: 98500, cpu: "Intel Core Ultra 5 125U", gpu: "Intel Graphics", ram: 16, storage: 512, display: '14" WUXGA IPS', panel: "IPS", refresh: 60, battery: "57Wh", weight: 1.41, os: "Windows 11 Pro", uses: ["business"], rating: 4.6, reviews: 38, stock: 12, hue: 0, year: 2025, blurb: "The keyboard everyone loves, a fingerprint reader and a spill-resistant deck for office work." , images: ["/products/thinkpad-e14-1.jpg", "/products/thinkpad-e14-2.jpg", "/products/thinkpad-e14-3.jpg", "/products/thinkpad-e14-4.jpg"] }),
  L({ id: "p17", slug: "hp-probook-450-g10", name: "HP ProBook 450 G10", brand: "HP", series: "ProBook", price: 91500, cpu: "Intel Core i5-1335U", gpu: "Intel Iris Xe", ram: 16, storage: 512, display: '15.6" FHD IPS', panel: "IPS", refresh: 60, battery: "51Wh", weight: 1.79, os: "Windows 11 Pro", uses: ["business"], rating: 4.3, reviews: 22, stock: 10, hue: 175, year: 2025, blurb: "Business-grade build with TPM, a webcam shutter and a three-year-class support path." }),
  L({ id: "p18", slug: "acer-swift-go-14-sfg14-73", name: "Acer Swift Go 14 SFG14-73", brand: "Acer", series: "Swift", price: 118000, cpu: "Intel Core Ultra 7 155H", gpu: "Intel Arc", ram: 16, storage: 512, display: '14" 2.8K OLED', panel: "OLED", refresh: 120, battery: "65Wh", weight: 1.32, os: "Windows 11", uses: ["ultrabook", "freelancer"], rating: 4.5, reviews: 17, stock: 6, hue: 100, year: 2025, blurb: "OLED and a Core Ultra chip at a price well under the better-known thin-and-lights." }),
  L({ id: "p19", slug: "msi-katana-15-b13vgk", name: "MSI Katana 15 B13VGK", brand: "MSI", series: "Katana", price: 149500, cpu: "Intel Core i7-13620H", gpu: "NVIDIA RTX 4070 8GB", ram: 16, storage: 1024, display: '15.6" FHD 144Hz', panel: "IPS", refresh: 144, battery: "53.5Wh", weight: 2.25, os: "Windows 11", uses: ["gaming", "freelancer"], rating: 4.4, reviews: 25, stock: 5, hue: 330, year: 2025, blurb: "RTX 4070 power for less than most 4070 machines cost." }),
  L({ id: "p20", slug: "dell-latitude-5450-ultra-5", name: "Dell Latitude 5450", brand: "Dell", series: "Latitude", price: 124500, cpu: "Intel Core Ultra 5 135U", gpu: "Intel Graphics", ram: 16, storage: 512, display: '14" FHD IPS', panel: "IPS", refresh: 60, battery: "54Wh", weight: 1.38, os: "Windows 11 Pro", uses: ["business", "ultrabook"], rating: 4.5, reviews: 9, stock: 8, hue: 210, year: 2025, blurb: "Fleet-ready: manageability, a 3-year class chassis and a decent port selection." , images: ["/products/latitude5450-1.png"] }),
  L({ id: "p21", slug: "asus-proart-p16-h7606", name: "ASUS ProArt P16 H7606", brand: "ASUS", series: "ProArt", price: 318000, cpu: "AMD Ryzen AI 9 HX 370", gpu: "NVIDIA RTX 4060 8GB", ram: 32, storage: 1024, display: '16" 4K OLED touch', panel: "OLED", refresh: 120, battery: "90Wh", weight: 1.85, os: "Windows 11 Pro", uses: ["freelancer"], rating: 4.8, reviews: 6, stock: 2, hue: 300, year: 2025, blurb: "Calibrated 4K OLED, a dial for your editing software and a GPU to back it up." , images: ["/products/proart-p16-1.png", "/products/proart-p16-2.png", "/products/proart-p16-3.png", "/products/proart-p16-4.png"] }),
  L({ id: "p22", slug: "hp-omen-16-wf1xxx", name: "HP OMEN 16 wf1", brand: "HP", series: "OMEN", price: 219000, oldPrice: 232000, cpu: "Intel Core i7-14700HX", gpu: "NVIDIA RTX 4070 8GB", ram: 32, storage: 1024, display: '16.1" QHD 240Hz', panel: "IPS", refresh: 240, battery: "83Wh", weight: 2.37, os: "Windows 11", uses: ["gaming"], rating: 4.6, reviews: 15, stock: 3, hue: 10, year: 2025, blurb: "Clean looks for a gaming laptop. 240Hz QHD and strong sustained performance." , images: ["/products/omen16-1.png", "/products/omen16-2.png"] }),
  L({ id: "p23", slug: "apple-macbook-air-15-m4", name: "Apple MacBook Air 15 M4", brand: "Apple", series: "MacBook Air", price: 172000, cpu: "Apple M4 10-core", gpu: "Apple 10-core GPU", ram: 16, storage: 256, display: '15.3" Liquid Retina', panel: "IPS", refresh: 60, battery: "66.5Wh", weight: 1.51, os: "macOS", uses: ["ultrabook", "freelancer", "student"], rating: 4.8, reviews: 21, stock: 4, badge: "New", warranty: "1 year Apple warranty", hue: 225, year: 2026, blurb: "The big-screen Air. More room for timelines and spreadsheets, still thin enough for a backpack.", images: ["/products/mba15-1.jpg", "/products/mba15-2.jpg", "/products/mba15-3.jpg", "/products/mba15-4.jpg"] }),
  L({ id: "p24", slug: "asus-vivobook-s14-m3407ha", name: "ASUS Vivobook S14 M3407HA", brand: "ASUS", series: "Vivobook", price: 86500, cpu: "AMD Ryzen 5 220", gpu: "AMD Radeon Graphics", ram: 16, storage: 512, display: '14" WUXGA IPS', panel: "IPS", refresh: 60, battery: "50Wh", weight: 1.4, os: "Windows 11", uses: ["student", "ultrabook", "freelancer"], rating: 4.5, reviews: 26, stock: 9, hue: 30, year: 2026, blurb: "A slim 14-inch that does a day of classes or client work and still looks smart in a meeting.", images: ["/products/vivo-s14-1.png", "/products/vivo-s14-2.png", "/products/vivo-s14-3.png", "/products/vivo-s14-4.png"] }),
  L({ id: "p25", slug: "asus-vivobook-go-15-l1504fa", name: "ASUS Vivobook Go 15 L1504FA", brand: "ASUS", series: "Vivobook", price: 57900, cpu: "AMD Ryzen 5 7520U", gpu: "AMD Radeon Graphics", ram: 8, storage: 512, display: '15.6" FHD', panel: "IPS", refresh: 60, battery: "42Wh", weight: 1.63, os: "Windows 11", uses: ["student", "business"], rating: 4.2, reviews: 44, stock: 18, badge: "Value", hue: 45, year: 2025, blurb: "A solid Ryzen 5 for everyday study and office work at an easy price.", images: ["/products/vivo-go15-front.jpg", "/products/vivo-go15-2.jpg", "/products/vivo-go15-3.jpg", "/products/vivo-go15-4.jpg"] }),
  L({ id: "p26", slug: "hp-envy-x360-ryzen-5", name: "HP ENVY x360 Ryzen 5", brand: "HP", series: "ENVY", price: 96500, cpu: "AMD Ryzen 5 8640HS", gpu: "AMD Radeon 760M", ram: 8, storage: 512, display: '15.6" FHD touch', panel: "IPS", refresh: 60, battery: "59Wh", weight: 1.76, os: "Windows 11", uses: ["freelancer", "student", "ultrabook"], rating: 4.4, reviews: 13, stock: 5, hue: 185, year: 2025, blurb: "A 2-in-1 with a touchscreen that folds into tablet mode. Good for sketching and note-taking.", images: ["/products/envy-front.png", "/products/envy-1.png", "/products/envy-2.png"] }),
];

export type Accessory = {
  id: string; slug: string; name: string; brand: string; type: string; price: number; oldPrice?: number; rating: number; reviews: number; hue: number; blurb: string; image?: string;
};
export const accessories: Accessory[] = [
  { id: "a01", slug: "hoco-gm26-ambitious-phone-cooler", name: "Hoco GM26 Ambitious Phone Cooler", brand: "Hoco", type: "Cooler", price: 1650, oldPrice: 1900, rating: 4.4, reviews: 41, hue: 270, blurb: "Clip-on semiconductor cooler with a quiet fan. Keeps a phone steady during long gaming sessions.", image: "/products/acc-hoco-cooler.jpg" },
  { id: "a02", slug: "logitech-m331-silent-mouse", name: "Logitech M331 Silent Plus", brand: "Logitech", type: "Mouse", price: 1650, rating: 4.7, reviews: 88, hue: 210, blurb: "90% quieter clicks. Wireless, 24-month battery.", image: "/products/acc-logitech-m331.png" },
  { id: "a03", slug: "royal-kludge-rk-l89-keyboard", name: "Royal Kludge RK-L89 Mechanical Keyboard", brand: "Royal Kludge", type: "Keyboard", price: 6500, rating: 4.6, reviews: 29, hue: 250, blurb: "Compact RGB mechanical keyboard with a tidy layout and a satisfying, soft typing feel.", image: "/products/acc-rk-l89.png" },
  { id: "a04", slug: "onikuma-tx616-gaming-earbuds", name: "ONIKUMA TX616 Gaming Earbuds", brand: "ONIKUMA", type: "Headphone", price: 2450, rating: 4.3, reviews: 52, hue: 40, blurb: "Wireless gaming earbuds with a USB-C dongle for low-latency play on a laptop or console.", image: "/products/acc-tx616.png" },
  { id: "a05", slug: "onikuma-t209-open-ear-earbuds", name: "ONIKUMA T209 Open-Ear Earbuds", brand: "ONIKUMA", type: "Headphone", price: 1850, rating: 4.4, reviews: 18, hue: 230, blurb: "Open-ear design with ear hooks. Comfortable for long calls and you still hear the room.", image: "/products/acc-t209.png" },
  { id: "a06", slug: "rapoo-wireless-gamepad", name: "Rapoo Wireless Gamepad", brand: "Rapoo", type: "Gamepad", price: 3200, rating: 4.5, reviews: 24, hue: 0, blurb: "Wireless controller for PC and consoles, with a comfortable grip and textured triggers.", image: "/products/acc-rapoo-gamepad.jpg" },
  { id: "a07", slug: "anker-735-nano-ii-65w-charger", name: "Anker 735 Charger (Nano II 65W)", brand: "Anker", type: "Charger", price: 3950, oldPrice: 4400, rating: 4.8, reviews: 63, hue: 215, blurb: "Charges a laptop and a phone at once.", image: "/products/acc-anker-65w.png" },
  { id: "a08", slug: "samsung-t7-1tb-ssd", name: "Samsung T7 Portable SSD 1TB", brand: "Samsung", type: "Storage", price: 11800, rating: 4.9, reviews: 37, hue: 225, blurb: "1050 MB/s read in a pocket-size case.", image: "/products/acc-samsung-t7.png" },
  { id: "a09", slug: "royal-kludge-mg-wireless-gaming-mouse", name: "Royal Kludge MG Wireless Gaming Mouse", brand: "Royal Kludge", type: "Mouse", price: 3450, oldPrice: 3900, rating: 4.6, reviews: 19, hue: 20, blurb: "Lightweight tri-mode wireless mouse with a high-DPI sensor.", image: "/products/acc-mouse.png" },
  { id: "a10", slug: "onikuma-x37-headset", name: "ONIKUMA X37 Headset with Mic", brand: "ONIKUMA", type: "Headphone", price: 2950, rating: 4.4, reviews: 27, hue: 210, blurb: "Over-ear headset with a flexible boom mic and inline controls.", image: "/products/acc-headset.jpg" },
  { id: "a11", slug: "onikuma-g83-rgb-keyboard", name: "ONIKUMA G83 RGB Mechanical Keyboard", brand: "ONIKUMA", type: "Keyboard", price: 4950, oldPrice: 5500, rating: 4.5, reviews: 33, hue: 280, blurb: "Compact 75% hot-swap mechanical keyboard with per-key RGB.", image: "/products/acc-keyboard.png" },
];

export const brands = ["Lenovo", "ASUS", "HP", "Dell", "Acer", "MSI", "Apple"];
/** Brands in the menu with no stock yet: their page says so until products are added in the admin. */
export const moreBrands = ["Gigabyte", "Smart", "Walton"];
export const allBrands = [...brands, ...moreBrands];

export const categories = [
  { slug: "all-laptops", title: "All Laptops", filter: {} as { uses?: Use } },
  { slug: "gaming-laptops", title: "Gaming Laptops", filter: { uses: "gaming" as Use } },
  { slug: "student-laptops", title: "Student Laptops", filter: { uses: "student" as Use } },
  { slug: "freelancer-laptops", title: "Freelancer Laptops", filter: { uses: "freelancer" as Use } },
  { slug: "business-laptops", title: "Business Laptops", filter: { uses: "business" as Use } },
  { slug: "ultrabooks", title: "Ultrabooks", filter: { uses: "ultrabook" as Use } },
];

export const useCases: { key: Use; label: string; line: string; detail: string; slug: string }[] = [
  { key: "gaming", label: "Gaming", line: "RTX graphics, 144Hz and up", detail: "Legion, LOQ, TUF, ROG, Victus, Nitro", slug: "gaming-laptops" },
  { key: "student", label: "Students", line: "Light, long battery, honest price", detail: "Classes, coding and research", slug: "student-laptops" },
  { key: "freelancer", label: "Freelancers", line: "RAM, colour accuracy, fast SSD", detail: "Design, editing and development", slug: "freelancer-laptops" },
  { key: "business", label: "Business", line: "Pro OS, security, serviceability", detail: "ThinkPad, ProBook, Latitude", slug: "business-laptops" },
  { key: "ultrabook", label: "Ultrabooks", line: "Thin, premium, under 1.4 kg", detail: "MacBook, Zenbook, XPS, Swift", slug: "ultrabooks" },
];

export const reviewsData = [
  { name: "Rakibul Hasan", place: "Tangail Sadar", product: "Lenovo LOQ 15IAX9", stars: 5, text: "Compared three shops in Tangail. Northern IT showed me the serial and let me test the screen before paying. The laptop was exactly as listed." },
  { name: "Sumaiya Akter", place: "Mirzapur", product: "ASUS Vivobook 15", stars: 5, text: "Bought for my brother's admission year. They set up Windows and Office and explained the warranty clearly. Delivery was next day." },
  { name: "Md. Jahidul Islam", place: "Gopalpur", product: "ThinkPad E14 Gen 6", stars: 4, text: "Ordered five for our small office. Price was fair, invoice came with VAT and each serial number was written down." },
  { name: "Tanvir Ahmed", place: "Bhuapur", product: "MacBook Air M3", stars: 5, text: "Took the EMI route. The monthly figure on the website matched what the staff quoted. No surprise charges." },
];

export const posts = [
  { slug: "how-much-ram-does-a-student-need", title: "How much RAM does a student actually need in 2026?", date: "02 Dec 2026", read: "5 min", tag: "Guide", hue: 212, image: "/blog/ram-student.jpg", body: ["For most coursework, 8 GB is the floor and 16 GB is the number that keeps a laptop usable for four years. Windows 11 alone takes around 4 GB once it is idle with a browser open.", "If you are in a CSE, architecture or design course, go for 16 GB without thinking. Compilers, Android emulators, Figma and Photoshop are all happy to eat what you give them.", "Soldered RAM matters too. A laptop with one free SODIMM slot can be upgraded later for around ৳3,500. A soldered 8 GB machine stays 8 GB forever."] },
  { slug: "rtx-4050-vs-rtx-4060", title: "RTX 4050 or RTX 4060: is the extra ৳30,000 worth it?", date: "24 Nov 2026", read: "6 min", tag: "Comparison", hue: 350, image: "/blog/rtx-4050-vs-4060.jpg", body: ["In 1080p games the gap between the two is usually 15 to 20 percent. That is the difference between 70 fps and 82 fps in a demanding title.", "The 4060 gets more headroom for ray tracing and for creative apps that use CUDA. If you only play esports titles, the 4050 is the better buy.", "Our advice: if the budget stretches without EMI pain, take the 4060. If you would be stretching, spend the difference on 32 GB RAM or a better monitor."] },
  { slug: "checking-a-used-or-new-laptop-before-you-pay", title: "Seven things to check on a laptop before you pay", date: "10 Nov 2026", read: "4 min", tag: "Buying tips", hue: 40, image: "/blog/seven-things-to-check.jpg", body: ["Check the serial number on the box matches the one on the laptop and on the invoice. Check the warranty is registered in your name.", "Run a screen test for dead pixels, check every key, plug something into each port and look at the battery cycle count.", "At Northern IT we do all of this in front of you at the showroom. You should insist on it wherever you buy."] },
];

export const faq = [
  { q: "Are all laptops genuine with official warranty?", a: "Yes. Every laptop ships with its brand warranty card and a serial number recorded on your invoice. Warranty claims go to the brand service centre; we help you with the paperwork." },
  { q: "Can I pay by EMI?", a: "EMI is available on 29 partner banks for 3 to 36 months, depending on the bank. The /emi page shows each bank’s tenures and charges. The final figure is confirmed by your bank." },
  { q: "How long does delivery take?", a: "Within Tangail town: same day. Elsewhere in Bangladesh: 1 to 3 working days via Pathao, SteadFast or RedX." },
  { q: "Can I return a laptop?", a: "Dead on arrival units are replaced within 7 days. Please open the parcel on delivery and record a short video." },
];

export const formatBDT = (n: number) => "৳" + n.toLocaleString("en-IN");

export const findProduct = (slug: string) => products.find((p) => p.slug === slug);
export const byId = (id: string) => products.find((p) => p.id === id) ?? null;

/** "EMI from" figure: the lowest instalment any partner bank offers for this tenure (fairemart rates). */
export const emiMonthly = (price: number, months: number) => bestEmi(price, months);

export const ramOptions = [
  { gb: 8, delta: 0 }, { gb: 16, delta: 0 }, { gb: 32, delta: 0 },
];
export const variantsFor = (p: Product) => {
  const ram = [p.ram, p.ram * 2].filter((v) => v <= 64);
  const storage = [p.storage, p.storage * 2].filter((v) => v <= 2048);
  return {
    ram: ram.map((gb, i) => ({ gb, delta: i === 0 ? 0 : gb <= 16 ? 3500 : 9500 })),
    storage: storage.map((gb, i) => ({ gb, delta: i === 0 ? 0 : gb <= 1024 ? 4500 : 12500 })),
  };
};

export const storageLabel = (gb: number) => (gb >= 1024 ? gb / 1024 + " TB" : gb + " GB");
export const COUPONS: Record<string, number> = { NORTH10: 0.03, NEWYEAR: 0.02 };

/** The short spec bullets shown on both the product card and the product page, so the two always match. */
export const shortSpecs = (p: Product, ram = p.ram, storage = p.storage): [string, string][] => [
  ["Processor", p.cpu],
  ["Graphics", p.gpu],
  ["Memory & storage", `${ram} GB RAM · ${storageLabel(storage)} SSD`],
  ["Display", p.panel && !p.display.toLowerCase().includes(p.panel.toLowerCase()) ? `${p.display} ${p.panel}` : p.display],
  ["Battery & weight", `${p.battery} · ${p.weight} kg`],
];
