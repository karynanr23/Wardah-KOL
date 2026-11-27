import { ArrowUpRight, FileText, Megaphone, TrendingUp, Users } from 'lucide-react';
import {
  ACTIVE_CAMPAIGNS,
  SALES_SPARKLINE,
  type AppTab,
  type CampaignItem,
} from '../data/wardahData';
import { ImageWithFallback } from './ImageWithFallback';

interface DashboardViewProps {
  onNavigateTab: (tab: AppTab) => void;
  onOpenSalesDetail: () => void;
  onOpenCampaign: (campaign?: CampaignItem) => void;
  onOpenReport: () => void;
}

export function DashboardView({
  onNavigateTab,
  onOpenSalesDetail,
  onOpenCampaign,
  onOpenReport,
}: DashboardViewProps) {
  const activeCampaign = ACTIVE_CAMPAIGNS[0];

  // Compute SVG sparkline coordinates
  const width = 126;
  const height = 66;
  const padX = 6;
  const padY = 8;
  const values = SALES_SPARKLINE.map((d) => d.value);
  const minVal = Math.min(...values) - 0.15;
  const maxVal = Math.max(...values) + 0.1;

  const points = SALES_SPARKLINE.map((item, idx) => {
    const x = padX + (idx / (SALES_SPARKLINE.length - 1)) * (width - padX * 2);
    const y =
      height -
      padY -
      ((item.value - minVal) / (maxVal - minVal)) * (height - padY * 2);
    return { x, y, ...item };
  });

  const linePath = points
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');
  const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${height} L ${points[0].x.toFixed(1)} ${height} Z`;

  const menuItems = [
    {
      id: 'kol',
      label: 'Kelola KOL',
      icon: Users,
      onClick: () => onNavigateTab('kol'),
    },
    {
      id: 'campaign',
      label: 'Campaign',
      icon: Megaphone,
      onClick: () => onOpenCampaign(activeCampaign),
    },
    {
      id: 'monitoring',
      label: 'Monitoring',
      icon: TrendingUp,
      onClick: () => onNavigateTab('insights'),
    },
    {
      id: 'laporan',
      label: 'Laporan',
      icon: FileText,
      onClick: onOpenReport,
    },
  ];

  return (
    <div className="px-4 pt-3.5 pb-4 space-y-4">
      {/* Greeting Banner */}
      <section
        aria-label="Sapaan pengguna"
        className="wardah-gradient rounded-2xl px-4 py-4 text-white shadow-[0_10px_24px_rgba(184,107,194,0.22)]"
      >
        <h1 className="font-serif text-[20px] font-bold tracking-[0.02em] leading-snug">
          HALO, KARINA!
        </h1>
        <p className="mt-1 text-[12.5px] leading-[1.45] text-white/92 font-normal">
          Kelola seluruh aktivitas KOL dan kampanye Wardah hari ini.
        </p>
      </section>

      {/* Sales Performance Card */}
      <section
        aria-label="Performa penjualan"
        className="bg-white rounded-2xl p-4 shadow-[0_4px_18px_rgba(17,148,144,0.07)] border border-white flex items-center justify-between gap-3"
      >
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-medium text-[#7B6B76] tracking-wide">
            Performa Penjualan
          </p>
          <p className="mt-1 font-serif text-[32px] font-bold leading-none text-[#251E28] tabular-nums">
            2,2M
          </p>
          <p className="mt-1 text-[12px] font-medium text-[#5B4F58]">
            Total Penjualan
          </p>
          <button
            type="button"
            onClick={onOpenSalesDetail}
            className="mt-2.5 inline-flex items-center gap-1 min-h-[32px] px-3 py-1 rounded-lg bg-[#FCE7EF] text-[#C83269] text-[11.5px] font-semibold hover:bg-[#F9D5E4] active:scale-[0.98] transition-all whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#C83269]"
          >
            <span>Lihat Detail</span>
            <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2.2} />
          </button>
        </div>

        {/* Coral-Red Sales Growth Mini Chart */}
        <div className="shrink-0 w-[132px] flex flex-col items-end">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="w-[126px] h-[66px] overflow-visible"
            role="img"
            aria-label="Grafik pertumbuhan penjualan"
          >
            <defs>
              <linearGradient id="salesCoralFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#EF5B67" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#EF5B67" stopOpacity="0.02" />
              </linearGradient>
            </defs>
            <path d={areaPath} fill="url(#salesCoralFill)" />
            <path
              d={linePath}
              fill="none"
              stroke="#EF5B67"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {points.map((pt, i) => (
              <circle
                key={pt.label}
                cx={pt.x}
                cy={pt.y}
                r={i === points.length - 1 ? 3.5 : 2.2}
                fill={i === points.length - 1 ? '#EF5B67' : '#FFFFFF'}
                stroke="#EF5B67"
                strokeWidth="1.8"
              />
            ))}
          </svg>
          <span className="mt-1 text-[10.5px] font-semibold text-[#DE4855] tabular-nums">
            +11,8% minggu ini
          </span>
        </div>
      </section>

      {/* 4 Main Menu Shortcuts */}
      <section aria-label="Menu utama" className="grid grid-cols-4 gap-2.5">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={item.onClick}
              className="bg-white rounded-2xl py-3 px-1.5 shadow-[0_4px_14px_rgba(17,148,144,0.06)] hover:shadow-[0_6px_18px_rgba(17,148,144,0.11)] active:scale-[0.97] transition-all flex flex-col items-center justify-center min-h-[86px] focus-visible:outline-2 focus-visible:outline-[#119490]"
            >
              <span className="w-10 h-10 rounded-xl bg-[#E1F4EF] text-[#119490] flex items-center justify-center">
                <Icon className="w-[19px] h-[19px]" strokeWidth={2} />
              </span>
              <span className="mt-2 text-[11px] font-semibold text-[#332B34] leading-tight text-center whitespace-nowrap">
                {item.label}
              </span>
            </button>
          );
        })}
      </section>

      {/* Active Campaign Section */}
      <section aria-label="Campaign aktif">
        <div className="flex items-center justify-between mb-2">
          <h2 className="font-serif text-[13.5px] font-bold tracking-[0.04em] text-[#2B232D]">
            CAMPAIGN AKTIF
          </h2>
          <button
            type="button"
            onClick={() => onOpenCampaign(activeCampaign)}
            className="text-[11.5px] font-semibold text-[#119490] hover:underline focus-visible:outline-2 focus-visible:outline-[#119490]"
          >
            Semua ({ACTIVE_CAMPAIGNS.length})
          </button>
        </div>

        <button
          type="button"
          onClick={() => onOpenCampaign(activeCampaign)}
          className="w-full text-left bg-white rounded-2xl p-3.5 shadow-[0_4px_18px_rgba(17,148,144,0.07)] hover:shadow-[0_6px_22px_rgba(17,148,144,0.12)] active:scale-[0.99] transition-all flex items-center gap-3.5 focus-visible:outline-2 focus-visible:outline-[#119490]"
        >
          <div className="w-[82px] h-[82px] shrink-0 rounded-xl overflow-hidden bg-[#EAF7F4]">
            <ImageWithFallback
              src={activeCampaign.productImage}
              alt={activeCampaign.title}
              variant="product"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="font-serif text-[15px] font-bold text-[#251E28] leading-snug truncate">
              {activeCampaign.title}
            </h3>
            <p className="mt-0.5 text-[11.5px] text-[#786A74] tabular-nums">
              {activeCampaign.period}
            </p>

            <div className="mt-2.5 flex items-center justify-between gap-2">
              <span className="inline-block px-2.5 py-0.5 rounded-md bg-[#DFF5E7] text-[#1B6E41] text-[11px] font-semibold leading-tight">
                {activeCampaign.status}
              </span>

              <div className="flex items-center">
                <div className="flex -space-x-2">
                  {activeCampaign.avatars.map((avatar, idx) => (
                    <ImageWithFallback
                      key={`${avatar}-${idx}`}
                      src={avatar}
                      alt="Avatar KOL"
                      className="w-6 h-6 rounded-full object-cover ring-2 ring-white"
                    />
                  ))}
                </div>
                <span className="ml-1.5 text-[11px] font-semibold text-[#5B4F58] tabular-nums whitespace-nowrap">
                  {activeCampaign.extraKolCount}
                </span>
              </div>
            </div>
          </div>
        </button>
      </section>
    </div>
  );
}
