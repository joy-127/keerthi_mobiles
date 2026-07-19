// Central content for Keerthi Mobiles — single-owner storefront (no admin/multi-user layer)

export const img = (id, w = 800) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const whatsapp = {
  number: '+91 96989 14004',
  business: 'Keerthi Mobiles',
  msgGeneral: 'Hi Keerthi Mobiles! I need help with a mobile issue.',
  msgProduct: (name) => `Hi! I'm interested in ${name}. Please share details.`,
  msgService: (name) => `Hi! I need ${name} for my phone. When can I visit?`,
};

export const waUrl = (msg) => {
  const n = whatsapp.number.replace(/[^0-9]/g, '');
  return `https://wa.me/${n}?text=${encodeURIComponent(msg)}`;
};

export const products = [
 { id: 1, name: 'Samsung S24 Transparent Case', cat: 'Phone Cases', price: 199, offer: 149, stock: 25, desc: 'Crystal clear hard case with reinforced corners.', isNew: true, isOffer: true, img: img(374140) },
{ id: 2, name: 'iPhone 15 Silicone Case', cat: 'Phone Cases', price: 299, offer: 249, stock: 20, desc: 'Premium soft silicone case with microfiber lining.', isNew: true, isOffer: true, img: img(19060160) },
{ id: 3, name: 'OnePlus 13 Rugged Armor Case', cat: 'Phone Cases', price: 349, offer: 299, stock: 18, desc: 'Shockproof rugged armor case with carbon fiber finish.', isNew: true, isOffer: false, img: img(19557532) },
{ id: 4, name: 'Redmi Note 14 Pro Matte Case', cat: 'Phone Cases', price: 249, offer: 199, stock: 30, desc: 'Slim matte finish case with anti-fingerprint coating.', isNew: false, isOffer: true, img: img(22667992) },
{ id: 5, name: 'Vivo V50 Crystal Clear Case', cat: 'Phone Cases', price: 199, offer: 149, stock: 35, desc: 'Transparent TPU case with raised camera protection.', isNew: true, isOffer: true, img: img(17577863) },
{ id: 6, name: 'OPPO Reno 14 Shockproof Case', cat: 'Phone Cases', price: 279, offer: 229, stock: 22, desc: 'Military-grade drop protection with textured grip.', isNew: false, isOffer: true, img: img(30165488) },
{ id: 7, name: 'Realme GT 7 Protective Case', cat: 'Phone Cases', price: 259, offer: 199, stock: 28, desc: 'Lightweight flexible TPU case with precise cutouts.', isNew: true, isOffer: false, img: img(33376221) },
  { id: 8, name: '9H Tempered Glass Universal', cat: 'Tempered Glass', price: 99, offer: 79, stock: 60, desc: 'Anti-fingerprint 9H hardness screen protection.', best: true, img: img(288479) },
  { id: 9, name: 'Spigen EZ Fit Tempered Glass', cat: 'Tempered Glass', price: 499, offer: 449, stock: 20, desc: 'Premium 9H tempered glass with easy alignment tray.', best: true, img: img(7742507) },
{ id: 10, name: 'ESR Armorite Screen Protector', cat: 'Tempered Glass', price: 399, offer: 349, stock: 25, desc: 'Ultra-tough Armorite tempered glass with crystal-clear display.', best: true, img: img(13570140) },
{ id: 11, name: 'amFilm HD Tempered Glass', cat: 'Tempered Glass', price: 349, offer: 299, stock: 30, desc: 'HD clarity screen protector with anti-fingerprint coating.', best: false, img: img(12090928) },
{ id: 12, name: 'JETech Tempered Glass', cat: 'Tempered Glass', price: 299, offer: 249, stock: 35, desc: '9H hardness screen protector with bubble-free installation.', best: true, img: img(1350462) },
  { id: 13, name: '65W GaN Fast Charger', cat: 'Fast Chargers', price: 599, offer: 499, stock: 15, desc: 'GaN 65W fast charger for all Type-C devices.', isNew: true, isOffer: true, img: img(4072683) },
  { id: 14, name: 'Samsung 45W Super Fast Charger', cat: 'Fast Chargers', price: 1499, offer: 1299, stock: 20, desc: 'Official Samsung USB-C PD charger with Super Fast Charging 2.0.', isNew: true, isOffer: true, img: img(33061128) },
  { id: 15, name: 'Apple 20W USB-C Power Adapter', cat: 'Fast Chargers', price: 1899, offer: 1699, stock: 18, desc: 'Original Apple fast charger for iPhone and iPad.', isNew: true, isOffer: false, img: img(3921708) },
  { id: 16, name: 'OnePlus 100W SUPERVOOC Charger', cat: 'Fast Chargers', price: 1999, offer: 1799, stock: 15, desc: '100W SUPERVOOC charger with USB-C cable support.', isNew: true, isOffer: true, img: img(10343713) },
  { id: 17, name: 'Anker Nano II 65W GaN Charger', cat: 'Fast Chargers', price: 2499, offer: 2199, stock: 12, desc: 'Compact GaN charger with Power Delivery for laptops and phones.', isNew: false, isOffer: true, img: img(4526482) },
  { id: 18, name: 'boAt 33W Fast Charger', cat: 'Fast Chargers', price: 799, offer: 649, stock: 30, desc: 'USB-A + USB-C fast charger with smart charging protection.', isNew: true, isOffer: true, img: img(37421859) },
  { id: 19, name: 'TWS Earbuds Pro', cat: 'Earphones', price: 899, offer: 699, stock: 8, desc: 'True wireless earbuds with 24hr total playtime.', best: true, img: img(33298188) },
  { id: 20, name: 'boAt Airdopes 311 Pro', cat: 'Earphones', price: 1499, offer: 1199, stock: 15, desc: 'True wireless earbuds with 50-hour playback and ENx technology.', best: true, img: img(16240420) },

{ id: 21, name: 'OnePlus Nord Buds 3', cat: 'Earphones', price: 2999, offer: 2499, stock: 12, desc: 'ANC earbuds with immersive sound and fast charging.', isNew: true, isOffer: true, img: img(32880383) },

{ id: 22, name: 'Samsung Galaxy Buds FE', cat: 'Earphones', price: 4999, offer: 4499, stock: 10, desc: 'Wireless earbuds with Active Noise Cancellation and deep bass.', best: true, img: img(31666145) },

{ id: 23, name: 'realme Buds Air 7', cat: 'Earphones', price: 3499, offer: 2999, stock: 18, desc: '42dB ANC earbuds with Hi-Res Audio support.', isNew: true, isOffer: true, img: img(28920239) },

{ id: 24, name: 'JBL Wave Beam', cat: 'Earphones', price: 3999, offer: 3499, stock: 14, desc: 'Deep bass true wireless earbuds with 32-hour battery life.', best: true, img: img(20285556) },
  { id: 25, name: 'iPhone 15 PU Leather Cover', cat: 'Premium Covers', price: 349, offer: 0, stock: 0, desc: 'Premium leather flip cover with card slots.', img: img(1670768) },
  { id: 26, name: 'Braided USB Type-C Cable', cat: 'USB Cables', price: 149, offer: 119, stock: 40, desc: '3A fast charge nylon braided cable 1.5m.', isNew: true, isOffer: true, img: img(3921707) },
 { id: 27, name: 'Anker PowerLine III USB-C Cable', cat: 'USB Cables', price: 499, offer: 429, stock: 30, desc: '100W fast charging USB-C cable with durable braided design.', isNew: true, isOffer: true, img: img(4526483) },

{ id: 28, name: 'boAt Type-C Fast Charging Cable', cat: 'USB Cables', price: 299, offer: 249, stock: 45, desc: '1.5m braided USB-C cable supporting 65W fast charging.', isNew: true, isOffer: true, img: img(5208826) },

{ id: 29, name: 'Samsung USB-C to USB-C Cable', cat: 'USB Cables', price: 599, offer: 499, stock: 25, desc: 'Original Samsung 3A USB-C cable with Super Fast Charging support.', isNew: false, isOffer: true, img: img(33592297) },
  { id: 30, name: 'Phone Ring Holder', cat: 'Accessories', price: 99, offer: 0, stock: 30, desc: '360° rotating ring holder doubles as a stand.', img: img(9558940) },
{ id: 31, name: 'UGREEN Mobile Stand', cat: 'Accessories', price: 299, offer: 249, stock: 20, desc: 'Foldable adjustable mobile stand for phones and tablets.', isNew: true, isOffer: true, img: img(10104938) },

{ id: 32, name: 'Portronics Car Phone Holder', cat: 'Accessories', price: 499, offer: 399, stock: 18, desc: '360° rotating dashboard and windshield mobile holder.', isNew: true, isOffer: true, img: img(971325) },

{ id: 33, name: 'ESR MagSafe Wallet Stand', cat: 'Accessories', price: 999, offer: 849, stock: 12, desc: 'Magnetic wallet with kickstand for MagSafe compatible phones.', isNew: true, isOffer: true, img: img(19238584) },
{ id: 34, name: 'Jio True 5G SIM', cat: 'SIM Cards', price: 99, offer: 49, stock: 60, desc: 'Jio prepaid 5G SIM with nationwide coverage.', isNew: true, isOffer: true, img: img(33092906) },

{ id: 35, name: 'Vi (Vodafone Idea) SIM', cat: 'SIM Cards', price: 99, offer: 49, stock: 40, desc: 'Vi 4G prepaid SIM with quick activation.', isNew: true, isOffer: true, img: img(33299583) },

{ id: 36, name: 'BSNL 4G SIM', cat: 'SIM Cards', price: 99, offer: 59, stock: 35, desc: 'BSNL prepaid SIM with expanding 4G coverage.', isNew: false, isOffer: true, img: img(33277478) },

] 

export const categories = ['All', 'Phone Cases', 'Tempered Glass', 'Fast Chargers', 'Earphones', 'USB Cables', 'Accessories', 'SIM Cards'];

export const services = [
  { id: 1, icon: '📺', name: 'Display Replacement', price: 799, time: '1–2 Hours', desc: 'Cracked screen? Original quality display fitted same day.' },
  { id: 2, icon: '🔋', name: 'Battery Replacement', price: 399, time: '30–45 Min', desc: 'Swollen or draining battery replaced with warranty.' },
  { id: 3, icon: '⚡', name: 'Charging Port Repair', price: 299, time: '1 Hour', desc: 'Phone not charging? Port cleaned or replaced same day.' },
  { id: 4, icon: '💾', name: 'Software Flashing', price: 199, time: '1–3 Hours', desc: 'Bootloops and bricks — we recover your device.' },
  { id: 5, icon: '🔊', name: 'Speaker / Mic Repair', price: 349, time: '1–2 Hours', desc: 'Muffled audio fixed with genuine speaker modules.' },
  { id: 6, icon: '📸', name: 'Camera Repair', price: 499, time: '2–3 Hours', desc: 'Blurry or cracked cameras replaced with originals.' },
  { id: 7, icon: '📶', name: 'SIM Services', price: 0, time: '15 Min', desc: 'SIM tray and network issues fixed quickly.' },
  { id: 8, icon: '🛠️', name: 'General Maintenance', price: 149, time: '1 Hour', desc: 'Full service clean and performance optimisation.' },
];

export const offers = [
  { id: 1, title: 'Screen + Tempered Combo', desc: 'Display replacement + premium tempered glass at one bundled price.', price: 999, oprice: 799, badge: 'Limited' },
  { id: 2, title: 'Fast Charger + Cable Deal', desc: '65W charger with braided cable combo. Charge to 50% in 20 minutes.', price: 699, oprice: 549, badge: 'Popular' },
  { id: 3, title: 'Free Diagnosis', desc: 'Full diagnostic check before any repair — zero cost.', price: 0, oprice: 0, badge: 'Free' },
  { id: 4, title: 'Student Special Discount', desc: 'Exclusive 10% off on all accessories for students with ID.', price: 0, oprice: 0, badge: 'Student' },
];

export const gallery = [
  { id: 1, caption: 'Repair workbench', img: img(6754839) },
  { id: 2, caption: 'Precision component work', img: img(6755075) },
  { id: 3, caption: 'Screen diagnostics', img: img(31862953) },
  { id: 4, caption: 'Accessory wall', img: img(18403793) },
  { id: 5, caption: 'Battery replacement', img: img(32942100) },

{ id: 6, caption: 'Camera repair', img: img(31862953) },
{ id: 7, caption: 'Speaker repair', img: img(3862612) },
{ id: 8, caption: 'Software flashing', img: img(544900) },
{ id: 9, caption: 'Water damage repair', img: img(8481931) },
];

export const reviews = [
  { id: 1, name: 'Ravi Kumar', role: 'Student, Batlagundu', stars: 5, text: 'Screen replacement done in 2 hours. Excellent quality!' },
  { id: 2, name: 'Priya S.', role: 'Professional', stars: 5, text: 'Best accessories shop in Batlagundu. Fast charger works great!' },
  { id: 3, name: 'Murugan T.', role: 'Local Resident', stars: 5, text: 'Battery replaced same day. Very skilled and friendly team.' },
  { id: 4, name: 'Kavitha R.', role: 'Teacher', stars: 5, text: 'Software flashing done perfectly. Phone works like new now.' },
  { id: 5, name: 'Selvam A.', role: 'Business Owner', stars: 5, text: 'Quality products at fair prices. Will definitely come back.' },
  { id: 6, name: 'Divya M.', role: 'College Student', stars: 5, text: 'WhatsApp answered in minutes. Repair done same afternoon!' },
];

export const contact = {
  businessName: 'Keerthi Mobiles',
  address: 'Keerthi Mobiles, Main Road, Batlagundu, Dindigul District, Tamil Nadu — 624 202',
  phone: '+91 96989 14004',
  openTime: '9:00 AM',
  closeTime: '9:00 PM',
  days: 'Monday – Sunday (All Days)',
  mapsEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31468!2d77.7592!3d10.1592!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0!2sBatlagundu!5e0!3m2!1sen!2sin!4v1234567890',
};

export const stats = [
  { num: 2400, label: 'Happy Customers', suffix: '+' },
  { num: 1800, label: 'Devices Repaired', suffix: '+' },
  { num: 120, label: 'Products Available', suffix: '+' },
  { num: 7, label: 'Years of Trust', suffix: '' },
];
