import { Bookmark, CheckCircle2, Download, MapPin, X } from 'lucide-react';
import {
  ACTIVE_CAMPAIGNS,
  SALES_BREAKDOWN,
  type AppTab,
  type CampaignItem,
  type KolProfile,
  type NotificationItem,
} from '../data/wardahData';
import { ImageWithFallback } from './ImageWithFallback';

export type ActiveSheet =
  | { type: 'notifications' }
  | { type: 'sales' }
  | { type: 'campaign'; campaign: CampaignItem }
  | { type: 'report' }
  | { type: 'kol'; kolId: string }
  | null;

interface DetailSheetsProps {
  sheet: ActiveSheet;
  kols: KolProfile[];
  notifications: NotificationItem[];
  onClose: () => void;
  onMarkAllRead: () => void;
  onNavigateFromNotif: (tab: AppTab, notifId: string) => void;
  onToggleBookmark: (kolId: string) => void;
}

export function DetailSheets({
  sheet,
  kols,
  notifications,
  onClose,
  onMarkAllRead,
  onNavigateFromNotif,
  onToggleBookmark,
}: DetailSheetsProps) {
  if (!sheet) return null;

  const selectedKol =
    sheet.type === 'kol' ? kols.find((k) => k.id === sheet.kolId) : undefined;

  return (
    <div
      className="absolute inset-0 z-40 flex flex-col justify-end bg-[#251E28]/40 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-t-[26px] px-4 pt-2.5 pb-5 max-h-[82%] overflow-y-auto shadow-[0_-10px_30px_rgba(37,30,40,0.16)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drag Handle & Close */}
        <div className="flex items-center justify-between mb-2">
          <div className="w-9" aria-hidden="true" />
          <div className="w-10 h-1 rounded-full bg-[#E3D8DF]" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="min-w-[36px] min-h-[36px] -mr-1 flex items-center justify-center rounded-full text-[#6E5E68] hover:bg-[#FCE7EF]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Notifications Sheet */}
        {sheet.type === 'notifications' && (
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-serif text-[18px] font-bold text-[#251E28]">
                Notifikasi
              </h2>
              <button
                type="button"
                onClick={onMarkAllRead}
                className="text-[11.5px] font-semibold text-[#119490] hover:underline"
              >
                Tandai terbaca
              </button>
            </div>
            <div className="divide-y divide-[#F3EAEE]">
              {notifications.map((notif) => (
                <button
                  key={notif.id}
                  type="button"
                  onClick={() =>
                    onNavigateFromNotif(notif.targetTab, notif.id)
                  }
                  className="w-full text-left py-3 flex items-start gap-2.5 hover:bg-[#FAF6F8] rounded-xl px-1.5 -mx-1.5 transition-colors"
                >
                  <div
                    className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${
                      notif.unread ? 'bg-[#E04F82]' : 'bg-[#D8CDD3]'
                    }`}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[13px] font-semibold text-[#251E28] truncate">
                        {notif.title}
                      </p>
                      <span className="text-[10.5px] text-[#8D7D87] shrink-0 tabular-nums">
                        {notif.time}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[12px] text-[#665963] leading-snug">
                      {notif.detail}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Sales Detail Sheet */}
        {sheet.type === 'sales' && (
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#119490]">
              Ringkasan Konversi KOL
            </p>
            <h2 className="mt-0.5 font-serif text-[20px] font-bold text-[#251E28]">
              Detail Penjualan · 2,2M
            </h2>
            <p className="mt-1 text-[12px] text-[#665963]">
              Kontribusi penjualan dari seluruh kampanye aktif periode November 2026.
            </p>

            <div className="mt-3.5 space-y-2.5">
              {SALES_BREAKDOWN.map((row) => (
                <div
                  key={row.channel}
                  className="p-3 rounded-xl bg-[#EAF7F4] flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <p className="text-[12.5px] font-semibold text-[#251E28] truncate">
                      {row.channel}
                    </p>
                    <p className="text-[11px] text-[#5F525C] tabular-nums">
                      Porsi {row.share} · Pertumbuhan {row.growth}
                    </p>
                  </div>
                  <p className="font-serif text-[15px] font-bold text-[#119490] shrink-0 tabular-nums">
                    {row.amount}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Campaign Sheet */}
        {sheet.type === 'campaign' && (
          <div>
            <h2 className="font-serif text-[19px] font-bold text-[#251E28]">
              Daftar Campaign Wardah
            </h2>
            <p className="mt-0.5 text-[12px] text-[#665963]">
              Pantau progres target penjualan dan kelengkapan konten KOL.
            </p>

            <div className="mt-3.5 space-y-3">
              {ACTIVE_CAMPAIGNS.map((camp) => (
                <div
                  key={camp.id}
                  className="p-3.5 rounded-2xl bg-[#FAF6F8] border border-[#F2E5EC]"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-serif text-[15px] font-bold text-[#251E28]">
                        {camp.title}
                      </h3>
                      <p className="text-[11.5px] text-[#6F606A]">
                        {camp.productLine}
                      </p>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded-md text-[10.5px] font-semibold shrink-0 ${
                        camp.status === 'Berjalan'
                          ? 'bg-[#DFF5E7] text-[#1B6E41]'
                          : 'bg-[#FCE7EF] text-[#C83269]'
                      }`}
                    >
                      {camp.status}
                    </span>
                  </div>

                  <div className="mt-3 flex items-center justify-between text-[11.5px] text-[#5B4F58] tabular-nums">
                    <span>{camp.period}</span>
                    <span className="font-semibold text-[#251E28]">
                      {camp.achievedSales} / {camp.targetSales}
                    </span>
                  </div>

                  <div className="mt-1.5 h-2 rounded-full bg-[#EADDE4] overflow-hidden">
                    <div
                      className="h-full rounded-full wardah-gradient"
                      style={{ width: `${camp.progressPercent}%` }}
                    />
                  </div>

                  <div className="mt-2.5 flex items-center justify-between text-[11px] text-[#665963]">
                    <span>{camp.deliverables}</span>
                    <span className="font-semibold text-[#119490]">
                      {camp.totalKols} KOL Terlibat
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Report Sheet */}
        {sheet.type === 'report' && (
          <div>
            <h2 className="font-serif text-[19px] font-bold text-[#251E28]">
              Laporan Performa Mingguan
            </h2>
            <p className="mt-0.5 text-[12px] text-[#665963]">
              Rekapitulasi performa KOL Wardah · 21–27 Nov 2026
            </p>

            <div className="mt-3.5 grid grid-cols-2 gap-2.5">
              <div className="p-3 rounded-xl bg-[#EAF7F4]">
                <p className="text-[11px] text-[#5F525C]">Total Konten</p>
                <p className="mt-1 font-serif text-[20px] font-bold text-[#251E28] tabular-nums">
                  24 Unggahan
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#FCE7EF]">
                <p className="text-[11px] text-[#5F525C]">Rata-rata ER</p>
                <p className="mt-1 font-serif text-[20px] font-bold text-[#C83269] tabular-nums">
                  12,1%
                </p>
              </div>
            </div>

            <div className="mt-3 p-3 rounded-xl border border-[#EFE6EB] space-y-2">
              <div className="flex items-center gap-2 text-[12px] text-[#251E28]">
                <CheckCircle2 className="w-4 h-4 text-[#119490] shrink-0" />
                <span>KOL dengan konversi tertinggi: Nadia Larasati</span>
              </div>
              <div className="flex items-center gap-2 text-[12px] text-[#251E28]">
                <CheckCircle2 className="w-4 h-4 text-[#119490] shrink-0" />
                <span>Produk terlaris: Radiance Serum & Glow Day Cream</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="mt-4 w-full h-11 rounded-xl wardah-gradient text-white text-[13px] font-semibold flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition-transform"
            >
              <Download className="w-4 h-4" />
              <span>Unduh Ringkasan Laporan</span>
            </button>
          </div>
        )}

        {/* KOL Detail Sheet */}
        {sheet.type === 'kol' && selectedKol && (
          <div>
            <div className="flex items-center gap-3.5">
              <div className="w-16 h-16 shrink-0 rounded-full overflow-hidden ring-2 ring-[#FCE7EF]">
                <ImageWithFallback
                  src={selectedKol.avatar}
                  alt={selectedKol.name}
                  fallbackText={selectedKol.initials}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="font-serif text-[18px] font-bold text-[#251E28] truncate">
                  {selectedKol.name}
                </h2>
                <p className="text-[12px] text-[#119490] font-medium">
                  {selectedKol.handle} · {selectedKol.tier}
                </p>
                <p className="mt-0.5 text-[11.5px] text-[#665963] flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  <span>{selectedKol.location}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => onToggleBookmark(selectedKol.id)}
                aria-label="Simpan KOL favorit"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-[#FCE7EF]"
              >
                <Bookmark
                  className="w-5 h-5 text-[#E04F82]"
                  fill={selectedKol.bookmarked ? '#E04F82' : 'none'}
                />
              </button>
            </div>

            <div className="mt-3.5 grid grid-cols-3 gap-2 text-center">
              <div className="p-2.5 rounded-xl bg-[#EAF7F4]">
                <p className="text-[10.5px] text-[#5F525C]">Followers</p>
                <p className="mt-0.5 font-serif text-[16px] font-bold text-[#251E28] tabular-nums">
                  {selectedKol.followers}
                </p>
              </div>
              <div className="p-2.5 rounded-xl bg-[#FCE7EF]">
                <p className="text-[10.5px] text-[#5F525C]">Engagement</p>
                <p className="mt-0.5 font-serif text-[16px] font-bold text-[#C83269] tabular-nums">
                  {selectedKol.engagementRate}
                </p>
              </div>
              <div className="p-2.5 rounded-xl bg-[#F3EEF9]">
                <p className="text-[10.5px] text-[#5F525C]">Avg Reach</p>
                <p className="mt-0.5 font-serif text-[16px] font-bold text-[#6A4CA4] tabular-nums">
                  {selectedKol.avgReach}
                </p>
              </div>
            </div>

            <div className="mt-3.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#7A6B75]">
                Konten Terbaru · {selectedKol.campaign}
              </p>
              <div className="mt-2 space-y-2">
                {selectedKol.recentPosts.map((post) => (
                  <div
                    key={post.title}
                    className="p-2.5 rounded-xl bg-[#FAF6F8] flex items-center justify-between gap-2"
                  >
                    <p className="text-[12px] font-medium text-[#251E28] truncate">
                      {post.title}
                    </p>
                    <span className="text-[11px] font-semibold text-[#119490] shrink-0 tabular-nums">
                      {post.views} · {post.engagement}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
