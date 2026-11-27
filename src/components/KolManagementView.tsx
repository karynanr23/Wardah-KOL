import { useMemo, useState } from 'react';
import { Bookmark, Search, X } from 'lucide-react';
import type { KolProfile } from '../data/wardahData';
import { ImageWithFallback } from './ImageWithFallback';

interface KolManagementViewProps {
  kols: KolProfile[];
  onToggleBookmark: (kolId: string) => void;
  onSelectKol: (kol: KolProfile) => void;
}

export function KolManagementView({
  kols,
  onToggleBookmark,
  onSelectKol,
}: KolManagementViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [onlySaved, setOnlySaved] = useState(false);

  const filteredKols = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return kols.filter((kol) => {
      if (onlySaved && !kol.bookmarked) return false;
      if (!q) return true;
      return (
        kol.name.toLowerCase().includes(q) ||
        kol.category.toLowerCase().includes(q) ||
        kol.platform.toLowerCase().includes(q)
      );
    });
  }, [kols, searchQuery, onlySaved]);

  const savedCount = kols.filter((k) => k.bookmarked).length;

  return (
    <div className="px-4 pt-3.5 pb-4 flex flex-col">
      {/* Page Title */}
      <div className="flex items-end justify-between gap-2">
        <div>
          <h1 className="font-serif text-[21px] font-bold tracking-[0.02em] text-[#251E28] leading-tight">
            MANAJEMEN KOL
          </h1>
          <p className="mt-0.5 text-[12.5px] text-[#665963]">
            Pilih dan kelola influencer
          </p>
        </div>

        <button
          type="button"
          onClick={() => setOnlySaved((prev) => !prev)}
          aria-pressed={onlySaved}
          className={`min-h-[34px] px-2.5 py-1 rounded-lg text-[11px] font-semibold flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#E04F82] ${
            onlySaved
              ? 'bg-[#FCE7EF] text-[#C83269]'
              : 'bg-white/80 text-[#665963] hover:bg-white'
          }`}
        >
          <Bookmark
            className="w-3.5 h-3.5"
            fill={onlySaved ? '#C83269' : 'none'}
            strokeWidth={2}
          />
          <span className="tabular-nums">Favorit ({savedCount})</span>
        </button>
      </div>

      {/* White Search Bar */}
      <div className="mt-3.5 relative">
        <Search
          className="w-[17px] h-[17px] text-[#9A8B95] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
          strokeWidth={2}
        />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Cari nama atau kategori KOL"
          aria-label="Cari nama atau kategori KOL"
          className="w-full h-[44px] pl-10 pr-10 rounded-xl bg-white text-[13px] text-[#251E28] placeholder:text-[#9A8B95] shadow-[0_3px_12px_rgba(17,148,144,0.06)] border border-white focus:outline-none focus:border-[#D96B96] transition-colors"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            aria-label="Hapus pencarian"
            className="absolute right-1.5 top-1/2 -translate-y-1/2 min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg text-[#8C7B87] hover:text-[#251E28]"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Minimalist Vertical KOL List on Soft Mint Canvas */}
      <div className="mt-3 divide-y divide-[#119490]/12">
        {filteredKols.length > 0 ? (
          filteredKols.map((kol) => (
            <div
              key={kol.id}
              className="py-2.5 flex items-center gap-3 group"
            >
              <button
                type="button"
                onClick={() => onSelectKol(kol)}
                className="flex-1 min-w-0 flex items-center gap-3 text-left py-0.5 rounded-xl hover:bg-white/55 active:bg-white/80 transition-colors px-1 -mx-1 focus-visible:outline-2 focus-visible:outline-[#119490]"
              >
                <div className="w-11 h-11 shrink-0 rounded-full overflow-hidden ring-2 ring-white shadow-xs bg-[#FCE7EF]">
                  <ImageWithFallback
                    src={kol.avatar}
                    alt={kol.name}
                    fallbackText={kol.initials}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-[14px] font-semibold text-[#251E28] leading-snug truncate">
                    {kol.name}
                  </p>
                  <p className="text-[11.5px] text-[#5F525C] leading-snug truncate">
                    {kol.category}
                  </p>
                  <p className="text-[11px] font-medium text-[#119490] leading-snug mt-0.5 truncate">
                    {kol.platform}
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onToggleBookmark(kol.id)}
                aria-label={
                  kol.bookmarked
                    ? `Hapus ${kol.name} dari favorit`
                    : `Simpan ${kol.name} ke favorit`
                }
                aria-pressed={kol.bookmarked}
                className="min-w-[44px] min-h-[44px] -mr-1.5 shrink-0 flex items-center justify-center rounded-full hover:bg-white/70 active:scale-90 transition-all focus-visible:outline-2 focus-visible:outline-[#E04F82]"
              >
                <Bookmark
                  className={`w-[19px] h-[19px] transition-colors ${
                    kol.bookmarked
                      ? 'text-[#E04F82]'
                      : 'text-[#8E7E89] hover:text-[#E04F82]'
                  }`}
                  fill={kol.bookmarked ? '#E04F82' : 'none'}
                  strokeWidth={1.9}
                />
              </button>
            </div>
          ))
        ) : (
          <div className="py-10 text-center">
            <p className="text-[13.5px] font-semibold text-[#251E28]">
              KOL tidak ditemukan
            </p>
            <p className="mt-1 text-[12px] text-[#665963]">
              Coba kata kunci nama atau kategori lain.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setOnlySaved(false);
              }}
              className="mt-3 px-4 py-2 rounded-xl bg-white text-[12px] font-semibold text-[#119490] shadow-xs hover:bg-[#FCE7EF] hover:text-[#C83269] transition-colors"
            >
              Tampilkan Semua KOL
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
