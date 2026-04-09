import { useState, useEffect, useRef } from "react";

/* ══════════════════════════════════════════════════════════
   PRODUCTS — 2 of every category (18 total)
══════════════════════════════════════════════════════════ */
const PRODUCTS = [
  /* ── SMARTPHONES ── */
  {
    id: 1, category: "Smartphone", image: "📱", badge: "Best Seller",
    name: "SAMSUNG Galaxy S26 Ultra", price: 125000,
    shopLinks: { Amazon: "https://www.amazon.in/s?k=samsung+galaxy+s26+ultra", Flipkart: "https://www.flipkart.com/search?q=samsung+s26+ultra", "Official Site": "https://www.samsung.com/in/" },
    specs: { Display: "6.8\" AMOLED 120Hz", Processor: "Snapdragon 8 Gen 3", RAM: "16 GB", Storage: "512 GB", Battery: "5000 mAh", Camera: "200 MP + 50 MP + 12 MP", Charging: "100W Fast Charge", OS: "Android 14" },
    desc: "The NovaPulse X Pro redefines flagship smartphones with its blazing Snapdragon 8 Gen 3 chip, 200 MP camera, and 100W ultra-fast charging. Experience the future in your hands."
  },
  {
    id: 2, category: "Smartphone", image: "📲", badge: "Value Pick",
    name: "OnePlus Nord 5G", price: 34999,
    shopLinks: { Amazon: "https://www.amazon.in/s?k=oneplus+nord+5g", Flipkart: "https://www.flipkart.com/search?q=oneplus+nord+5g", "Official Site": "https://www.oneplus.in/" },
    specs: { Display: "6.6\" AMOLED 90Hz", Processor: "Dimensity 7200 Pro", RAM: "8 GB", Storage: "128 GB", Battery: "5500 mAh", Camera: "64 MP + 8 MP + 2 MP", Charging: "67W Fast Charge", OS: "Android 14" },
    desc: "5G blazing speeds and a 5500 mAh marathon battery make ZenPhone Lite 5G the ultimate mid-range champion for everyday powerhouses."
  },
  /* ── LAPTOPS ── */
  {
    id: 3, category: "Laptop", image: "💻", badge: "New",
    name: "OrbBook Ultra 16", price: 149999,
    shopLinks: { Amazon: "https://www.amazon.in/s?k=dell+xps+16+laptop", Flipkart: "https://www.flipkart.com/search?q=dell+xps+16", "Official Site": "https://www.dell.com/en-in/" },
    specs: { Display: "16\" Mini-LED 240Hz", Processor: "Intel Core Ultra 9 185H", RAM: "32 GB DDR5", Storage: "1 TB NVMe SSD", Battery: "99 Wh", GPU: "NVIDIA RTX 4070", Weight: "1.86 kg", OS: "Windows 11 Pro" },
    desc: "Built for creators and power users, the OrbBook Ultra 16 delivers desktop-class performance in an 18mm chassis. The Mini-LED display brings content to vivid life."
  },
  {
    id: 4, category: "Laptop", image: "🖥️", badge: "Creator's Choice",
    name: "AeroSlate Pro M3", price: 119999,
    shopLinks: { Amazon: "https://www.amazon.in/s?k=macbook+pro+m3", Flipkart: "https://www.flipkart.com/search?q=macbook+pro+m3", "Official Site": "https://www.apple.com/in/macbook-pro/" },
    specs: { Display: "14\" Liquid Retina XDR", Processor: "Apple M3 Pro 12-core", RAM: "18 GB Unified", Storage: "512 GB SSD", Battery: "22-hour life", GPU: "18-core GPU", Weight: "1.61 kg", OS: "macOS Sonoma" },
    desc: "The AeroSlate Pro M3 brings jaw-dropping performance to a feather-light build. M3 Pro chip handles video editing, 3D rendering, and AI tasks without breaking a sweat."
  },
  /* ── SMARTWATCHES ── */
  {
    id: 5, category: "Smartwatch", image: "⌚", badge: "Top Rated",
    name: "ChronoArc GT5", price: 29999,
    shopLinks: { Amazon: "https://www.amazon.in/s?k=samsung+galaxy+watch+6", Flipkart: "https://www.flipkart.com/search?q=samsung+galaxy+watch+6", "Official Site": "https://www.samsung.com/in/smartphones/galaxy-watch/" },
    specs: { Display: "1.6\" AMOLED Always-On", Processor: "Dual-core 1.8 GHz", RAM: "2 GB", Storage: "32 GB", Battery: "7-day life", Sensors: "ECG, SpO2, GPS, Gyro", "IP Rating": "IP68", OS: "WearOS 4" },
    desc: "Track every heartbeat, every step, every moment. ChronoArc GT5 blends precision health monitoring with a titanium build and sapphire crystal glass."
  },
  {
    id: 6, category: "Smartwatch", image: "🕰️", badge: "Fitness Pro",
    name: "VitaWatch Ultra X", price: 44999,
    shopLinks: { Amazon: "https://www.amazon.in/s?k=apple+watch+ultra+2", Flipkart: "https://www.flipkart.com/search?q=apple+watch+ultra+2", "Official Site": "https://www.apple.com/in/apple-watch-ultra-2/" },
    specs: { Display: "1.92\" Always-On Retina", Processor: "S9 SiP dual-core", RAM: "1 GB", Storage: "64 GB", Battery: "60-hour life", Sensors: "ECG, Temp, Depth gauge, GPS+L5", "IP Rating": "100m waterproof", OS: "watchOS 10" },
    desc: "Built for extreme athletes, VitaWatch Ultra X goes where no watch has gone — 100m dive depth, 60-hour battery, and precision dual-frequency GPS."
  },
  /* ── HEADPHONES ── */
  {
    id: 7, category: "Headphones", image: "🎧", badge: "Editor's Pick",
    name: "SonicVault ANC Pro", price: 24999,
    shopLinks: { Amazon: "https://www.amazon.in/s?k=sony+wh-1000xm5", Flipkart: "https://www.flipkart.com/search?q=sony+wh1000xm5", "Official Site": "https://www.sony.co.in/" },
    specs: { Type: "Over-Ear Wireless", "Driver Size": "40 mm", ANC: "Hybrid 4-mic ANC", Battery: "40 hrs (ANC on)", Connectivity: "Bluetooth 5.3 + 3.5mm", Codec: "LDAC / aptX HD", Weight: "248 g", Foldable: "Yes" },
    desc: "Immerse yourself in pure audio perfection. SonicVault ANC Pro's industry-leading noise cancellation and Hi-Res certified drivers deliver concert-hall clarity anywhere."
  },
  {
    id: 8, category: "Headphones", image: "🎵", badge: "Studio Grade",
    name: "BassForge Studio HD", price: 34999,
    shopLinks: { Amazon: "https://www.amazon.in/s?k=bose+qc45+headphones", Flipkart: "https://www.flipkart.com/search?q=bose+qc45", "Official Site": "https://www.bose.com/en_in/" },
    specs: { Type: "Over-Ear Wireless", "Driver Size": "45 mm planar", ANC: "QuietMode+ 6-mic", Battery: "45 hrs (ANC on)", Connectivity: "Bluetooth 5.4 + USB-C", Codec: "aptX Adaptive / LDAC", Weight: "265 g", Foldable: "Yes" },
    desc: "BassForge Studio HD brings reference-grade monitoring to your daily commute. Planar magnetic drivers reproduce every studio detail with ruthless accuracy."
  },
  /* ── EARBUDS ── */
  {
    id: 9, category: "Earbuds", image: "🎤", badge: "Hot",
    name: "PixelBuds Halo X", price: 12999,
    shopLinks: { Amazon: "https://www.amazon.in/s?k=nothing+ear+2+earbuds", Flipkart: "https://www.flipkart.com/search?q=nothing+ear+2", "Official Site": "https://nothing.tech/pages/ear" },
    specs: { Type: "True Wireless IEM", "Driver Size": "11 mm dynamic + BA", ANC: "Adaptive ANC", Battery: "8 hrs + 32 hrs case", Connectivity: "Bluetooth 5.3", "IP Rating": "IPX5", Codec: "aptX Lossless", Transparency: "Yes" },
    desc: "Tiny form, massive sound. PixelBuds Halo X packs a hybrid dual-driver setup into an ergonomic shell that stays put during any workout."
  },
  {
    id: 10, category: "Earbuds", image: "🎼", badge: "Premium TWS",
    name: "AuraBeats Pro 3", price: 19999,
    shopLinks: { Amazon: "https://www.amazon.in/s?k=airpods+pro+2", Flipkart: "https://www.flipkart.com/search?q=airpods+pro+2", "Official Site": "https://www.apple.com/in/airpods-pro/" },
    specs: { Type: "True Wireless IEM", "Driver Size": "H2 custom chip", ANC: "Adaptive Transparency + ANC", Battery: "6 hrs + 30 hrs case", Connectivity: "Bluetooth 5.3", "IP Rating": "IPX4", Codec: "Apple Lossless / AAC", Transparency: "Adaptive" },
    desc: "AuraBeats Pro 3 sets a new bar for intelligent audio. Adaptive ANC and transparency mode react in real time to your environment — seamlessly."
  },
  /* ── TABLETS ── */
  {
    id: 11, category: "Tablet", image: "📟", badge: "Premium",
    name: "SlateX Pro 13", price: 74999,
    shopLinks: { Amazon: "https://www.amazon.in/s?k=samsung+galaxy+tab+s9+ultra", Flipkart: "https://www.flipkart.com/search?q=samsung+galaxy+tab+s9", "Official Site": "https://www.samsung.com/in/tablets/" },
    specs: { Display: "13\" Dynamic AMOLED 120Hz", Processor: "Snapdragon 8 Gen 2", RAM: "12 GB", Storage: "256 GB", Battery: "11200 mAh", Camera: "13 MP + 12 MP Front", Stylus: "S-Pen included", OS: "Android 14" },
    desc: "The SlateX Pro 13 is the ultimate canvas for digital artists and students. With S-Pen support and a keyboard dock, it replaces your laptop entirely."
  },
  {
    id: 12, category: "Tablet", image: "🖱️", badge: "Creator Tab",
    name: "InkPad Ultra M4", price: 89999,
    shopLinks: { Amazon: "https://www.amazon.in/s?k=apple+ipad+pro+m4", Flipkart: "https://www.flipkart.com/search?q=apple+ipad+pro+m4", "Official Site": "https://www.apple.com/in/ipad-pro/" },
    specs: { Display: "13\" Ultra Retina XDR OLED", Processor: "Apple M4 10-core", RAM: "16 GB", Storage: "512 GB", Battery: "10090 mAh", Camera: "12 MP LiDAR + 12 MP Front", Stylus: "Apple Pencil Pro", OS: "iPadOS 17" },
    desc: "InkPad Ultra M4 is the thinnest Apple product ever. OLED tandem display and Apple Pencil Pro make it the definitive creative tool for professionals."
  },
  /* ── GAMING ── */
  {
    id: 13, category: "Gaming", image: "🎮", badge: "Gamer Choice",
    name: "HyperRig Controller Elite", price: 9999,
    shopLinks: { Amazon: "https://www.amazon.in/s?k=xbox+elite+controller+series+2", Flipkart: "https://www.flipkart.com/search?q=xbox+elite+controller", "Official Site": "https://www.xbox.com/en-IN/" },
    specs: { Connectivity: "2.4 GHz + BT 5.2 + USB-C", Battery: "40 hrs", Triggers: "Adaptive haptic triggers", Rumble: "4-zone HD rumble", Compatibility: "PC / PS5 / Xbox / Mobile", Weight: "268 g", Extra: "Remappable back buttons" },
    desc: "Engineered for victory. HyperRig Controller Elite features tournament-grade precision, adjustable trigger tension, and ultra-low 1ms wireless latency."
  },
  {
    id: 14, category: "Gaming", image: "🕹️", badge: "Handheld King",
    name: "NexDeck Portable Pro", price: 49999,
    shopLinks: { Amazon: "https://www.amazon.in/s?k=asus+rog+ally+handheld", Flipkart: "https://www.flipkart.com/search?q=asus+rog+ally", "Official Site": "https://rog.asus.com/gaming-handhelds/" },
    specs: { Display: "7\" IPS 120Hz 1080p", Processor: "AMD Ryzen Z1 Extreme", RAM: "16 GB LPDDR5", Storage: "512 GB SSD", Battery: "40 Wh", GPU: "RDNA 3 integrated", Controls: "Hall-effect joysticks", OS: "Windows 11 + ROG Armoury" },
    desc: "NexDeck Portable Pro runs your entire Steam library anywhere. Ryzen Z1 Extreme power, 120Hz display, and ergonomic grip make PC gaming on-the-go a reality."
  },
  /* ── SPEAKERS ── */
  {
    id: 15, category: "Speaker", image: "🔊", badge: "Room Filler",
    name: "SoundDome 360 Max", price: 17999,
    shopLinks: { Amazon: "https://www.amazon.in/s?k=sonos+era+300+speaker", Flipkart: "https://www.flipkart.com/search?q=sonos+era+300", "Official Site": "https://www.sonos.com/en-in/" },
    specs: { Type: "Smart Wi-Fi + BT Speaker", Output: "50W RMS", Channels: "360° spatial audio", Connectivity: "Wi-Fi 6 + BT 5.0 + AUX", "Voice Assist": "Alexa + Google", Dimensions: "18 × 18 cm", "IP Rating": "IPX4", Colors: "Matte Black / White" },
    desc: "SoundDome 360 Max fills every corner of any room with perfectly balanced spatial audio. Seven-driver array and Trueplay auto-tuning adapt to your space in real time."
  },
  {
    id: 16, category: "Speaker", image: "📻", badge: "Party Beast",
    name: "BoomCore Xtreme 60", price: 22999,
    shopLinks: { Amazon: "https://www.amazon.in/s?k=jbl+boombox+3+speaker", Flipkart: "https://www.flipkart.com/search?q=jbl+boombox+3", "Official Site": "https://in.jbl.com/" },
    specs: { Type: "Portable Bluetooth Speaker", Output: "60W RMS", Battery: "24 hrs playback", Connectivity: "BT 5.3 + USB-C + 3.5mm", "IP Rating": "IP67", Weight: "2.4 kg", Extra: "Party Boost, light show", Colors: "Black / Orange" },
    desc: "BoomCore Xtreme 60 is the life of every party. Waterproof, dust-proof, and with 60W thunderous bass, it commands attention anywhere you take it."
  },
  /* ── CAMERAS ── */
  {
    id: 17, category: "Camera", image: "📷", badge: "Pro Shooter",
    name: "OptiLens A7 Mark V", price: 199999,
    shopLinks: { Amazon: "https://www.amazon.in/s?k=sony+a7+v+mirrorless+camera", Flipkart: "https://www.flipkart.com/search?q=sony+a7+v", "Official Site": "https://www.sony.co.in/" },
    specs: { Sensor: "61 MP Full-Frame BSI CMOS", Processor: "BIONZ XR + AI chip", "ISO Range": "100 – 102400", Video: "8K 24fps / 4K 120fps", Stabilization: "5-axis IBIS 8 stops", AF: "759-point phase detect", Battery: "580 shots / charge", Mount: "Sony E-mount" },
    desc: "OptiLens A7 Mark V delivers cinema-quality stills and video in a weather-sealed magnesium alloy body. The 61 MP sensor captures decisive moments with surgical precision."
  },
  {
    id: 18, category: "Camera", image: "🎥", badge: "Action Cam",
    name: "VidRush Extreme 12", price: 39999,
    shopLinks: { Amazon: "https://www.amazon.in/s?k=gopro+hero+12+black", Flipkart: "https://www.flipkart.com/search?q=gopro+hero+12", "Official Site": "https://gopro.com/en/in/" },
    specs: { Sensor: "1/1.9\" CMOS 27 MP", Processor: "GP2 engine", Video: "5.3K 60fps / 4K 120fps", Stabilization: "HyperSmooth 6.0", "IP Rating": "Waterproof 10m", Battery: "89 mins at 5.3K", Display: "2.27\" touch rear", Mount: "GoPro ecosystem" },
    desc: "VidRush Extreme 12 captures your adventures in jaw-dropping 5.3K. HyperSmooth 6.0 eliminates all shake so every cliff jump looks cinematic."
  },
];

const fmt = (n) => "₹" + n.toLocaleString("en-IN");

/* ══════════════════════════════════════════
   CSS
══════════════════════════════════════════ */
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;500;600;700&family=Exo+2:wght@300;400;500;600;700;800&display=swap');
  *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
  :root{
    --bg:#0b0b0b;--bg2:#111111;--bg3:#161616;
    --orange:#ff6a00;--orange2:#ff8c42;
    --white:#f5f5f5;--muted:#888;
    --border:rgba(255,106,0,0.22);
    --glow:0 0 22px rgba(255,106,0,0.5);
    --card-bg:rgba(255,255,255,0.03);
    --fh:'Exo 2',sans-serif;--fb:'Rajdhani',sans-serif;
    --tr:all 0.3s cubic-bezier(0.4,0,0.2,1);
  }
  html{scroll-behavior:smooth;}
  body{background:var(--bg);color:var(--white);font-family:var(--fb);font-size:16px;line-height:1.6;overflow-x:hidden;}
  ::-webkit-scrollbar{width:5px;}::-webkit-scrollbar-track{background:var(--bg2);}::-webkit-scrollbar-thumb{background:var(--orange);border-radius:3px;}

  /* NAV */
  .nav{position:fixed;top:0;left:0;right:0;z-index:2000;background:rgba(11,11,11,0.94);backdrop-filter:blur(20px);border-bottom:1px solid var(--border);height:68px;display:flex;align-items:center;justify-content:space-between;padding:0 1.5rem;gap:0.75rem;}
  .nav-logo{font-family:var(--fh);font-size:1.35rem;font-weight:800;background:linear-gradient(135deg,var(--orange),var(--orange2),#fff);-webkit-background-clip:text;-webkit-text-fill-color:transparent;cursor:pointer;white-space:nowrap;flex-shrink:0;}
  .nav-links{display:flex;align-items:center;gap:0.05rem;list-style:none;flex-wrap:wrap;}
  .nav-btn{background:none;border:none;color:var(--muted);font-family:var(--fb);font-size:0.82rem;font-weight:600;letter-spacing:0.8px;text-transform:uppercase;padding:0.4rem 0.65rem;border-radius:6px;cursor:pointer;transition:var(--tr);position:relative;white-space:nowrap;}
  .nav-btn::after{content:'';position:absolute;bottom:0;left:50%;right:50%;height:2px;background:var(--orange);transition:var(--tr);}
  .nav-btn:hover,.nav-btn.active{color:var(--white);}
  .nav-btn:hover::after,.nav-btn.active::after{left:0;right:0;}
  .nav-icon-btn{background:rgba(255,255,255,0.05);border:1px solid var(--border);color:var(--white);border-radius:8px;padding:0.38rem 0.7rem;cursor:pointer;font-size:0.82rem;display:flex;align-items:center;gap:0.3rem;transition:var(--tr);white-space:nowrap;font-family:var(--fb);font-weight:600;}
  .nav-icon-btn:hover{border-color:var(--orange);box-shadow:var(--glow);}
  .nav-badge{background:var(--orange);color:#fff;border-radius:50%;width:17px;height:17px;font-size:0.6rem;display:inline-flex;align-items:center;justify-content:center;font-weight:700;}
  .logout-btn{background:linear-gradient(135deg,var(--orange),var(--orange2));border:none;color:#fff;font-family:var(--fb);font-weight:700;font-size:0.8rem;letter-spacing:0.8px;text-transform:uppercase;padding:0.38rem 0.9rem;border-radius:6px;cursor:pointer;transition:var(--tr);flex-shrink:0;}
  .logout-btn:hover{box-shadow:var(--glow);transform:translateY(-1px);}
  .hamburger{display:none;flex-direction:column;gap:5px;background:none;border:none;cursor:pointer;padding:4px;flex-shrink:0;}
  .hamburger span{width:22px;height:2px;background:var(--white);display:block;border-radius:2px;transition:var(--tr);}

  /* BTNS */
  .btn-neon{display:inline-flex;align-items:center;gap:0.35rem;background:linear-gradient(135deg,var(--orange),var(--orange2));border:none;color:#fff;font-family:var(--fh);font-weight:700;font-size:0.9rem;letter-spacing:1.2px;text-transform:uppercase;padding:0.7rem 1.5rem;border-radius:8px;cursor:pointer;transition:var(--tr);box-shadow:0 0 16px rgba(255,106,0,0.3);position:relative;overflow:hidden;}
  .btn-neon::before{content:'';position:absolute;top:0;left:-100%;width:100%;height:100%;background:linear-gradient(90deg,transparent,rgba(255,255,255,0.15),transparent);transition:0.5s;}
  .btn-neon:hover::before{left:100%;}
  .btn-neon:hover{box-shadow:0 0 30px rgba(255,106,0,0.6);transform:translateY(-2px);}
  .btn-outline{display:inline-flex;align-items:center;gap:0.35rem;background:transparent;border:1px solid var(--orange);color:var(--orange);font-family:var(--fh);font-weight:700;font-size:0.82rem;letter-spacing:0.8px;text-transform:uppercase;padding:0.55rem 1.15rem;border-radius:8px;cursor:pointer;transition:var(--tr);}
  .btn-outline:hover{background:var(--orange);color:#fff;box-shadow:var(--glow);transform:translateY(-2px);}
  .btn-sm{padding:0.32rem 0.75rem;font-size:0.72rem;letter-spacing:0.5px;}
  .btn-ghost{background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.1);color:var(--muted);font-family:var(--fb);font-size:0.82rem;font-weight:600;padding:0.35rem 0.8rem;border-radius:7px;cursor:pointer;transition:var(--tr);}
  .btn-ghost:hover{border-color:var(--orange);color:var(--orange);}

  /* CARDS */
  .card{background:var(--card-bg);border:1px solid var(--border);border-radius:14px;padding:1.25rem;transition:var(--tr);position:relative;overflow:hidden;}
  .card::before{content:'';position:absolute;inset:0;background:linear-gradient(135deg,rgba(255,106,0,0.06),transparent 60%);opacity:0;transition:var(--tr);}
  .card:hover::before{opacity:1;}
  .card:hover{border-color:var(--orange);box-shadow:0 8px 32px rgba(255,106,0,0.16);transform:translateY(-4px);}
  .card-badge{position:absolute;top:0.85rem;right:0.85rem;background:linear-gradient(135deg,var(--orange),var(--orange2));color:#fff;font-size:0.62rem;font-weight:700;letter-spacing:0.8px;text-transform:uppercase;padding:0.18rem 0.5rem;border-radius:4px;}
  .card-emoji{font-size:3.2rem;text-align:center;display:block;margin-bottom:0.8rem;filter:drop-shadow(0 0 16px rgba(255,106,0,0.4));}
  .card-cat{font-size:0.68rem;color:var(--orange);font-weight:600;letter-spacing:2px;text-transform:uppercase;margin-bottom:0.2rem;}
  .card-name{font-family:var(--fh);font-size:1.05rem;font-weight:700;margin-bottom:0.35rem;line-height:1.2;}
  .card-price{font-family:var(--fh);font-size:1.2rem;font-weight:800;color:var(--orange);}
  .card-actions{display:flex;gap:0.4rem;margin-top:0.8rem;flex-wrap:wrap;}

  .prod-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:1.1rem;}

  /* SECTION */
  .sec{padding:4rem 1.5rem;max-width:1240px;margin:0 auto;}
  .sec-pt{padding-top:96px;}
  .sec-div{width:52px;height:3px;background:linear-gradient(90deg,var(--orange),var(--orange2));margin:0 auto 0.6rem;border-radius:2px;}
  .sec-title{font-family:var(--fh);font-size:2.1rem;font-weight:800;text-align:center;margin-bottom:0.55rem;background:linear-gradient(135deg,var(--white) 40%,var(--orange));-webkit-background-clip:text;-webkit-text-fill-color:transparent;}
  .sec-sub{text-align:center;color:var(--muted);font-size:0.92rem;margin-bottom:2.25rem;letter-spacing:0.4px;}

  /* HERO */
  .hero{min-height:100vh;display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden;padding:88px 1.5rem 3rem;background:radial-gradient(ellipse at 65% 50%,rgba(255,106,0,0.07) 0%,transparent 60%),var(--bg);}
  .hero-grid{position:absolute;inset:0;pointer-events:none;background-image:linear-gradient(rgba(255,106,0,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,106,0,0.04) 1px,transparent 1px);background-size:50px 50px;mask-image:radial-gradient(ellipse 80% 80% at 50% 50%,black 30%,transparent 100%);}
  .orb{position:absolute;border-radius:50%;filter:blur(80px);pointer-events:none;animation:orbP 6s ease-in-out infinite;}
  .orb1{width:520px;height:520px;right:-70px;top:-70px;background:radial-gradient(circle,rgba(255,106,0,0.13),transparent 70%);}
  .orb2{width:360px;height:360px;left:-50px;bottom:0;background:radial-gradient(circle,rgba(255,140,66,0.09),transparent 70%);animation-delay:-3s;}
  @keyframes orbP{0%,100%{transform:scale(1) translateY(0);opacity:.7}50%{transform:scale(1.1) translateY(-17px);opacity:1}}
  .hero-inner{display:flex;align-items:center;gap:3rem;max-width:1180px;width:100%;position:relative;z-index:2;}
  .hero-content{flex:1;}
  .hero-badge{display:inline-flex;align-items:center;gap:0.35rem;background:rgba(255,106,0,0.1);border:1px solid rgba(255,106,0,0.3);color:var(--orange2);font-size:0.76rem;font-weight:600;letter-spacing:2px;text-transform:uppercase;padding:0.32rem 0.85rem;border-radius:50px;margin-bottom:1.1rem;animation:fiu .6s ease both;}
  .hero-title{font-family:var(--fh);font-size:clamp(2.6rem,6vw,4.8rem);font-weight:800;line-height:1;margin-bottom:0.85rem;animation:fiu .6s .1s ease both;}
  .hero-title .o{color:var(--orange);}
  .hero-sub{font-size:1.02rem;color:var(--muted);margin-bottom:1.9rem;max-width:460px;animation:fiu .6s .2s ease both;}
  .hero-btns{display:flex;gap:0.8rem;flex-wrap:wrap;animation:fiu .6s .3s ease both;}
  .hero-stats{display:flex;gap:2.2rem;margin-top:3rem;animation:fiu .6s .4s ease both;flex-wrap:wrap;}
  .sn{font-family:var(--fh);font-size:1.75rem;font-weight:800;color:var(--orange);}
  .sl{font-size:0.76rem;color:var(--muted);letter-spacing:1px;}
  @keyframes fiu{from{opacity:0;transform:translateY(26px)}to{opacity:1;transform:translateY(0)}}
  .hero-visual{flex-shrink:0;position:relative;display:flex;align-items:center;justify-content:center;}
  .sphere{width:250px;height:250px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#2a1500,#0b0b0b);border:1px solid rgba(255,106,0,0.3);display:flex;align-items:center;justify-content:center;font-size:6.5rem;animation:sphereP 5s ease-in-out infinite;filter:drop-shadow(0 0 28px rgba(255,106,0,0.45));}
  @keyframes sphereP{0%,100%{box-shadow:0 0 55px rgba(255,106,0,0.17)}50%{box-shadow:0 0 80px rgba(255,106,0,0.3)}}
  .ring{position:absolute;border-radius:50%;border:2px solid rgba(255,106,0,0.32);}
  .r1{width:320px;height:320px;animation:rr 8s linear infinite;}
  .r2{width:400px;height:400px;animation:rr 13s linear infinite reverse;border-style:dashed;}
  @keyframes rr{from{transform:rotate(0deg) rotateX(68deg)}to{transform:rotate(360deg) rotateX(68deg)}}

  /* FORM */
  .gl{display:block;font-size:0.75rem;font-weight:600;letter-spacing:1px;text-transform:uppercase;color:var(--muted);margin-bottom:0.32rem;}
  .gi{width:100%;background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);border-radius:8px;padding:0.65rem 0.95rem;color:var(--white);font-family:var(--fb);font-size:0.93rem;transition:var(--tr);outline:none;}
  .gi:focus{border-color:var(--orange);box-shadow:0 0 0 3px rgba(255,106,0,0.12);}
  .gi.err{border-color:#ff4444;}
  .gerr{color:#ff6666;font-size:0.76rem;margin-top:0.18rem;}
  .fg{margin-bottom:1rem;}

  /* AUTH */
  .auth-page{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:2rem;background:radial-gradient(ellipse at 70% 30%,rgba(255,106,0,0.1),transparent 60%),radial-gradient(ellipse at 20% 80%,rgba(255,140,66,0.06),transparent 50%),var(--bg);position:relative;overflow:hidden;}
  .auth-grid{position:absolute;inset:0;pointer-events:none;background-image:linear-gradient(rgba(255,106,0,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,106,0,0.03) 1px,transparent 1px);background-size:60px 60px;}
  .auth-card{background:rgba(255,255,255,0.03);border:1px solid var(--border);border-radius:20px;padding:2.1rem;width:100%;max-width:440px;backdrop-filter:blur(20px);position:relative;z-index:2;box-shadow:0 25px 70px rgba(0,0,0,0.5);animation:fiu .5s ease both;}
  .auth-logo-text{font-family:var(--fh);font-size:1.85rem;font-weight:800;background:linear-gradient(135deg,var(--orange),var(--orange2),#fff);-webkit-background-clip:text;-webkit-text-fill-color:transparent;text-align:center;}
  .auth-tag{font-size:0.73rem;color:var(--muted);letter-spacing:2px;text-transform:uppercase;text-align:center;margin-bottom:1.3rem;}
  .auth-tabs{display:flex;border:1px solid var(--border);border-radius:10px;overflow:hidden;margin-bottom:1.6rem;}
  .auth-tab{flex:1;background:none;border:none;color:var(--muted);font-family:var(--fh);font-size:0.85rem;font-weight:600;letter-spacing:1px;text-transform:uppercase;padding:0.65rem;cursor:pointer;transition:var(--tr);}
  .auth-tab.active{background:linear-gradient(135deg,var(--orange),var(--orange2));color:#fff;}
  .gs-success{color:#66ff99;font-size:0.83rem;text-align:center;margin-top:0.35rem;}

  /* CART DRAWER */
  .cart-overlay{position:fixed;inset:0;background:rgba(0,0,0,0.62);z-index:3000;backdrop-filter:blur(4px);}
  .cart-drawer{position:fixed;top:0;right:0;width:410px;max-width:94vw;height:100vh;background:var(--bg2);border-left:1px solid var(--border);z-index:3001;display:flex;flex-direction:column;overflow:hidden;animation:slIn .3s ease;}
  @keyframes slIn{from{transform:translateX(100%)}to{transform:translateX(0)}}
  .cart-hd{display:flex;align-items:center;justify-content:space-between;padding:1.15rem 1.4rem;border-bottom:1px solid var(--border);}
  .cart-hd-t{font-family:var(--fh);font-size:1.15rem;font-weight:700;}
  .cart-x{background:none;border:none;color:var(--muted);font-size:1.3rem;cursor:pointer;transition:var(--tr);}
  .cart-x:hover{color:var(--orange);}
  .cart-body{flex:1;overflow-y:auto;padding:0.9rem 1.4rem;}
  .ci{display:flex;gap:0.9rem;align-items:center;padding:0.9rem 0;border-bottom:1px solid rgba(255,106,0,0.09);}
  .ci-em{font-size:2.2rem;flex-shrink:0;filter:drop-shadow(0 0 9px rgba(255,106,0,0.3));}
  .ci-info{flex:1;min-width:0;}
  .ci-name{font-family:var(--fh);font-weight:700;font-size:0.9rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
  .ci-price{color:var(--orange);font-weight:700;font-size:0.85rem;}
  .qty-c{display:flex;align-items:center;gap:0.4rem;margin-top:0.3rem;}
  .qb{background:rgba(255,106,0,0.1);border:1px solid var(--border);color:var(--white);width:24px;height:24px;border-radius:5px;cursor:pointer;font-size:0.95rem;display:flex;align-items:center;justify-content:center;transition:var(--tr);}
  .qb:hover{background:var(--orange);border-color:var(--orange);}
  .qn{font-family:var(--fh);font-weight:700;font-size:0.92rem;min-width:18px;text-align:center;}
  .ci-rm{background:none;border:none;color:#ff4444;cursor:pointer;font-size:0.95rem;padding:0.15rem;transition:var(--tr);}
  .ci-rm:hover{transform:scale(1.2);}
  .cart-ft{padding:1.15rem 1.4rem;border-top:1px solid var(--border);}
  .cart-tot{display:flex;justify-content:space-between;font-family:var(--fh);font-size:1.05rem;font-weight:700;margin-bottom:0.9rem;}
  .cart-tot span:last-child{color:var(--orange);}
  .cart-empty-wrap{text-align:center;padding:3rem 1rem;color:var(--muted);}

  /* WISHLIST */
  .wl-empty{text-align:center;padding:5rem 1rem;color:var(--muted);}

  /* CAT FILTER */
  .cat-f{display:flex;gap:0.4rem;flex-wrap:wrap;margin-bottom:1.6rem;}
  .cat-b{background:var(--card-bg);border:1px solid var(--border);color:var(--muted);font-family:var(--fb);font-size:0.79rem;font-weight:600;letter-spacing:0.7px;padding:0.33rem 0.82rem;border-radius:50px;cursor:pointer;transition:var(--tr);}
  .cat-b.on,.cat-b:hover{background:linear-gradient(135deg,var(--orange),var(--orange2));border-color:transparent;color:#fff;}

  /* DETAIL */
  .det-wrap{display:grid;grid-template-columns:1fr 1.5fr;gap:2.25rem;align-items:start;}
  .det-em-box{background:radial-gradient(ellipse at 40% 40%,rgba(255,106,0,0.09),transparent 70%),var(--bg2);border:1px solid var(--border);border-radius:16px;padding:2.25rem;text-align:center;}
  .det-em{font-size:7rem;filter:drop-shadow(0 0 32px rgba(255,106,0,0.45));animation:fl 4s ease-in-out infinite;display:block;}
  @keyframes fl{0%,100%{transform:translateY(0)}50%{transform:translateY(-13px)}}
  .det-cat{font-size:0.76rem;color:var(--orange);font-weight:600;letter-spacing:2px;text-transform:uppercase;}
  .det-name{font-family:var(--fh);font-size:2rem;font-weight:800;line-height:1.1;margin:0.35rem 0;}
  .det-price{font-family:var(--fh);font-size:1.8rem;font-weight:800;color:var(--orange);margin:0.85rem 0;}
  .det-desc{color:var(--muted);line-height:1.8;font-size:0.95rem;}
  .spec-t{width:100%;border-collapse:collapse;}
  .spec-t tr{border-bottom:1px solid rgba(255,106,0,0.08);}
  .spec-t td{padding:0.65rem 0;font-size:0.9rem;}
  .spec-t td:first-child{color:var(--muted);font-weight:500;width:38%;}
  .spec-t td:last-child{color:var(--white);font-weight:600;}

  /* COMPARE */
  .cmp-wrap{overflow-x:auto;border-radius:14px;border:1px solid var(--border);}
  .cmp-t{width:100%;border-collapse:collapse;min-width:660px;}
  .cmp-t th,.cmp-t td{padding:0.85rem 1rem;border-bottom:1px solid rgba(255,106,0,0.08);text-align:left;vertical-align:middle;}
  .cmp-t thead th{background:var(--bg3);font-family:var(--fh);font-weight:700;font-size:0.76rem;letter-spacing:0.9px;text-transform:uppercase;color:var(--orange);}
  .cmp-t th:first-child,.cmp-t td:first-child{color:var(--muted);font-size:0.85rem;font-weight:600;background:rgba(255,255,255,0.01);min-width:120px;}
  .cmp-t tbody tr:hover td{background:rgba(255,106,0,0.02);}
  .cmp-em{font-size:2.1rem;display:block;text-align:center;margin-bottom:0.25rem;filter:drop-shadow(0 0 9px rgba(255,106,0,0.3));}
  .cmp-pn{font-family:var(--fh);font-weight:700;font-size:0.82rem;text-align:center;line-height:1.2;}
  .cmp-pp{color:var(--orange);font-weight:700;text-align:center;font-size:0.82rem;margin:0.12rem 0;}
  .shop-links{display:flex;flex-direction:column;gap:0.35rem;}
  .sl-a{display:inline-flex;align-items:center;gap:0.3rem;color:#fff;border:none;border-radius:6px;padding:0.28rem 0.55rem;font-size:0.68rem;font-weight:700;letter-spacing:0.4px;text-transform:uppercase;text-decoration:none;transition:var(--tr);cursor:pointer;font-family:var(--fb);justify-content:center;}
  .sl-a:hover{opacity:0.85;transform:translateY(-1px);box-shadow:var(--glow);}
  .sl-amz{background:linear-gradient(135deg,#ff9900,#e47911);}
  .sl-flip{background:linear-gradient(135deg,#2874f0,#1a5db2);}
  .sl-site{background:linear-gradient(135deg,#3a3a3a,#222);border:1px solid rgba(255,255,255,0.08);}
  .best-v{background:rgba(255,215,0,0.1);border:1px solid rgba(255,215,0,0.28);color:#ffd700;font-size:0.64rem;font-weight:700;letter-spacing:0.8px;text-transform:uppercase;padding:0.13rem 0.4rem;border-radius:4px;display:inline-block;margin-top:0.2rem;}

  /* CONTACT */
  .con-grid{display:grid;grid-template-columns:1fr 1fr;gap:2.25rem;align-items:start;}
  .ci2{display:flex;gap:0.85rem;align-items:flex-start;padding:1rem;border-radius:12px;background:var(--card-bg);border:1px solid var(--border);margin-bottom:0.85rem;transition:var(--tr);}
  .ci2:hover{border-color:var(--orange);box-shadow:0 4px 16px rgba(255,106,0,0.11);}
  .ci2-icon{font-size:1.25rem;width:42px;height:42px;background:linear-gradient(135deg,rgba(255,106,0,0.18),rgba(255,140,66,0.07));border-radius:10px;display:flex;align-items:center;justify-content:center;flex-shrink:0;}

  /* FOOTER */
  .footer{background:var(--bg2);border-top:1px solid var(--border);padding:2.25rem 1.5rem 1.25rem;text-align:center;}
  .f-logo{font-family:var(--fh);font-size:1.5rem;font-weight:800;background:linear-gradient(135deg,var(--orange),var(--orange2),#fff);-webkit-background-clip:text;-webkit-text-fill-color:transparent;}

  /* TOAST */
  .toast{position:fixed;bottom:1.5rem;right:1.5rem;z-index:9999;background:linear-gradient(135deg,var(--orange),var(--orange2));color:#fff;font-family:var(--fh);font-weight:600;font-size:0.92rem;padding:0.85rem 1.3rem;border-radius:12px;box-shadow:0 8px 26px rgba(255,106,0,0.4);animation:tIn .3s ease,tOut .3s 2.5s ease forwards;max-width:300px;}
  @keyframes tIn{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
  @keyframes tOut{to{opacity:0;transform:translateY(16px)}}

  .back-btn{display:inline-flex;align-items:center;gap:0.35rem;background:none;border:1px solid rgba(255,255,255,0.11);color:var(--muted);font-family:var(--fb);font-size:0.85rem;padding:0.42rem 0.85rem;border-radius:7px;cursor:pointer;transition:var(--tr);margin-bottom:1.6rem;}
  .back-btn:hover{border-color:var(--orange);color:var(--orange);}

  @media(max-width:900px){
    .hero-inner{flex-direction:column;text-align:center;}
    .hero-btns{justify-content:center;}
    .hero-stats{justify-content:center;}
    .hero-visual{display:none;}
    .det-wrap{grid-template-columns:1fr;}
    .con-grid{grid-template-columns:1fr;}
  }
  @media(max-width:768px){
    .hamburger{display:flex;}
    .nav-links{position:absolute;top:68px;left:0;right:0;background:rgba(11,11,11,0.97);backdrop-filter:blur(20px);border-bottom:1px solid var(--border);flex-direction:column;padding:0.9rem;gap:0.15rem;display:none;z-index:1999;}
    .nav-links.open{display:flex;}
    .nav-btn{width:100%;text-align:left;}
  }
`;

/* ── CART DRAWER ── */
function CartDrawer({ cart, setCart, onClose, showToast }) {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const changeQty = (id, d) => setCart(c => c.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + d) } : i));
  const remove = (id) => { setCart(c => c.filter(i => i.id !== id)); showToast("🗑️ Removed from cart"); };
  const checkout = () => { showToast("🎉 Order placed successfully! (Demo)"); setCart([]); onClose(); };

  return (
    <>
      <div className="cart-overlay" onClick={onClose} />
      <div className="cart-drawer">
        <div className="cart-hd">
          <span className="cart-hd-t">🛒 Cart {cart.length > 0 && `(${cart.reduce((s, i) => s + i.qty, 0)} items)`}</span>
          <button className="cart-x" onClick={onClose}>✕</button>
        </div>
        <div className="cart-body">
          {cart.length === 0 ? (
            <div className="cart-empty-wrap">
              <div style={{ fontSize: "3.2rem", marginBottom: "0.9rem", opacity: 0.45 }}>🛒</div>
              <p style={{ fontFamily: "var(--fh)", fontSize: "1.05rem", marginBottom: "0.4rem" }}>Your cart is empty</p>
              <p style={{ fontSize: "0.88rem" }}>Explore our gadgets and add to cart!</p>
            </div>
          ) : cart.map(item => (
            <div key={item.id} className="ci">
              <span className="ci-em">{item.image}</span>
              <div className="ci-info">
                <div className="ci-name">{item.name}</div>
                <div className="ci-price">{fmt(item.price * item.qty)}</div>
                <div className="qty-c">
                  <button className="qb" onClick={() => changeQty(item.id, -1)}>−</button>
                  <span className="qn">{item.qty}</span>
                  <button className="qb" onClick={() => changeQty(item.id, 1)}>+</button>
                  <span style={{ fontSize: "0.73rem", color: "var(--muted)", marginLeft: "0.2rem" }}>× {fmt(item.price)}</span>
                </div>
              </div>
              <button className="ci-rm" onClick={() => remove(item.id)}>🗑️</button>
            </div>
          ))}
        </div>
        {cart.length > 0 && (
          <div className="cart-ft">
            <div className="cart-tot"><span>Total</span><span>{fmt(total)}</span></div>
            <button className="btn-neon" style={{ width: "100%", justifyContent: "center", marginBottom: "0.5rem" }} onClick={checkout}>⚡ Checkout Now</button>
            <button className="btn-ghost" style={{ width: "100%", justifyContent: "center" }} onClick={() => { setCart([]); showToast("🗑️ Cart cleared"); }}>Clear Cart</button>
          </div>
        )}
      </div>
    </>
  );
}

/* ── NAVBAR ── */
function Navbar({ page, setPage, onLogout, cart, wishlist, openCart }) {
  const [open, setOpen] = useState(false);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const links = [
    { id: "home", l: "Home" }, { id: "products", l: "Products" },
    { id: "wishlist", l: "Wishlist" }, { id: "compare", l: "Compare" }, { id: "contact", l: "Contact" },
  ];
  return (
    <nav className="nav">
      <div className="nav-logo" onClick={() => setPage("home")}>⚡ GadgetSphere</div>
      <button className="hamburger" onClick={() => setOpen(o => !o)}><span /><span /><span /></button>
      <ul className={`nav-links ${open ? "open" : ""}`}>
        {links.map(({ id, l }) => (
          <li key={id}><button className={`nav-btn ${page === id ? "active" : ""}`} onClick={() => { setPage(id); setOpen(false); }}>
            {l}{id === "wishlist" && wishlist.length > 0 && <span className="nav-badge">{wishlist.length}</span>}
          </button></li>
        ))}
        <li><button className="nav-icon-btn" onClick={() => { openCart(); setOpen(false); }}>
          🛒 Cart {cartCount > 0 && <span className="nav-badge">{cartCount}</span>}
        </button></li>
        <li><button className="logout-btn" onClick={onLogout}>⏻ Logout</button></li>
      </ul>
    </nav>
  );
}

/* ── AUTH ── */
function AuthPage({ onLogin }) {
  const [tab, setTab] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [errors, setErrors] = useState({});
  const [msg, setMsg] = useState("");
  const validate = () => {
    const e = {};
    if (tab === "signup" && !form.name.trim()) e.name = "Name is required";
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = "Valid email required";
    if (form.password.length < 6) e.password = "6+ characters required";
    if (tab === "signup" && form.password !== form.confirm) e.confirm = "Passwords do not match";
    return e;
  };
  const handle = () => {
    const e = validate(); setErrors(e);
    if (Object.keys(e).length) return;
    const users = JSON.parse(localStorage.getItem("gs_users") || "[]");
    if (tab === "login") {
      const user = users.find(u => u.email === form.email && u.password === form.password);
      if (!user) { setErrors({ email: "Invalid email or password" }); return; }
      localStorage.setItem("gs_session", JSON.stringify(user)); onLogin(user);
    } else {
      if (users.find(u => u.email === form.email)) { setErrors({ email: "Email already registered" }); return; }
      const user = { name: form.name, email: form.email, password: form.password };
      users.push(user); localStorage.setItem("gs_users", JSON.stringify(users));
      setMsg("✅ Account created! Log in now."); setTab("login"); setForm(f => ({ ...f, name: "", confirm: "" }));
    }
  };
  const field = (key, label, type = "text") => (
    <div className="fg">
      <label className="gl">{label}</label>
      <input className={`gi ${errors[key] ? "err" : ""}`} type={type} value={form[key]}
        onChange={ev => setForm(f => ({ ...f, [key]: ev.target.value }))}
        onKeyDown={e => e.key === "Enter" && handle()} placeholder={label} />
      {errors[key] && <p className="gerr">{errors[key]}</p>}
    </div>
  );
  return (
    <div className="auth-page">
      <div className="auth-grid" />
      <div className="auth-card">
        <div className="auth-logo-text">⚡ GadgetSphere</div>
        <div className="auth-tag">World of Smart Gadgets</div>
        <div className="auth-tabs">
          <button className={`auth-tab ${tab === "login" ? "active" : ""}`} onClick={() => { setTab("login"); setErrors({}); setMsg(""); }}>Login</button>
          <button className={`auth-tab ${tab === "signup" ? "active" : ""}`} onClick={() => { setTab("signup"); setErrors({}); setMsg(""); }}>Sign Up</button>
        </div>
        {tab === "signup" && field("name", "Full Name")}
        {field("email", "Email Address", "email")}
        {field("password", "Password", "password")}
        {tab === "signup" && field("confirm", "Confirm Password", "password")}
        {msg && <p className="gs-success">{msg}</p>}
        <button className="btn-neon" style={{ width: "100%", justifyContent: "center", marginTop: "0.85rem" }} onClick={handle}>
          {tab === "login" ? "🚀 Login" : "✨ Create Account"}
        </button>
      </div>
    </div>
  );
}

/* ── PRODUCT CARD ── */
function PCard({ p, onView, onCart, onWishlist, wishlisted }) {
  return (
    <div className="card">
      {p.badge && <span className="card-badge">{p.badge}</span>}
      <span className="card-emoji">{p.image}</span>
      <div className="card-cat">{p.category}</div>
      <div className="card-name">{p.name}</div>
      <div className="card-price">{fmt(p.price)}</div>
      <div className="card-actions">
        <button className="btn-outline btn-sm" onClick={() => onView(p.id)}>View →</button>
        <button className="btn-neon btn-sm" onClick={e => { e.stopPropagation(); onCart(p); }}>🛒</button>
        <button className="btn-ghost btn-sm" onClick={e => { e.stopPropagation(); onWishlist(p); }}
          style={{ color: wishlisted ? "#ff4444" : undefined, borderColor: wishlisted ? "#ff4444" : undefined }}>
          {wishlisted ? "❤️" : "🤍"}
        </button>
      </div>
    </div>
  );
}

/* ── HOME ── */
function HomePage({ setPage, setDetailId, onCart, onWishlist, wishlist }) {
  const featured = PRODUCTS.slice(0, 8);
  return (
    <>
      <section className="hero">
        <div className="hero-grid" /><div className="orb orb1" /><div className="orb orb2" />
        <div className="hero-inner">
          <div className="hero-content">
            <div className="hero-badge">🌐 Next-Gen Technology</div>
            <h1 className="hero-title"><span className="o">World of</span><br />Smart Gadgets</h1>
            <p className="hero-sub">Discover cutting-edge smartphones, laptops, wearables and more — curated for the tech-forward generation.</p>
            <div className="hero-btns">
              <button className="btn-neon" onClick={() => setPage("products")}>Explore Products</button>
              <button className="btn-outline" onClick={() => setPage("compare")}>Compare Gadgets</button>
            </div>
            <div className="hero-stats">
              <div><div className="sn">18</div><div className="sl">Products</div></div>
              <div><div className="sn">150K+</div><div className="sl">Customers</div></div>
              <div><div className="sn">4.9★</div><div className="sl">Rating</div></div>
              <div><div className="sn">9</div><div className="sl">Categories</div></div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="ring r1" /><div className="ring r2" />
            <div className="sphere">🌐</div>
          </div>
        </div>
      </section>
      <section style={{ background: "var(--bg2)", padding: "3.5rem 1.5rem" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto" }}>
          <div className="sec-div" /><h2 className="sec-title">Featured Picks</h2>
          <p className="sec-sub">Hand-selected gadgets across every category</p>
          <div className="prod-grid">
            {featured.map(p => <PCard key={p.id} p={p} onView={id => { setDetailId(id); setPage("detail"); }} onCart={onCart} onWishlist={onWishlist} wishlisted={wishlist.some(w => w.id === p.id)} />)}
          </div>
          <div style={{ textAlign: "center", marginTop: "2rem" }}>
            <button className="btn-neon" onClick={() => setPage("products")}>View All {PRODUCTS.length} Products →</button>
          </div>
        </div>
      </section>
      <section style={{ padding: "3rem 1.5rem" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto" }}>
          <p className="sec-sub" style={{ marginBottom: "1.1rem" }}>Trusted by top brands worldwide</p>
          <div style={{ display: "flex", gap: "0.9rem", justifyContent: "center", flexWrap: "wrap" }}>
            {["📱 Apple", "🤖 Samsung", "💻 Dell", "🎮 Sony", "🎧 Bose", "⌚ Garmin", "📷 Canon", "🔊 Sonos", "🕹️ ASUS ROG"].map(b => (
              <div key={b} style={{ background: "var(--card-bg)", border: "1px solid var(--border)", borderRadius: "9px", padding: "0.55rem 1.1rem", fontFamily: "var(--fh)", fontWeight: 700, fontSize: "0.85rem", color: "var(--muted)" }}>{b}</div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/* ── PRODUCTS PAGE ── */
function ProductsPage({ setPage, setDetailId, onCart, onWishlist, wishlist }) {
  const cats = ["All", ...Array.from(new Set(PRODUCTS.map(p => p.category)))];
  const [active, setActive] = useState("All");
  const [search, setSearch] = useState("");
  const filtered = PRODUCTS.filter(p => (active === "All" || p.category === active) && (p.name.toLowerCase().includes(search.toLowerCase()) || p.category.toLowerCase().includes(search.toLowerCase())));
  return (
    <div className="sec sec-pt">
      <div className="sec-div" /><h2 className="sec-title">All Gadgets</h2>
      <p className="sec-sub">{PRODUCTS.length} products across {cats.length - 1} categories</p>
      <div style={{ marginBottom: "1.1rem" }}>
        <input className="gi" placeholder="🔍  Search gadgets..." value={search} onChange={e => setSearch(e.target.value)} style={{ maxWidth: 320 }} />
      </div>
      <div className="cat-f">{cats.map(c => <button key={c} className={`cat-b ${active === c ? "on" : ""}`} onClick={() => setActive(c)}>{c}</button>)}</div>
      {filtered.length === 0
        ? <p style={{ textAlign: "center", color: "var(--muted)", padding: "3rem" }}>No products found. Try a different search.</p>
        : <div className="prod-grid">{filtered.map(p => <PCard key={p.id} p={p} onView={id => { setDetailId(id); setPage("detail"); }} onCart={onCart} onWishlist={onWishlist} wishlisted={wishlist.some(w => w.id === p.id)} />)}</div>
      }
    </div>
  );
}

/* ── WISHLIST ── */
function WishlistPage({ wishlist, setPage, setDetailId, onCart, onWishlist }) {
  return (
    <div className="sec sec-pt">
      <div className="sec-div" /><h2 className="sec-title">My Wishlist</h2>
      <p className="sec-sub">{wishlist.length} saved item{wishlist.length !== 1 ? "s" : ""}</p>
      {wishlist.length === 0
        ? <div className="wl-empty">
            <div style={{ fontSize: "3.5rem", marginBottom: "0.85rem", opacity: 0.45 }}>🤍</div>
            <p style={{ fontFamily: "var(--fh)", fontSize: "1.15rem", marginBottom: "0.4rem" }}>Your wishlist is empty</p>
            <p style={{ marginBottom: "1.4rem" }}>Tap 🤍 on any product to save it here.</p>
            <button className="btn-neon" onClick={() => setPage("products")}>Browse Products</button>
          </div>
        : <div className="prod-grid">{wishlist.map(p => <PCard key={p.id} p={p} onView={id => { setDetailId(id); setPage("detail"); }} onCart={onCart} onWishlist={onWishlist} wishlisted={true} />)}</div>
      }
    </div>
  );
}

/* ── DETAIL ── */
function DetailPage({ id, setPage, onCart, onWishlist, wishlist }) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return null;
  const wishlisted = wishlist.some(w => w.id === p.id);
  const similar = PRODUCTS.filter(x => x.id !== id && x.category === p.category).slice(0, 3);
  return (
    <div className="sec sec-pt">
      <button className="back-btn" onClick={() => setPage("products")}>← Back to Products</button>
      <div className="det-wrap">
        <div>
          <div className="det-em-box">
            <span className="det-em">{p.image}</span>
            {p.badge && <span style={{ display: "inline-block", background: "linear-gradient(135deg,var(--orange),var(--orange2))", color: "#fff", fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.8px", textTransform: "uppercase", padding: "0.18rem 0.55rem", borderRadius: "4px", marginTop: "0.9rem" }}>{p.badge}</span>}
          </div>
          <div style={{ marginTop: "1.1rem" }}>
            <h4 style={{ fontFamily: "var(--fh)", fontSize: "0.95rem", fontWeight: 700, marginBottom: "0.65rem", color: "var(--orange)" }}>🛒 Buy Now From</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem" }}>
              {Object.entries(p.shopLinks).map(([store, url]) => (
                <a key={store} href={url} target="_blank" rel="noopener noreferrer"
                  className={`sl-a ${store === "Amazon" ? "sl-amz" : store === "Flipkart" ? "sl-flip" : "sl-site"}`}
                  style={{ padding: "0.5rem 1rem", fontSize: "0.85rem" }}>
                  {store === "Amazon" ? "🛒" : store === "Flipkart" ? "📦" : "🌐"} Buy on {store} →
                </a>
              ))}
            </div>
          </div>
        </div>
        <div>
          <div className="det-cat">{p.category}</div>
          <h1 className="det-name">{p.name}</h1>
          <div className="det-price">{fmt(p.price)}</div>
          <p className="det-desc">{p.desc}</p>
          <div style={{ display: "flex", gap: "0.65rem", marginTop: "1.6rem", flexWrap: "wrap" }}>
            <button className="btn-neon" onClick={() => onCart(p)}>🛒 Add to Cart</button>
            <button className="btn-outline" onClick={() => onWishlist(p)} style={{ color: wishlisted ? "#ff4444" : undefined, borderColor: wishlisted ? "#ff4444" : undefined }}>{wishlisted ? "❤️ Wishlisted" : "🤍 Wishlist"}</button>
            <button className="btn-ghost" onClick={() => setPage("compare")}>⚖️ Compare</button>
          </div>
          <div style={{ marginTop: "1.75rem", background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: "13px", padding: "1.3rem" }}>
            <h3 style={{ fontFamily: "var(--fh)", fontSize: "1.1rem", fontWeight: 700, marginBottom: "0.9rem", color: "var(--orange)" }}>Specifications</h3>
            <table className="spec-t"><tbody>{Object.entries(p.specs).map(([k, v]) => <tr key={k}><td>{k}</td><td>{v}</td></tr>)}</tbody></table>
          </div>
        </div>
      </div>
      {similar.length > 0 && (
        <div style={{ marginTop: "2.25rem" }}>
          <h3 style={{ fontFamily: "var(--fh)", fontSize: "1.2rem", fontWeight: 700, marginBottom: "0.9rem", color: "var(--orange)" }}>Similar {p.category}s</h3>
          <div className="prod-grid">{similar.map(x => <PCard key={x.id} p={x} onView={id => { setPage("detail"); }} onCart={onCart} onWishlist={onWishlist} wishlisted={wishlist.some(w => w.id === x.id)} />)}</div>
        </div>
      )}
    </div>
  );
}

/* ── COMPARE ── */
function ComparePage({ onCart, showToast }) {
  const [selected, setSelected] = useState([1, 3, 5, 7]);
  const toggle = (id) => setSelected(s => s.includes(id) ? s.filter(x => x !== id) : s.length < 4 ? [...s, id] : s);
  const prods = PRODUCTS.filter(p => selected.includes(p.id));
  const allKeys = Array.from(new Set(prods.flatMap(p => Object.keys(p.specs))));
  const cheapest = prods.length > 1 ? prods.reduce((a, b) => a.price < b.price ? a : b) : null;

  return (
    <div className="sec sec-pt">
      <div className="sec-div" /><h2 className="sec-title">Compare Gadgets</h2>
      <p className="sec-sub">Select up to 4 products • Compare specs side-by-side • Buy instantly</p>
      <div className="cat-f" style={{ justifyContent: "center", marginBottom: "1.75rem" }}>
        {PRODUCTS.map(p => (
          <button key={p.id} className={`cat-b ${selected.includes(p.id) ? "on" : ""}`} onClick={() => toggle(p.id)}>
            {p.image} {p.name.split(" ").slice(0, 2).join(" ")}
          </button>
        ))}
      </div>
      {prods.length < 2
        ? <div style={{ textAlign: "center", padding: "3rem", color: "var(--muted)" }}><div style={{ fontSize: "3rem", marginBottom: "0.9rem" }}>⚖️</div><p>Select at least 2 products to compare.</p></div>
        : <>
          <div className="cmp-wrap">
            <table className="cmp-t">
              <thead>
                <tr>
                  <th>Feature</th>
                  {prods.map(p => (
                    <th key={p.id}>
                      <span className="cmp-em">{p.image}</span>
                      <div className="cmp-pn">{p.name}</div>
                      <div className="cmp-pp">{fmt(p.price)}</div>
                      {cheapest && cheapest.id === p.id && prods.length > 1 && <div className="best-v">💰 Best Value</div>}
                      <div style={{ marginTop: "0.45rem" }}>
                        <button className="btn-neon btn-sm" style={{ width: "100%", justifyContent: "center" }} onClick={() => onCart(p)}>🛒 Add to Cart</button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr><td>Category</td>{prods.map(p => <td key={p.id} style={{ textAlign: "center", fontWeight: 600 }}>{p.category}</td>)}</tr>
                {allKeys.map(key => (
                  <tr key={key}>
                    <td>{key}</td>
                    {prods.map(p => <td key={p.id} style={{ textAlign: "center" }}>{p.specs[key] || <span style={{ color: "var(--muted)" }}>—</span>}</td>)}
                  </tr>
                ))}
                <tr>
                  <td style={{ fontWeight: 700, color: "var(--orange)" }}>🛒 Buy Now</td>
                  {prods.map(p => (
                    <td key={p.id}>
                      <div className="shop-links">
                        {Object.entries(p.shopLinks).map(([store, url]) => (
                          <a key={store} href={url} target="_blank" rel="noopener noreferrer"
                            className={`sl-a ${store === "Amazon" ? "sl-amz" : store === "Flipkart" ? "sl-flip" : "sl-site"}`}>
                            {store === "Amazon" ? "🛒" : store === "Flipkart" ? "📦" : "🌐"} {store}
                          </a>
                        ))}
                      </div>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
          {cheapest && prods.length > 1 && (
            <div style={{ marginTop: "1.5rem", background: "rgba(255,215,0,0.05)", border: "1px solid rgba(255,215,0,0.22)", borderRadius: "12px", padding: "1.1rem 1.4rem", display: "flex", alignItems: "center", gap: "0.9rem", flexWrap: "wrap" }}>
              <span style={{ fontSize: "1.6rem" }}>💡</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: "var(--fh)", fontWeight: 700, color: "#ffd700", marginBottom: "0.15rem" }}>Best Value Recommendation</div>
                <div style={{ color: "var(--muted)", fontSize: "0.88rem" }}><strong style={{ color: "var(--white)" }}>{cheapest.name}</strong> is the most affordable at <strong style={{ color: "var(--orange)" }}>{fmt(cheapest.price)}</strong></div>
              </div>
              <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
                {Object.entries(cheapest.shopLinks).map(([store, url]) => (
                  <a key={store} href={url} target="_blank" rel="noopener noreferrer"
                    className={`sl-a ${store === "Amazon" ? "sl-amz" : store === "Flipkart" ? "sl-flip" : "sl-site"}`}
                    style={{ padding: "0.35rem 0.7rem" }}>Buy on {store} →</a>
                ))}
              </div>
            </div>
          )}
        </>
      }
    </div>
  );
}

/* ── CONTACT ── */
function ContactPage({ showToast }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", product: "", msg: "" });
  const [errors, setErrors] = useState({});
  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = "Valid email required";
    if (!form.msg.trim()) e.msg = "Message is required";
    return e;
  };
  const submit = () => {
    const e = validate(); setErrors(e);
    if (Object.keys(e).length) return;
    showToast("✅ Enquiry submitted successfully!");
    setForm({ name: "", email: "", phone: "", product: "", msg: "" });
  };
  const field = (key, label, type = "text", multi = false) => (
    <div className="fg">
      <label className="gl">{label}</label>
      {multi
        ? <textarea className={`gi ${errors[key] ? "err" : ""}`} rows={4} value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} placeholder={label} style={{ resize: "vertical" }} />
        : <input className={`gi ${errors[key] ? "err" : ""}`} type={type} value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} placeholder={label} />
      }
      {errors[key] && <p className="gerr">{errors[key]}</p>}
    </div>
  );
  return (
    <div className="sec sec-pt">
      <div className="sec-div" /><h2 className="sec-title">Get In Touch</h2>
      <p className="sec-sub">Have a product enquiry? Our tech experts are ready to help</p>
      <div className="con-grid">
        <div>
          <h3 style={{ fontFamily: "var(--fh)", fontSize: "1.25rem", fontWeight: 700, marginBottom: "1.1rem" }}>Contact Information</h3>
          {[
            { i: "📍", t: "Address", v: "GadgetSphere HQ, Koramangala, Bengaluru, KA 560034" },
            { i: "📞", t: "Phone", v: "+91 98765 43210" },
            { i: "📧", t: "Email", v: "support@gadgetsphere.in" },
            { i: "🕐", t: "Working Hours", v: "Mon–Sat: 9 AM – 7 PM IST" },
            { i: "🚀", t: "Delivery", v: "Pan-India express delivery within 2–5 days" },
          ].map(item => (
            <div key={item.t} className="ci2">
              <div className="ci2-icon">{item.i}</div>
              <div>
                <div style={{ fontFamily: "var(--fh)", fontWeight: 700, fontSize: "0.9rem", marginBottom: "0.15rem" }}>{item.t}</div>
                <div style={{ color: "var(--muted)", fontSize: "0.85rem" }}>{item.v}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: "16px", padding: "1.65rem" }}>
          <h3 style={{ fontFamily: "var(--fh)", fontSize: "1.25rem", fontWeight: 700, marginBottom: "1.25rem" }}>Product Enquiry Form</h3>
          {field("name", "Full Name")}
          {field("email", "Email Address", "email")}
          {field("phone", "Phone Number", "tel")}
          <div className="fg">
            <label className="gl">Product of Interest</label>
            <select className="gi" value={form.product} onChange={e => setForm(f => ({ ...f, product: e.target.value }))} style={{ background: "rgba(255,255,255,0.04)" }}>
              <option value="">Select a product...</option>
              {PRODUCTS.map(p => <option key={p.id} value={p.name}>{p.name}</option>)}
            </select>
          </div>
          {field("msg", "Your Message", "text", true)}
          <button className="btn-neon" style={{ width: "100%", justifyContent: "center" }} onClick={submit}>🚀 Send Enquiry</button>
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   APP ROOT
══════════════════════════════════════════ */
export default function App() {
  const [user, setUser] = useState(() => { try { return JSON.parse(localStorage.getItem("gs_session")); } catch { return null; } });
  const [page, setPage] = useState("home");
  const [detailId, setDetailId] = useState(null);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const toastRef = useRef(null);

  const showToast = (msg) => {
    setToast(msg);
    clearTimeout(toastRef.current);
    toastRef.current = setTimeout(() => setToast(null), 2800);
  };

  const addToCart = (p) => {
    setCart(c => {
      const ex = c.find(i => i.id === p.id);
      return ex ? c.map(i => i.id === p.id ? { ...i, qty: i.qty + 1 } : i) : [...c, { ...p, qty: 1 }];
    });
    showToast(`🛒 ${p.name} added to cart!`);
  };

  const toggleWishlist = (p) => {
    setWishlist(w => {
      const ex = w.find(i => i.id === p.id);
      if (ex) { showToast("💔 Removed from wishlist"); return w.filter(i => i.id !== p.id); }
      showToast("❤️ Added to wishlist!"); return [...w, p];
    });
  };

  const logout = () => { localStorage.removeItem("gs_session"); setUser(null); setPage("home"); };
  useEffect(() => { window.scrollTo(0, 0); }, [page]);

  const sharedProps = { onCart: addToCart, onWishlist: toggleWishlist, wishlist, showToast };

  return (
    <>
      <style>{CSS}</style>
      {!user ? (
        <AuthPage onLogin={u => { setUser(u); showToast(`🎉 Welcome, ${u.name}!`); }} />
      ) : (
        <>
          <Navbar page={page} setPage={setPage} onLogout={logout} cart={cart} wishlist={wishlist} openCart={() => setCartOpen(true)} />
          {page === "home" && <HomePage setPage={setPage} setDetailId={setDetailId} {...sharedProps} />}
          {page === "products" && <ProductsPage setPage={setPage} setDetailId={setDetailId} {...sharedProps} />}
          {page === "wishlist" && <WishlistPage wishlist={wishlist} setPage={setPage} setDetailId={setDetailId} {...sharedProps} />}
          {page === "detail" && <DetailPage id={detailId} setPage={setPage} {...sharedProps} />}
          {page === "compare" && <ComparePage onCart={addToCart} showToast={showToast} />}
          {page === "contact" && <ContactPage showToast={showToast} />}
          <footer className="footer">
            <div className="f-logo">⚡ GadgetSphere</div>
            <p style={{ color: "var(--muted)", fontSize: "0.8rem", letterSpacing: "2px", textTransform: "uppercase", marginTop: "0.3rem" }}>World of Smart Gadgets</p>
            <div style={{ display: "flex", gap: "1.25rem", justifyContent: "center", marginTop: "1.1rem", flexWrap: "wrap" }}>
              {["Home", "Products", "Wishlist", "Compare", "Contact"].map(l => (
                <button key={l} style={{ background: "none", border: "none", color: "var(--muted)", cursor: "pointer", fontSize: "0.85rem", fontFamily: "var(--fb)", letterSpacing: "0.8px" }} onClick={() => setPage(l.toLowerCase())}>{l}</button>
              ))}
            </div>
            <div style={{ width: "100%", height: "1px", background: "var(--border)", margin: "1.1rem 0" }} />
            <p style={{ color: "var(--muted)", fontSize: "0.78rem" }}>© 2026 GadgetSphere. All rights reserved. | Bengaluru, India</p>
          </footer>
          {cartOpen && <CartDrawer cart={cart} setCart={setCart} onClose={() => setCartOpen(false)} showToast={showToast} />}
        </>
      )}
      {toast && <div className="toast">{toast}</div>}
    </>
  );
}