// ========================================
// Menu — Utility Functions
// ========================================

export function formatDuration(seconds) {
  if (!seconds || isNaN(seconds)) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function formatNumber(num) {
  if (!num) return '0';
  if (num >= 1_000_000_000) return (num / 1_000_000_000).toFixed(1).replace(/\.0$/, '') + 'B';
  if (num >= 1_000_000) return (num / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M';
  if (num >= 1_000) return (num / 1_000).toFixed(1).replace(/\.0$/, '') + 'K';
  return num.toString();
}

export function formatDate(dateStr) {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

export function formatYear(dateStr) {
  if (!dateStr) return '';
  return new Date(dateStr).getFullYear().toString();
}

export function getTimeOfDay() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 17) return 'Good Afternoon';
  return 'Good Evening';
}

export function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function generateId() {
  return Math.random().toString(36).substring(2, 11);
}

export function getGradientByIndex(index) {
  const gradients = [
    'linear-gradient(135deg, #6c3ce1, #8b5cf6)',
    'linear-gradient(135deg, #ec4899, #8b5cf6)',
    'linear-gradient(135deg, #3b82f6, #8b5cf6)',
    'linear-gradient(135deg, #06b6d4, #3b82f6)',
    'linear-gradient(135deg, #f97316, #ec4899)',
    'linear-gradient(135deg, #10b981, #06b6d4)',
    'linear-gradient(135deg, #eab308, #f97316)',
    'linear-gradient(135deg, #ef4444, #ec4899)',
    'linear-gradient(135deg, #8b5cf6, #06b6d4)',
    'linear-gradient(135deg, #ec4899, #f97316)',
  ];
  return gradients[index % gradients.length];
}

// ---- Artist portrait photos: diverse, performance-style musician shots ----
const artistUnsplashIds = [
  'photo-1511671782779-c97d3d27a1d4', // singer on mic
  'photo-1516450360452-9312f5e86fc7', // performer on stage
  'photo-1508700115892-45ecd05ae2ad', // female vocalist
  'photo-1520523839897-bd0b52f945a0', // guitarist acoustic
  'photo-1522863602463-afebb8886ab2', // band in concert
  'photo-1529156069898-49953e39b3ac', // DJ setup
  'photo-1574169208507-84376144848b', // music artist portrait
  'photo-1506157786151-b8491531f063', // concert stage lights
  'photo-1470225620780-dba8ba36b745', // nightclub performer
  'photo-1514525253161-7a46d19cd819', // singer outdoor
  'photo-1493225457124-a3eb161ffa5f', // musician writing
  'photo-1465847899084-d164df4dedc6', // studio session
  'photo-1459749411175-04bf5292ceea', // DJ night performance
  'photo-1501386761578-eac5c94b800a', // live concert crowd
  'photo-1511671782779-c97d3d27a1d4', // live music performer (Updated from 1517230807585-45112b6eb51c)
  'photo-1525417071002-5ee4e6bb44f7', // performer close-up
  'photo-1504280390367-361c6d9f38f4', // musician on bridge
  'photo-1498038432885-c6f3f1b912ee', // solo performer
  'photo-1518609878373-06d740f60d8b', // recording artist
  'photo-1510915361894-db8b60106cb1', // music producer
  'photo-1563227812-0ea4c22e6cc8', // dramatic performer
  'photo-1614613535308-eb5fbd3d2c17', // electronic artist
  'photo-1524368535928-5b5e00ddc76b', // vinyl/retro artist
  'photo-1516450360452-9312f5e86fc7', // band portrait (Updated from 1441122456239-401ec45db178)
  'photo-1509824227185-9c5a01ceba0d', // Indian musician
  'photo-1508700115892-45ecd05ae2ad', // classical musician (Updated from 1545128485-c400ce7a83f9)
  'photo-1558618666-fcd25c85cd64', // pop singer stage
  'photo-1540039155733-5bb30b53aa14', // drummer
  'photo-1511192336575-5a79af67a629', // brass musician (Updated from 1497985483745-d24a39a0c8b6)
  'photo-1558618666-fcd25c85cd64', // hip-hop artist
  'photo-1568992687947-868a62a9f521', // studio recording
  'photo-1563089145-599997674d42', // urban artist
  'photo-1544005313-94ddf0286df2', // portrait performer
  'photo-1504704911898-68304a7d2807', // neon concert
  'photo-1527525443983-6e60c75fff46', // festival performer
  'photo-1506157786151-b8491531f063', // live music night (Updated from 1473720216838-d3961bfc73b4)
  'photo-1489980557514-251d61e3eeb6', // concert singer
  'photo-1510915228340-29c85a43dcfe', // indie artist
  'photo-1493225457124-a3eb161ffa5f', // classical Indian
  'photo-1534528741775-53994a69daeb', // vibrant portrait
];

// ---- Genre-specific song cover photo pools ----
// Indian (Kannada / Bollywood / Hindi film)
const coversIndian = [
  'photo-1511671782779-c97d3d27a1d4', // Bollywood stage (Updated from 1503808235011-fb9a3f8b44c1)
  'photo-1509824227185-9c5a01ceba0d', // Indian classical musician
  'photo-1524504388940-b1c1722653e1', // colorful Indian festival (Updated from 1542222862-4e51e9f5a5e3)
  'photo-1598518619776-eae3f8a34eac', // Indian dance (Updated from 1519891196082-3d56f9e92e0e)
  'photo-1440404653325-ab127d49abc1', // sitar/classical (Updated from 1571319956094-11b4c1e44b98)
  'photo-1524504388940-b1c1722653e1', // colorful concert India
  'photo-1598518619776-eae3f8a34eac', // Bollywood style
  'photo-1440404653325-ab127d49abc1', // concert crowd colorful
  'photo-1499415479124-43c32433a620', // music event India (Updated from 1516280440614-37939bbacd6a)
  'photo-1499415479124-43c32433a620', // traditional music
  'photo-1514320291840-2e0a9bf2a9ae', // musical silhouette
  'photo-1493225457124-a3eb161ffa5f', // musician
  'photo-1574169208507-84376144848b', // artist
  'photo-1455165814004-1126a7199f9b', // vintage India music
  'photo-1459749411175-04bf5292ceea', // performers
];

// English Pop / Rock / Western
const coversEnglish = [
  'photo-1493225457124-a3eb161ffa5f', // guitarist
  'photo-1511671782779-c97d3d27a1d4', // singer on stage
  'photo-1501386761578-eac5c94b800a', // concert
  'photo-1524368535928-5b5e00ddc76b', // vinyl record
  'photo-1614613535308-eb5fbd3d2c17', // DJ/electronic
  'photo-1459749411175-04bf5292ceea', // night concert
  'photo-1511671782779-c97d3d27a1d4', // live music (Updated from 1516280440614-37939bbacd6a)
  'photo-1470225620780-dba8ba36b745', // festival
  'photo-1526218626217-dc65a29bb444', // singer close-up
  'photo-1511192336575-5a79af67a629', // saxophone
  'photo-1507838153414-b4b713384a76', // piano
  'photo-1462965326201-d02e4f455804', // guitar player
  'photo-1504704911898-68304a7d2807', // neon concert
  'photo-1527525443983-6e60c75fff46', // stage performance
  'photo-1519892300165-cb5542fb47c7', // music vibes
];

// Lo-Fi / Chill / Study
const coversLoFi = [
  'photo-1471478331149-c72f17e33c73', // headphones coffee shop
  'photo-1484755560693-a4074577af3a', // earbuds
  'photo-1505740420928-5e560c06d30e', // headphones pink
  'photo-1487180142328-0c4e37023af5', // music room
  'photo-1470225620780-dba8ba36b745', // chill vibes
  'photo-1519892300165-cb5542fb47c7', // relaxed
  'photo-1505740420928-5e560c06d30e', // lo-fi anime style (Updated from 1542319890-b4a07a3d1a04)
  'photo-1604076984988-37aa21cf30b4', // chill beats
];

// Workout / Energy / Rock
const coversWorkout = [
  'photo-1540039155733-5bb30b53aa14', // drums
  'photo-1508700115892-45ecd05ae2ad', // rock performer
  'photo-1574169208507-84376144848b', // energy artist
  'photo-1522863602463-afebb8886ab2', // band
  'photo-1508700115892-45ecd05ae2ad', // live rock (Updated from 1517230807585-45112b6eb51c)
  'photo-1520523839897-bd0b52f945a0', // guitarist
  'photo-1535401991746-da3d9055713e', // guitar close
  'photo-1529156069898-49953e39b3ac', // performance energy
];

// Jazz / Classical / Devotional
const coversJazz = [
  'photo-1511192336575-5a79af67a629', // saxophone jazz
  'photo-1507838153414-b4b713384a76', // piano keys
  'photo-1511192336575-5a79af67a629', // trumpet (Updated from 1497985483745-d24a39a0c8b6)
  'photo-1519892300165-cb5542fb47c7', // classical
  'photo-1454923634634-bd1614719a7b', // piano concert
  'photo-1545128485-c400ce7a83f9', // classical musician
  'photo-1509824227185-9c5a01ceba0d', // spiritual music
  'photo-1509824227185-9c5a01ceba0d', // devotional (Updated from 1571319956094-11b4c1e44b98)
];

// Trending / Electronic / Afrobeats
const coversTrending = [
  'photo-1614613535308-eb5fbd3d2c17', // DJ colorful
  'photo-1614613535308-eb5fbd3d2c17', // neon electronic (Updated from 1559060017-445fb86cb963)
  'photo-1504704911898-68304a7d2807', // neon concert
  'photo-1470225620780-dba8ba36b745', // festival electronic
  'photo-1519892300165-cb5542fb47c7', // colorful vibes
  'photo-1596422846543-75c6fc197f07', // afrobeats performer
  'photo-1504704911898-68304a7d2807', // trending music (Updated from 1525367384767-b5d3b3c1a3b8)
  'photo-1507838153414-b4b713384a76', // electronic beat
  'photo-1493225457124-a3eb161ffa5f', // trending artist
  'photo-1463453091185-61582044d556', // pop artist
];

// Determine genre pool based on song ID number
function getCoverPool(id) {
  const num = typeof id === 'string' ? (parseInt(id.replace(/\D/g, '')) || 1) : 1;
  // s1-s8: Kannada
  if (num <= 8) return coversIndian;
  // s9-s22: Hindi Bollywood
  if (num <= 22) return coversIndian;
  // s23-s47: English Pop/Rock
  if (num <= 47) return coversEnglish;
  // s48-s61: South Indian (Tamil/Telugu)
  if (num <= 61) return coversIndian;
  // s62-s66: Malayalam
  if (num <= 66) return coversIndian;
  // s67-s77: More Hindi
  if (num <= 77) return coversIndian;
  // s78-s84: More English
  if (num <= 84) return coversEnglish;
  // s85-s87: Lo-Fi
  if (num <= 87) return coversLoFi;
  // s88-s89: Workout
  if (num <= 89) return coversWorkout;
  // s90-s91: Devotional
  if (num <= 91) return coversJazz;
  // s92-s93: Jazz
  if (num <= 93) return coversJazz;
  // s94-s104: Trending
  return coversTrending;
  // Album IDs (alb-XX) and other IDs get default
}

export function getCoverUrl(id, size = 300) {
  const pool = getCoverPool(id);
  const num = typeof id === 'string' ? (parseInt(id.replace(/\D/g, '')) || 1) : 1;
  const photoId = pool[(num - 1) % pool.length];
  return `https://images.unsplash.com/${photoId}?q=80&w=${size}&h=${size}&fit=crop`;
}

export function getArtistImageUrl(id, size = 300) {
  const index = typeof id === 'string' ? (parseInt(id.replace(/\D/g, '')) || 1) - 1 : 0;
  const photoId = artistUnsplashIds[index % artistUnsplashIds.length];
  return `https://images.unsplash.com/${photoId}?q=80&w=${size}&h=${size}&fit=crop`;
}
