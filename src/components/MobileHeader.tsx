import { Bell } from 'lucide-react';

interface MobileHeaderProps {
  align?: 'left' | 'center';
  unreadCount: number;
  onOpenNotifications: () => void;
}

export function MobileHeader({
  align = 'left',
  unreadCount,
  onOpenNotifications,
}: MobileHeaderProps) {
  return (
    <header className="shrink-0 h-[54px] px-4 bg-[#FCE7EF] border-b border-[#F4CFE0]/70 flex items-center justify-between">
      {align === 'center' ? (
        <div className="w-11 shrink-0" aria-hidden="true" />
      ) : null}

      <div
        className={
          align === 'center'
            ? 'flex-1 flex justify-center'
            : 'flex items-center'
        }
      >
        <span className="font-serif italic font-bold text-[24px] leading-none tracking-[-0.02em] text-[#119490] whitespace-nowrap shrink-0 select-none">
          Wardah
        </span>
      </div>

      <button
        type="button"
        onClick={onOpenNotifications}
        aria-label={`Notifikasi${unreadCount > 0 ? `, ${unreadCount} belum dibaca` : ''}`}
        className="relative min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center rounded-full text-[#4D3B47] hover:bg-[#F7D7E5]/60 active:scale-95 transition-all focus-visible:outline-2 focus-visible:outline-[#119490]"
      >
        <Bell className="w-[21px] h-[21px]" strokeWidth={1.9} />
        {unreadCount > 0 && (
          <span className="absolute top-2.5 right-2.5 min-w-[16px] h-[16px] px-1 rounded-full bg-[#E04F82] text-white text-[10px] font-bold leading-[16px] text-center tabular-nums">
            {unreadCount}
          </span>
        )}
      </button>
    </header>
  );
}
