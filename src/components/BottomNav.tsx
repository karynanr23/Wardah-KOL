import { Home, TrendingUp, Users } from 'lucide-react';
import type { AppTab } from '../data/wardahData';

interface BottomNavProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
}

const NAV_ITEMS: { id: AppTab; label: string; icon: typeof Home }[] = [
  { id: 'dashboard', label: 'Beranda', icon: Home },
  { id: 'kol', label: 'Manajemen KOL', icon: Users },
  { id: 'insights', label: 'Insights', icon: TrendingUp },
];

export function BottomNav({ activeTab, onSelectTab }: BottomNavProps) {
  return (
    <nav
      aria-label="Navigasi utama"
      className="shrink-0 px-4 pb-3 pt-1 bg-transparent"
    >
      <div className="h-[58px] bg-[#FCE7EF] border border-[#F5D2E1] rounded-[28px] shadow-[0_8px_24px_rgba(217,107,150,0.16)] grid grid-cols-3 items-center px-2">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              aria-current={isActive ? 'page' : undefined}
              aria-label={item.label}
              className={`min-h-[44px] flex flex-col items-center justify-center rounded-2xl transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#E04F82] ${
                isActive
                  ? 'text-[#D83E77]'
                  : 'text-[#8C707D] hover:text-[#5B4550]'
              }`}
            >
              <span
                className={`flex items-center justify-center w-11 h-8 rounded-full transition-colors duration-150 ${
                  isActive ? 'bg-[#F8C8DA]' : 'bg-transparent'
                }`}
              >
                <Icon
                  className="w-[21px] h-[21px]"
                  strokeWidth={isActive ? 2.35 : 1.85}
                />
              </span>
              <span
                className={`text-[10px] leading-none mt-0.5 whitespace-nowrap ${
                  isActive ? 'font-bold text-[#C83269]' : 'font-medium'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
