export type AppTab = 'dashboard' | 'kol' | 'insights';

export interface KolProfile {
  id: string;
  name: string;
  handle: string;
  category: string;
  platform: string;
  followers: string;
  engagementRate: string;
  avgReach: string;
  avatar: string;
  initials: string;
  campaign: string;
  location: string;
  tier: string;
  bookmarked: boolean;
  recentPosts: {
    title: string;
    views: string;
    engagement: string;
  }[];
}

export interface CampaignItem {
  id: string;
  title: string;
  period: string;
  status: 'Berjalan' | 'Persiapan' | 'Selesai';
  productImage: string;
  productLine: string;
  extraKolCount: string;
  totalKols: number;
  targetSales: string;
  achievedSales: string;
  progressPercent: number;
  deliverables: string;
  avatars: string[];
}

export interface EngagementPoint {
  day: string;
  dateLabel: string;
  rate: number;
  reach: string;
  interactions: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  detail: string;
  time: string;
  unread: boolean;
  targetTab: AppTab;
}

export const WARDAH_PRODUCT_IMAGE =
  '/src/assets/images/wardah_glow_product_1795778047120.jpg';

export const INITIAL_KOLS: KolProfile[] = [
  {
    id: 'kol-1',
    name: 'Nadia Larasati',
    handle: '@nadialarasati',
    category: 'Skincare & Hijab Beauty',
    platform: 'Instagram · TikTok',
    followers: '485K',
    engagementRate: '13.4%',
    avgReach: '92.4K',
    avatar: '/src/assets/images/kol_avatar_nadia_1795778048155.jpg',
    initials: 'NL',
    campaign: 'Glow Together with Wardah',
    location: 'Jakarta Selatan',
    tier: 'Macro KOL',
    bookmarked: true,
    recentPosts: [
      { title: 'GRWM Rutinitas Pagi Pakai Serum Wardah', views: '142K', engagement: '14.2%' },
      { title: 'Review Tekstur Glow Day Cream', views: '98K', engagement: '12.6%' },
    ],
  },
  {
    id: 'kol-2',
    name: 'Clara Wijaya',
    handle: '@clarawijayaa',
    category: 'Makeup & Glass Skin',
    platform: 'TikTok · Instagram',
    followers: '312K',
    engagementRate: '12.8%',
    avgReach: '74.1K',
    avatar: '/src/assets/images/kol_avatar_clara_1795778048204.jpg',
    initials: 'CW',
    campaign: 'Glow Together with Wardah',
    location: 'Bandung',
    tier: 'Mid-Tier KOL',
    bookmarked: false,
    recentPosts: [
      { title: 'Soft Coral Daily Makeup Tutorial', views: '118K', engagement: '13.1%' },
      { title: 'Skin Prep Anti Cakey untuk Kulit Lembap', views: '86K', engagement: '11.9%' },
    ],
  },
  {
    id: 'kol-3',
    name: 'Salsabila Putri',
    handle: '@salsaputri.id',
    category: 'Halal Beauty & Lifestyle',
    platform: 'Instagram · YouTube',
    followers: '640K',
    engagementRate: '11.9%',
    avgReach: '115K',
    avatar: '/src/assets/images/kol_avatar_salsabila_1795778049026.jpg',
    initials: 'SP',
    campaign: 'Glow Together with Wardah',
    location: 'Surabaya',
    tier: 'Macro KOL',
    bookmarked: true,
    recentPosts: [
      { title: '7 Hari Tantangan Kulit Cerah Alami', views: '189K', engagement: '12.5%' },
      { title: 'Wardah Skincare Travel Pouch Essentials', views: '104K', engagement: '11.3%' },
    ],
  },
  {
    id: 'kol-4',
    name: 'Alya Kusuma',
    handle: '@alyakusuma',
    category: 'Daily Skincare Routine',
    platform: 'TikTok · Reels',
    followers: '198K',
    engagementRate: '14.1%',
    avgReach: '54.8K',
    avatar: '/src/assets/images/kol_avatar_alya_1795778049501.jpg',
    initials: 'AK',
    campaign: 'Glow Together with Wardah',
    location: 'Yogyakarta',
    tier: 'Mid-Tier KOL',
    bookmarked: false,
    recentPosts: [
      { title: 'Morning Hydration Layering Step-by-Step', views: '76K', engagement: '14.8%' },
      { title: 'Honest Review Setelah 14 Hari Pemakaian', views: '62K', engagement: '13.4%' },
    ],
  },
  {
    id: 'kol-5',
    name: 'Dimas Pratama',
    handle: '@dimaspratama_',
    category: "Men's Grooming & Skincare",
    platform: 'TikTok · Instagram',
    followers: '245K',
    engagementRate: '10.6%',
    avgReach: '61.2K',
    avatar: '/src/assets/images/kol_avatar_dimas_1795778049827.jpg',
    initials: 'DP',
    campaign: 'Glow Together with Wardah',
    location: 'Jakarta Pusat',
    tier: 'Mid-Tier KOL',
    bookmarked: false,
    recentPosts: [
      { title: 'Basic Skincare Cowok Anti Ribet', views: '94K', engagement: '11.0%' },
      { title: 'Serum Ringan yang Cepat Meresap', views: '58K', engagement: '10.2%' },
    ],
  },
  {
    id: 'kol-6',
    name: 'Rania Azzahra',
    handle: '@raniaazzahra',
    category: 'Bridal & Soft Glam',
    platform: 'Instagram · TikTok',
    followers: '410K',
    engagementRate: '12.3%',
    avgReach: '83.5K',
    avatar: '/src/assets/images/kol_avatar_nadia_1795778048155.jpg',
    initials: 'RA',
    campaign: 'Colorfit Velvet Launch',
    location: 'Tangerang Selatan',
    tier: 'Macro KOL',
    bookmarked: true,
    recentPosts: [
      { title: 'Look Kondangan Elegan Bernuansa Dusty Pink', views: '132K', engagement: '12.7%' },
      { title: 'Swatches Lip Cream Tahan Seharian', views: '95K', engagement: '11.8%' },
    ],
  },
  {
    id: 'kol-7',
    name: 'Tiara Maharani',
    handle: '@tiaramaharani',
    category: 'Sensitive Skin Care',
    platform: 'YouTube · Instagram',
    followers: '154K',
    engagementRate: '13.0%',
    avgReach: '42.0K',
    avatar: '/src/assets/images/kol_avatar_clara_1795778048204.jpg',
    initials: 'TM',
    campaign: 'Barrier Repair Series',
    location: 'Medan',
    tier: 'Micro-Mid KOL',
    bookmarked: false,
    recentPosts: [
      { title: 'Panduan Tenangkan Skin Barrier Kemerahan', views: '68K', engagement: '13.5%' },
      { title: 'Cek Kandungan Serum Gentle Wardah', views: '49K', engagement: '12.4%' },
    ],
  },
];

export const ACTIVE_CAMPAIGNS: CampaignItem[] = [
  {
    id: 'camp-1',
    title: 'Glow Together with Wardah',
    period: '12 Nov – 12 Des 2026',
    status: 'Berjalan',
    productImage: WARDAH_PRODUCT_IMAGE,
    productLine: 'Radiance Serum & Glow Day Cream',
    extraKolCount: '+2 KOL',
    totalKols: 5,
    targetSales: 'Rp 2,5M',
    achievedSales: 'Rp 2,2M',
    progressPercent: 88,
    deliverables: '18/20 Konten Terbit',
    avatars: [
      '/src/assets/images/kol_avatar_nadia_1795778048155.jpg',
      '/src/assets/images/kol_avatar_clara_1795778048204.jpg',
      '/src/assets/images/kol_avatar_salsabila_1795778049026.jpg',
    ],
  },
  {
    id: 'camp-2',
    title: 'Colorfit Soft Matte Holiday',
    period: '01 Des – 31 Des 2026',
    status: 'Persiapan',
    productImage: WARDAH_PRODUCT_IMAGE,
    productLine: 'Colorfit Velvet Lip & Cushion',
    extraKolCount: '+4 KOL',
    totalKols: 7,
    targetSales: 'Rp 1,8M',
    achievedSales: 'Rp 0,4M',
    progressPercent: 22,
    deliverables: '4/14 Brief Disetujui',
    avatars: [
      '/src/assets/images/kol_avatar_alya_1795778049501.jpg',
      '/src/assets/images/kol_avatar_dimas_1795778049827.jpg',
      '/src/assets/images/kol_avatar_nadia_1795778048155.jpg',
    ],
  },
];

export const SALES_SPARKLINE = [
  { label: 'M1', value: 1.15 },
  { label: 'M2', value: 1.38 },
  { label: 'M3', value: 1.32 },
  { label: 'M4', value: 1.65 },
  { label: 'M5', value: 1.84 },
  { label: 'M6', value: 1.96 },
  { label: 'M7', value: 2.2 },
];

export const SALES_BREAKDOWN = [
  { channel: 'TikTok Shop & Affiliate KOL', amount: 'Rp 1,12M', share: '51%', growth: '+14.2%' },
  { channel: 'Instagram Reels Conversion', amount: 'Rp 640Jt', share: '29%', growth: '+9.6%' },
  { channel: 'Official Store & Promo Bundle', amount: 'Rp 440Jt', share: '20%', growth: '+6.1%' },
];

export const INSIGHTS_KPI = [
  {
    id: 'followers',
    label: 'Followers',
    value: '12.2K',
    growth: '+5.3% this week',
  },
  {
    id: 'engagement',
    label: 'Engagement',
    value: '12.1%',
    growth: '+8.2% this week',
  },
  {
    id: 'reach',
    label: 'Total Reach',
    value: '23.5K',
    growth: '+10% this week',
  },
  {
    id: 'impressions',
    label: 'Impressions',
    value: '60.0K',
    growth: '+7.5% this week',
  },
];

export const ENGAGEMENT_SERIES: EngagementPoint[] = [
  { day: 'Sen', dateLabel: '21 Nov', rate: 6.4, reach: '2.8K', interactions: '310' },
  { day: 'Sel', dateLabel: '22 Nov', rate: 7.8, reach: '3.2K', interactions: '420' },
  { day: 'Rab', dateLabel: '23 Nov', rate: 7.1, reach: '3.0K', interactions: '385' },
  { day: 'Kam', dateLabel: '24 Nov', rate: 9.6, reach: '3.9K', interactions: '560' },
  { day: 'Jum', dateLabel: '25 Nov', rate: 8.9, reach: '3.5K', interactions: '495' },
  { day: 'Sab', dateLabel: '26 Nov', rate: 11.4, reach: '4.6K', interactions: '710' },
  { day: 'Min', dateLabel: '27 Nov', rate: 12.1, reach: '5.1K', interactions: '842' },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Konten Baru Dipublikasikan',
    detail: 'Nadia Larasati mengunggah Reels kampanye Glow Together with Wardah.',
    time: '12 mnt lalu',
    unread: true,
    targetTab: 'insights',
  },
  {
    id: 'notif-2',
    title: 'Pencapaian Penjualan Mingguan',
    detail: 'Total penjualan konversi KOL mencapai Rp 2,2M (+11.8% dibanding pekan lalu).',
    time: '1 jam lalu',
    unread: true,
    targetTab: 'dashboard',
  },
  {
    id: 'notif-3',
    title: 'Konfirmasi KOL Baru',
    detail: 'Alya Kusuma menyetujui brief konten untuk periode 12 Nov – 12 Des 2026.',
    time: '3 jam lalu',
    unread: false,
    targetTab: 'kol',
  },
];
