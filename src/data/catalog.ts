import lookBoxingRing from '../assets/images/look_boxing_ring.jpg';
import lookDoubleLayer from '../assets/images/look_double_layer.jpg';
import lookNavyBall from '../assets/images/look_navy_ball.jpg';
import lookNightSprint from '../assets/images/look_night_sprint.jpg';
import lookStadiumCream from '../assets/images/look_stadium_cream.jpg';
import lookStudioCollage from '../assets/images/look_studio_collage.jpg';
import lookSunTrack from '../assets/images/look_sun_track.jpg';
import pinAmberCrouch from '../assets/images/pin_amber_crouch.jpg';
import pinBurgundyLayer from '../assets/images/pin_burgundy_layer.jpg';
import pinEspressoCobalt from '../assets/images/pin_espresso_cobalt.jpg';
import pinOliveLunge from '../assets/images/pin_olive_lunge.jpg';
import pinSlateStretch from '../assets/images/pin_slate_stretch.jpg';
import pinWashedTank from '../assets/images/pin_washed_tank.jpg';
import type {
  FaqItem,
  FeaturedDrop,
  InquiryItem,
  OrderRecord,
  OutfitLook,
  Product,
} from '../types/store';

// Static ES imports ensure Vite bundles every asset cleanly across dev, mobile preview, and Vercel
export const LOOK_IMAGES = {
  navyBall: lookNavyBall,
  sunTrack: lookSunTrack,
  boxingRing: lookBoxingRing,
  stadiumCream: lookStadiumCream,
  studioCollage: lookStudioCollage,
  nightSprint: lookNightSprint,
  doubleLayer: lookDoubleLayer,
  oliveLunge: pinOliveLunge,
  amberCrouch: pinAmberCrouch,
  washedTank: pinWashedTank,
  burgundyLayer: pinBurgundyLayer,
  slateStretch: pinSlateStretch,
  espressoCobalt: pinEspressoCobalt,
};

export const HERO_IMAGE = LOOK_IMAGES.sunTrack;
export const LOOKBOOK_IMAGE = LOOK_IMAGES.nightSprint;

export const FREE_SHIPPING_THRESHOLD = 75;
export const STANDARD_SHIPPING_FEE = 8;
export const EXPRESS_SHIPPING_FEE = 16;

// Every single one of the 12 outfits has its own unique, unrepeated photo
export const OUTFIT_LOOKS: OutfitLook[] = [
  {
    id: 'trackside-glow-set',
    code: 'LOOK 01',
    name: 'Trackside Glow Halter Set',
    tagline: 'Bright butter-yellow built for sunlit intervals and bold track energy.',
    category: 'Track',
    collections: ['women', 'track', 'compression'],
    image: LOOK_IMAGES.sunTrack,
    imageAlt: 'Athlete in bright butter-yellow halter athletic set on a vivid blue running track',
    objectPosition: 'center 22%',
    sourceGroup: 'featured',
    heroSlot: true,
    colorLabel: 'Butter Yellow',
    colorways: [
      { id: 'butter-yellow', name: 'Butter Yellow', hex: '#FBE473' },
      { id: 'tangerine', name: 'Tangerine Glow', hex: '#FF7A2F' },
      { id: 'track-cobalt', name: 'Track Cobalt', hex: '#1857E0' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    fitNote: 'Second-skin sculpted fit · True to size with adjustable halter straps',
    fabricType: '76% Recycled Polyamide / 24% Elastane Brushed Jersey',
    fabricWeight: '220 GSM · Soft-Matte Stretch',
    features: [
      'Double-lined halter neckline for light-to-medium bounce support',
      'Ultra-breathable quick-dry weave tuned for outdoor heat',
      'Zero-chafe flatlock contour seams with stay-put 3" short hem',
      'Built-in UPF 50+ sun protection for track sessions',
      'High-recovery 4-way stretch keeps its snap wash after wash',
    ],
    accentBg: 'bg-sun-pop',
    accentText: 'text-espresso-ink',
  },
  {
    id: 'studio-soundcheck-set',
    code: 'LOOK 02',
    name: 'Studio Soundcheck Zip Set',
    tagline: 'Retro-cool midnight navy half-zip crop paired with sculpted short tights.',
    category: 'Studio',
    collections: ['women', 'studio', 'compression'],
    image: LOOK_IMAGES.navyBall,
    imageAlt: 'Model seated beside a stability ball wearing a dark navy half-zip crop tee and shorts with silver headphones',
    objectPosition: 'center 18%',
    sourceGroup: 'featured',
    heroSlot: true,
    colorLabel: 'Midnight Navy',
    colorways: [
      { id: 'midnight-navy', name: 'Midnight Navy', hex: '#162742' },
      { id: 'espresso', name: 'Deep Espresso', hex: '#2B1813' },
      { id: 'chalk-white', name: 'Chalk White', hex: '#F4EFE8' },
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    fitNote: 'Snug ribbed athletic fit · Hits cleanly at natural waist',
    fabricType: '80% Micro-Nylon / 20% Lycra Sport Interlock',
    fabricWeight: '245 GSM · Cool-Touch Compression',
    features: [
      'Concealed matte quarter-zip mock neck for quick cooldown ventilation',
      'Sculpting high-rise waistband stays flat during pilates and core work',
      'Sweat-wicking brushed interior with zero transparency under studio lights',
      'Minimal chest wordmark print that won’t crack or peel',
      'Soft-ribbed compression keeps arms and shoulders supported',
    ],
    accentBg: 'bg-track-cobalt',
    accentText: 'text-white',
  },
  {
    id: 'ringside-power-set',
    code: 'LOOK 03',
    name: 'Ringside Power Boxing Set',
    tagline: 'Warm chalk racerback bra balanced with deep cocoa high-hold shorts.',
    category: 'Compression',
    collections: ['women', 'compression', 'studio'],
    image: LOOK_IMAGES.boxingRing,
    imageAlt: 'Boxer in action wearing a cream racerback sports bra and dark cocoa compression shorts inside a boxing ring',
    objectPosition: 'center 24%',
    sourceGroup: 'featured',
    colorLabel: 'Warm Chalk & Cocoa',
    colorways: [
      { id: 'chalk-cocoa', name: 'Warm Chalk / Cocoa', hex: '#E8DDD2' },
      { id: 'wine-cream', name: 'Wine / Cream', hex: '#541E28' },
      { id: 'obsidian', name: 'Obsidian Black', hex: '#1E1B1D' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    fitNote: 'High-impact lock-in fit · Take your usual size for boxing & HIIT',
    fabricType: '74% Nylon 6,6 / 26% Spandex Dense Power Knit',
    fabricWeight: '265 GSM · High-Impact Hold',
    features: [
      'Twin-strap reinforced racerback frees shoulder blades for punches',
      'Wide ribbed underband engineered to resist rolling on heavy bag rounds',
      'Squat-proof high-density cocoa shorts with hidden waistband card pocket',
      'Odor-resistant silver-ion antimicrobial finish',
      'Quick-evaporating moisture channel along lower spine',
    ],
    accentBg: 'bg-crimson-glow',
    accentText: 'text-white',
  },
  {
    id: 'bleacher-off-duty-set',
    code: 'LOOK 04',
    name: 'Bleacher Off-Duty Heavy Set',
    tagline: 'Boxy warm-cream cotton tee and relaxed sweat shorts built for recovery days.',
    category: 'Men',
    collections: ['men', 'studio'],
    image: LOOK_IMAGES.stadiumCream,
    imageAlt: 'Athlete sitting on coral-red stadium seats wearing an oversized warm cream t-shirt and matching cream shorts',
    objectPosition: 'center 22%',
    sourceGroup: 'featured',
    colorLabel: 'Warm Cream',
    colorways: [
      { id: 'warm-cream', name: 'Warm Cream', hex: '#ECE5D8' },
      { id: 'coral-wash', name: 'Sun-Faded Coral', hex: '#E07A68' },
      { id: 'charcoal', name: 'Washed Charcoal', hex: '#3B3938' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    fitNote: 'Relaxed boxy cut · Dropped shoulders — size down for a standard fit',
    fabricType: '100% Organic Combed Ring-Spun French Terry Cotton',
    fabricWeight: '290 GSM · Heavyweight Plush',
    features: [
      'Garment-washed heavyweight jersey holds clean boxy drape all day',
      'High-tension ribbed mock collar resists bacon-neck warping',
      'Matching above-knee shorts with deep angled phone pockets',
      'Breathable unbrushed loop-back interior ideal for post-workout warmth',
      'Pre-shrunk dye process locks in crisp neutral cream tone',
    ],
    accentBg: 'bg-sunset-coral',
    accentText: 'text-white',
  },
  {
    id: 'midnight-tempo-kit',
    code: 'LOOK 05',
    name: 'Midnight Tempo Aero Kit',
    tagline: 'Stealth black aero singlet and split sprint shorts with reflective pops.',
    category: 'Men',
    collections: ['men', 'track', 'compression'],
    image: LOOK_IMAGES.nightSprint,
    imageAlt: 'Sprinter blurred in cobalt night light wearing a jet black sleeveless tank and athletic shorts',
    objectPosition: 'center 16%',
    sourceGroup: 'featured',
    heroSlot: true,
    colorLabel: 'Obsidian Black',
    colorways: [
      { id: 'obsidian', name: 'Obsidian Black', hex: '#141519' },
      { id: 'cobalt-night', name: 'Cobalt Night', hex: '#1857E0' },
      { id: 'ember-red', name: 'Ember Red', hex: '#C4253B' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    fitNote: 'Streamlined race cut · Wide armholes for zero friction at sprint pace',
    fabricType: '88% Recycled Micro-Ripstop Polyester / 12% Elastane',
    fabricWeight: '135 GSM · Featherlight Aero',
    features: [
      'Laser-perforated side and rear vent panels boost airflow at top speed',
      '360-degree reflective hip tab for dawn and night road runs',
      'Bonded stitch-free hems prevent chafing across long mileage',
      'Hydrophobic DWR finish repels sweat weight gain',
      'Built-in breathable brief liner with secure zip key slot',
    ],
    accentBg: 'bg-blaze-orange',
    accentText: 'text-white',
  },
  {
    id: 'dual-layer-trainer-kit',
    code: 'LOOK 06',
    name: 'Dual-Layer Trainer Short Kit',
    tagline: 'Sage outer shell over a crisp white perforated compression liner.',
    category: 'Men',
    collections: ['men', 'track', 'compression'],
    image: LOOK_IMAGES.doubleLayer,
    imageAlt: 'Athlete stretching knee wearing black tee and sage green double-layer shorts with white perforated compression liner',
    objectPosition: 'center 42%',
    sourceGroup: 'featured',
    colorLabel: 'Sage & Perforated White',
    colorways: [
      { id: 'sage-white', name: 'Sage / White Liner', hex: '#B4C2A6' },
      { id: 'black-slate', name: 'Black / Slate Liner', hex: '#26272B' },
      { id: 'amber-cream', name: 'Sand / Cream Liner', hex: '#D8BA97' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    fitNote: 'Dual athletic fit · Relaxed 5" outer shell, locked-in 7" inner liner',
    fabricType: 'Shell: 90% Woven Nylon · Liner: 78% Cool-Mesh Spandex',
    fabricWeight: '195 GSM · Breathable 2-in-1',
    features: [
      'Pin-dot perforated compression liner keeps legs cool on deep squat days',
      'Hidden inner-thigh sleeve secures your phone without bouncing',
      'Split outer hem grants unrestricted mobility for lunges and box jumps',
      'Lightweight stretch-woven shell sheds moisture fast between sets',
      'Internal braided drawcord locks waist fit cleanly under heavy loads',
    ],
    accentBg: 'bg-sage-pop',
    accentText: 'text-espresso-ink',
  },

  // ---- 6 CURATED PINTEREST EDITORIAL PHOTOS (replacing previous AI-generated set) ----
  {
    id: 'pin-olive-lunge',
    code: 'TAG 01',
    name: 'Forest Olive Lunge Kit',
    tagline: 'Deep forest-olive sleeveless tank paired with matching dual-layer compression shorts.',
    category: 'Men',
    collections: ['men', 'compression', 'track'],
    image: LOOK_IMAGES.oliveLunge,
    imageAlt: 'Male athlete lunging in a dark forest-olive sleeveless tank, matching dual-layer olive shorts, white crew socks, and olive trail sneakers',
    objectPosition: 'center 16%',
    sourceGroup: 'collage',
    hotspot: {
      x: 20,
      y: 19,
      label: 'Olive Lunge Kit',
      objectPosition: 'center 16%',
    },
    colorLabel: 'Forest Olive',
    colorways: [
      { id: 'forest-olive', name: 'Forest Olive', hex: '#2F3D29' },
      { id: 'obsidian', name: 'Obsidian Black', hex: '#1B1D1B' },
      { id: 'espresso', name: 'Deep Bark', hex: '#3B2B23' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    fitNote: 'Athletic tapered cut · Deep drop-cut armholes for full upper-body mobility',
    fabricType: '82% Recycled Nylon / 18% Elastane Cool-Woven Stretch',
    fabricWeight: '185 GSM · Sweat-Wicking Dual Knit',
    features: [
      'Matching dual-layer 5" shorts with locked-in compressive inner thigh liner',
      'Dropped racer armholes prevent shoulder pinch during presses and lunges',
      'Laser-bonded flat seams move smoothly under heavy squats and plyometrics',
      'Quick-evaporating forest-olive dye keeps color rich wash after wash',
    ],
    accentBg: 'bg-sage-pop',
    accentText: 'text-espresso-ink',
  },
  {
    id: 'pin-amber-crouch',
    code: 'TAG 02',
    name: 'Amber Horizon Track Kit',
    tagline: 'Bronze-olive perforated mesh singlet over patterned compression shorts lit in amber haze.',
    category: 'Track',
    collections: ['men', 'track', 'compression'],
    image: LOOK_IMAGES.amberCrouch,
    imageAlt: 'Male athlete crouching in sporty sunglasses, bronze-olive perforated mesh singlet, dark patterned compression shorts, and lime-yellow running shoes under glowing amber haze',
    objectPosition: 'center 22%',
    sourceGroup: 'collage',
    hotspot: {
      x: 56,
      y: 13,
      label: 'Amber Horizon Kit',
      objectPosition: 'center 22%',
    },
    colorLabel: 'Bronze Olive & Amber',
    colorways: [
      { id: 'bronze-olive', name: 'Bronze Olive', hex: '#6B562D' },
      { id: 'blaze-orange', name: 'Blaze Orange', hex: '#FF5514' },
      { id: 'lime-volt', name: 'Volt Lime', hex: '#D4E137' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    fitNote: 'Streamlined aero race silhouette · True to size',
    fabricType: '90% Micro-Perforated Mesh Poly / 10% Elastane',
    fabricWeight: '125 GSM · Featherlight Vent Mesh',
    features: [
      'Open-grid shoulder perforation maximizes airflow during tempo sprints',
      'Subtle tonal-print compression shorts grip quads without riding up',
      'Feather-light bonded hem lies flat even when soaked with sweat',
      'Built to pop under golden-hour track sessions and neon street runs',
    ],
    accentBg: 'bg-molten-amber',
    accentText: 'text-espresso-ink',
  },
  {
    id: 'pin-washed-tank',
    code: 'TAG 03',
    name: 'Vintage Wash Iron Tank Kit',
    tagline: 'Acid-washed charcoal graphic muscle tank balanced with crisp side-stripe split shorts.',
    category: 'Men',
    collections: ['men', 'studio'],
    image: LOOK_IMAGES.washedTank,
    imageAlt: 'Athlete standing beside kettlebells wearing a vintage-washed charcoal graphic muscle tank, black athletic shorts, white crew socks, and black trainers',
    objectPosition: 'center 14%',
    sourceGroup: 'collage',
    hotspot: {
      x: 84,
      y: 19,
      label: 'Washed Iron Kit',
      objectPosition: 'center 14%',
    },
    colorLabel: 'Washed Charcoal',
    colorways: [
      { id: 'washed-charcoal', name: 'Washed Charcoal', hex: '#373634' },
      { id: 'plum-fade', name: 'Faded Plum', hex: '#5D3C5C' },
      { id: 'jet-black', name: 'Pitch Black', hex: '#141414' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    fitNote: 'Boxy cutoff muscle fit · Relaxed torso with clean shoulder edge',
    fabricType: '100% Organic Ring-Spun Cotton Jersey (Pigment-Washed)',
    fabricWeight: '260 GSM · Heavy Vintage Drape',
    features: [
      'Garment-dyed enzyme wash delivers instant lived-in softness from day one',
      'Raw-feel high-density rib collar holds its shape across tough iron days',
      'Paired 4-way stretch split shorts include zipped side pocket for keys',
      'Graphic front artwork softens naturally without cracking',
    ],
    accentBg: 'bg-wine-core',
    accentText: 'text-white',
  },
  {
    id: 'pin-burgundy-layer',
    code: 'TAG 04',
    name: 'Burgundy Sky Layered Set',
    tagline: 'Rich mahogany scoop bra layered over an icy sky-blue halter peek with matching shorts.',
    category: 'Women',
    collections: ['women', 'studio', 'compression'],
    image: LOOK_IMAGES.burgundyLayer,
    imageAlt: 'Female athlete wearing a layered deep burgundy sports bra with icy sky-blue inner halter strap peek and matching burgundy shorts',
    objectPosition: 'center 14%',
    sourceGroup: 'collage',
    hotspot: {
      x: 49,
      y: 44,
      label: 'Burgundy Sky Set',
      objectPosition: 'center 14%',
    },
    colorLabel: 'Burgundy & Sky Blue',
    colorways: [
      { id: 'burgundy-sky', name: 'Burgundy / Sky', hex: '#5D231A' },
      { id: 'sky-ice', name: 'Icy Sky Layer', hex: '#B9D6EC' },
      { id: 'espresso', name: 'Deep Espresso', hex: '#2D1A18' },
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    fitNote: 'Sculpted layered support · Twin-bra lock-in without bulk',
    fabricType: '76% Recycled Polyamide / 24% Elastane Double-Matte Interlock',
    fabricWeight: '245 GSM · Soft Sculpted Hold',
    features: [
      'Built-in contrast sky-blue inner halter creates bold layered color depth',
      'Wide stabilized underband resists rolling during inversions and core work',
      'Matching relaxed cotton-blend waist shorts transition effortlessly post-class',
      'Cool smooth matte surface feels silky straight against skin',
    ],
    accentBg: 'bg-crimson-glow',
    accentText: 'text-white',
  },
  {
    id: 'pin-slate-stretch',
    code: 'TAG 05',
    name: 'Slate Flow Stretch Set',
    tagline: 'Cool slate-periwinkle halter bra and full-length sculpting leggings for deep studio flow.',
    category: 'Studio',
    collections: ['women', 'studio'],
    image: LOOK_IMAGES.slateStretch,
    imageAlt: 'Female athlete seated stretching toe-touch wearing a slate-periwinkle halter bra, matching full-length leggings, cream headband, white crew socks, and retro sneakers',
    objectPosition: 'center 20%',
    sourceGroup: 'collage',
    hotspot: {
      x: 37,
      y: 69,
      label: 'Slate Flow Set',
      objectPosition: 'center 20%',
    },
    colorLabel: 'Slate Periwinkle',
    colorways: [
      { id: 'slate-periwinkle', name: 'Slate Periwinkle', hex: '#66718D' },
      { id: 'cream-chalk', name: 'Warm Cream', hex: '#EFEAE0' },
      { id: 'cobalt-pop', name: 'Track Cobalt', hex: '#1857E0' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    fitNote: 'Second-skin high-rise fit · Full 28" inseam for uninterrupted stretch lines',
    fabricType: '78% Brushed Micro-Nylon / 22% Lycra Soft-Touch Knit',
    fabricWeight: '235 GSM · Zero-Seam Flow',
    features: [
      'Pinch-free smooth V-halter flatters shoulders through overhead reaches',
      'High-waisted compression legging stays locked down during deep stretches',
      'Pairs with cream knit headband and chunky crew socks for studio-to-street style',
      'Squat-proof matte interlock with high shape recovery',
    ],
    accentBg: 'bg-track-cobalt',
    accentText: 'text-white',
  },
  {
    id: 'pin-espresso-cobalt',
    code: 'TAG 06',
    name: 'Espresso Cobalt Trim Set',
    tagline: 'Deep espresso square-neck bra popped with electric cobalt trim and high-rise biker shorts.',
    category: 'Compression',
    collections: ['women', 'compression', 'studio'],
    image: LOOK_IMAGES.espressoCobalt,
    imageAlt: 'Female athlete holding a white gym towel in a deep espresso square-neck sports bra with bright cobalt-blue trim peek, espresso biker shorts, grey slouch socks, and white trail sneakers',
    objectPosition: 'center 14%',
    sourceGroup: 'collage',
    hotspot: {
      x: 78,
      y: 74,
      label: 'Espresso Cobalt Set',
      objectPosition: 'center 14%',
    },
    colorLabel: 'Espresso & Electric Cobalt',
    colorways: [
      { id: 'espresso-cobalt', name: 'Espresso / Cobalt', hex: '#3A2622' },
      { id: 'electric-cobalt', name: 'Electric Cobalt', hex: '#1C64C4' },
      { id: 'sunset-coral', name: 'Sunset Coral', hex: '#FF4F5E' },
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    fitNote: 'Structured square-neck hold · Contoured 5" biker short length',
    fabricType: '75% Nylon 6,6 / 25% Spandex Dense Sculpt Knit',
    fabricWeight: '260 GSM · Opaque Contrast Trim',
    features: [
      'Crisp electric-cobalt layered inner binding adds an unexpected flash of color',
      'Square-cut neckline frames collarbones with medium-high chest support',
      'Double-layer contoured waistband smoothes cleanly without front digging',
      'Wicks fast through steamy circuits and holds crisp edges after washing',
    ],
    accentBg: 'bg-blaze-orange',
    accentText: 'text-white',
  },
];

export const INITIAL_INQUIRY_ITEMS: InquiryItem[] = [
  {
    key: 'trackside-glow-set::Butter Yellow::S',
    outfitId: 'trackside-glow-set',
    name: 'Trackside Glow Halter Set',
    tagline: 'Bright butter-yellow built for sunlit intervals and bold track energy.',
    image: LOOK_IMAGES.sunTrack,
    objectPosition: 'center 22%',
    selectedColor: 'Butter Yellow',
    selectedColorHex: '#FBE473',
    selectedSize: 'S',
    availableSizes: ['XS', 'S', 'M', 'L', 'XL'],
    fabricType: '76% Recycled Polyamide / 24% Elastane Brushed Jersey',
  },
];

export const PRODUCTS: Product[] = OUTFIT_LOOKS.slice(0, 6).map((look, idx) => ({
  id: look.id,
  slug: look.id,
  sku: `PRZ-0${idx + 1}`,
  name: look.name,
  subtitle: `${look.category} · ${look.colorLabel}`,
  category:
    look.category === 'Compression'
      ? 'compression'
      : look.category === 'Track'
        ? 'shorts'
        : look.category === 'Men'
          ? 'tops'
          : 'compression',
  categoryLabel: look.category,
  collections: look.collections,
  catalogueBadge: look.category,
  catalogueBadgeVariant:
    idx % 4 === 0
      ? 'amber'
      : idx % 4 === 1
        ? 'forest'
        : idx % 4 === 2
          ? 'blush'
          : 'lime',
  sizeSummary: look.sizes.join(' · '),
  price: 0,
  image: look.image,
  gallery: [
    { src: look.image, alt: look.imageAlt },
    { src: LOOK_IMAGES.burgundyLayer, alt: 'Burgundy Sky Layered Set highlight' },
    { src: LOOK_IMAGES.amberCrouch, alt: 'Amber Horizon Track Kit highlight' },
  ],
  imageAlt: look.imageAlt,
  fallbackType: 'apparel',
  badge: look.code,
  badgeVariant: idx === 0 ? 'amber' : idx === 4 ? 'forest' : 'light',
  dropTag: 'Drop 01',
  fit: look.fitNote,
  fabric: `${look.fabricType} (${look.fabricWeight})`,
  description: look.tagline,
  details: look.features,
  care: [
    'Machine wash cold inside out with similar colors',
    'Avoid fabric softeners to preserve stretch snap',
    'Hang or lay flat to dry away from harsh heat',
  ],
  sizes: look.sizes,
  colorways: look.colorways,
  inStock: true,
}));

export const FEATURED_DROPS: FeaturedDrop[] = [
  {
    id: 'drop-compression',
    label: 'Compression Fit',
    labelStyle: 'amber',
    title: 'Ringside & Studio Hold',
    subtitle: 'Sculpted sets with zero-roll bands',
    filter: 'compression',
  },
  {
    id: 'drop-track',
    label: 'Track Series',
    labelStyle: 'forest',
    title: 'Bright Sun & Night Sprint',
    subtitle: 'Butter yellow halters & midnight aero kits',
    filter: 'shorts',
  },
  {
    id: 'drop-studio',
    label: 'Studio Off-Duty',
    labelStyle: 'blush',
    title: 'Heavyweight Recovery Fits',
    subtitle: 'Boxy cream sets & layered trainers',
    filter: 'tops',
  },
];

export const SAMPLE_ORDERS: OrderRecord[] = [
  {
    id: 'PRZ-2026-8419',
    createdAt: '2026-12-19T11:04:00Z',
    status: 'In Transit',
    paymentMethod: 'inquiry',
    customerName: 'Aarav Mehta',
    phone: '+1 (555) 234-8910',
    email: 'aarav@example.com',
    address: '412 Mercer St, Apt 4B',
    city: 'New York',
    postalCode: '10013',
    items: [
      {
        key: 'trackside-glow-set::Butter Yellow::S',
        productId: 'trackside-glow-set',
        name: 'Trackside Glow Halter Set',
        subtitle: 'Track · Butter Yellow',
        price: 0,
        image: LOOK_IMAGES.sunTrack,
        fallbackType: 'apparel',
        size: 'S',
        colorway: 'Butter Yellow',
        quantity: 1,
      },
    ],
    subtotal: 0,
    discount: 0,
    shipping: 0,
    total: 0,
    estimatedDelivery: 'Arriving Tomorrow',
  },
];

export const SIZE_CHART_CM = [
  { size: 'XS', chest: '81–86', waist: '63–68', hip: '86–91', length: '66' },
  { size: 'S', chest: '87–92', waist: '69–74', hip: '92–97', length: '68' },
  { size: 'M', chest: '93–99', waist: '75–81', hip: '98–104', length: '70' },
  { size: 'L', chest: '100–107', waist: '82–89', hip: '105–112', length: '72' },
  { size: 'XL', chest: '108–116', waist: '90–98', hip: '113–120', length: '74' },
];

export const SIZE_CHART_IN = [
  { size: 'XS', chest: '32–34', waist: '25–27', hip: '34–36', length: '26.0' },
  { size: 'S', chest: '34–36', waist: '27–29', hip: '36–38', length: '26.8' },
  { size: 'M', chest: '37–39', waist: '29.5–32', hip: '38.5–41', length: '27.6' },
  { size: 'L', chest: '39.5–42', waist: '32–35', hip: '41.5–44', length: '28.3' },
  { size: 'XL', chest: '42.5–45.5', waist: '35.5–38.5', hip: '44.5–47', length: '29.1' },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Orders',
    question: 'Is there an online payment gateway on this site?',
    answer:
      'Nope! We keep things personal. Tap any outfit to explore its color, size, fabric, and features, save your favorites to your Inquiry List, and send us a quick inquiry. Our studio replies directly with availability, sizing confirmation, and custom options.',
  },
  {
    id: 'faq-2',
    category: 'Sizing',
    question: 'How do Prioritize compression sets fit compared to regular gym wear?',
    answer:
      "Our compression tops and sets are tailored for a locked-in second-skin fit across the chest and waist. If you're between sizes or prefer a looser feel, size up one size.",
  },
  {
    id: 'faq-3',
    category: 'Orders',
    question: 'Can I inquire directly through WhatsApp or Instagram DM?',
    answer:
      'Yes! Once you add looks to your Inquiry List and fill out the Inquiry page, you can send the exact pre-formatted list directly on WhatsApp or Instagram DM in one tap.',
  },
  {
    id: 'faq-4',
    category: 'Returns',
    question: 'What is your size exchange window?',
    answer:
      'You have 14 days from delivery to exchange sizes on unworn pieces with original tags attached.',
  },
];
