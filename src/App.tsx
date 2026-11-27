import { useState } from 'react';
import { Columns3, Smartphone } from 'lucide-react';
import { BottomNav } from './components/BottomNav';
import { ContentInsightsView } from './components/ContentInsightsView';
import { DashboardView } from './components/DashboardView';
import { DetailSheets, type ActiveSheet } from './components/DetailSheets';
import { KolManagementView } from './components/KolManagementView';
import { MobileHeader } from './components/MobileHeader';
import {
  ACTIVE_CAMPAIGNS,
  INITIAL_KOLS,
  INITIAL_NOTIFICATIONS,
  type AppTab,
  type CampaignItem,
  type KolProfile,
  type NotificationItem,
} from './data/wardahData';

type DesktopViewMode = 'single' | 'trio';

interface PhoneScreenProps {
  tab: AppTab;
  kols: KolProfile[];
  notifications: NotificationItem[];
  activeSheet: ActiveSheet;
  onSelectTab: (tab: AppTab) => void;
  onToggleBookmark: (kolId: string) => void;
  onOpenSheet: (sheet: ActiveSheet) => void;
  onCloseSheet: () => void;
  onMarkAllRead: () => void;
  onNavigateFromNotif: (targetTab: AppTab, notifId: string) => void;
  isStandalone?: boolean;
}

function PhoneScreen({
  tab,
  kols,
  notifications,
  activeSheet,
  onSelectTab,
  onToggleBookmark,
  onOpenSheet,
  onCloseSheet,
  onMarkAllRead,
  onNavigateFromNotif,
  isStandalone = false,
}: PhoneScreenProps) {
  const unreadCount = notifications.filter((n) => n.unread).length;
  const headerAlign = tab === 'dashboard' ? 'left' : 'center';

  return (
    <div
      className={`relative flex flex-col bg-[#EAF7F4] overflow-hidden ${
        isStandalone
          ? 'w-full h-dvh md:w-[380px] md:h-[min(812px,calc(100dvh-6.25rem))] md:aspect-[9/16] md:rounded-[34px] md:border-[7px] md:border-white md:shadow-[0_24px_60px_rgba(24,90,88,0.14)]'
          : 'w-[344px] xl:w-[366px] h-[min(740px,calc(100dvh-8.5rem))] rounded-[32px] border-[6px] border-white shadow-[0_20px_50px_rgba(24,90,88,0.13)]'
      }`}
    >
      <MobileHeader
        align={headerAlign}
        unreadCount={unreadCount}
        onOpenNotifications={() => onOpenSheet({ type: 'notifications' })}
      />

      <main className="flex-1 overflow-y-auto no-scrollbar">
        {tab === 'dashboard' && (
          <DashboardView
            onNavigateTab={onSelectTab}
            onOpenSalesDetail={() => onOpenSheet({ type: 'sales' })}
            onOpenCampaign={(campaign?: CampaignItem) =>
              onOpenSheet({
                type: 'campaign',
                campaign: campaign ?? ACTIVE_CAMPAIGNS[0],
              })
            }
            onOpenReport={() => onOpenSheet({ type: 'report' })}
          />
        )}

        {tab === 'kol' && (
          <KolManagementView
            kols={kols}
            onToggleBookmark={onToggleBookmark}
            onSelectKol={(kol) => onOpenSheet({ type: 'kol', kolId: kol.id })}
          />
        )}

        {tab === 'insights' && <ContentInsightsView />}
      </main>

      <BottomNav activeTab={tab} onSelectTab={onSelectTab} />

      <DetailSheets
        sheet={activeSheet}
        kols={kols}
        notifications={notifications}
        onClose={onCloseSheet}
        onMarkAllRead={onMarkAllRead}
        onNavigateFromNotif={onNavigateFromNotif}
        onToggleBookmark={onToggleBookmark}
      />
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('dashboard');
  const [desktopMode, setDesktopMode] = useState<DesktopViewMode>('single');
  const [kols, setKols] = useState<KolProfile[]>(INITIAL_KOLS);
  const [notifications, setNotifications] =
    useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);

  // Separate sheet targets so trio view opens the sheet on the relevant screen
  const [singleSheet, setSingleSheet] = useState<ActiveSheet>(null);
  const [trioSheet, setTrioSheet] = useState<{
    screen: AppTab;
    sheet: ActiveSheet;
  } | null>(null);

  const handleToggleBookmark = (kolId: string) => {
    setKols((prev) =>
      prev.map((k) =>
        k.id === kolId ? { ...k, bookmarked: !k.bookmarked } : k
      )
    );
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const handleNavigateFromNotif = (targetTab: AppTab, notifId: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === notifId ? { ...n, unread: false } : n))
    );
    setSingleSheet(null);
    setTrioSheet(null);
    setActiveTab(targetTab);
  };

  return (
    <div className="min-h-dvh w-full bg-[#DFF2ED] flex flex-col">
      {/* Clean Studio Control Bar (Desktop/Tablet only) */}
      <div className="hidden md:flex items-center justify-between px-6 py-3 bg-white/75 backdrop-blur-md border-b border-[#119490]/10">
        <div className="flex items-center gap-3">
          <span className="font-serif italic font-bold text-[20px] text-[#119490]">
            Wardah
          </span>
          <span className="text-[#D4C4CE]" aria-hidden="true">
            /
          </span>
          <span className="text-[13px] font-semibold text-[#3B303A]">
            Wardah KOL Management
          </span>
        </div>

        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#EAF7F4] border border-[#119490]/12">
          <button
            type="button"
            onClick={() => setDesktopMode('single')}
            className={`px-3 py-1.5 rounded-lg text-[12px] font-semibold flex items-center gap-1.5 transition-all whitespace-nowrap ${
              desktopMode === 'single'
                ? 'bg-white text-[#C83269] shadow-xs'
                : 'text-[#5B4F58] hover:text-[#251E28]'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Mode Interaktif (9:16)</span>
          </button>

          <button
            type="button"
            onClick={() => setDesktopMode('trio')}
            className={`hidden lg:flex px-3 py-1.5 rounded-lg text-[12px] font-semibold items-center gap-1.5 transition-all whitespace-nowrap ${
              desktopMode === 'trio'
                ? 'bg-white text-[#C83269] shadow-xs'
                : 'text-[#5B4F58] hover:text-[#251E28]'
            }`}
          >
            <Columns3 className="w-3.5 h-3.5" />
            <span>Tampilan 3 Halaman</span>
          </button>
        </div>
      </div>

      {/* Main Stage */}
      <div className="flex-1 flex items-center justify-center md:px-6 md:py-4">
        {/* Mobile Viewport (Always Single Native App) & Desktop Single Mode */}
        <div
          className={
            desktopMode === 'trio' ? 'lg:hidden w-full flex justify-center' : 'w-full flex justify-center'
          }
        >
          <PhoneScreen
            tab={activeTab}
            kols={kols}
            notifications={notifications}
            activeSheet={singleSheet}
            onSelectTab={setActiveTab}
            onToggleBookmark={handleToggleBookmark}
            onOpenSheet={setSingleSheet}
            onCloseSheet={() => setSingleSheet(null)}
            onMarkAllRead={handleMarkAllRead}
            onNavigateFromNotif={handleNavigateFromNotif}
            isStandalone
          />
        </div>

        {/* Desktop Trio Preview Mode: All 3 9:16 Screens Side by Side */}
        {desktopMode === 'trio' && (
          <div className="hidden lg:flex items-start justify-center gap-6 xl:gap-8">
            {(
              [
                { tab: 'dashboard' as const, label: '1. Dashboard (Beranda)' },
                { tab: 'kol' as const, label: '2. Manajemen KOL' },
                { tab: 'insights' as const, label: '3. Content Insights' },
              ] as const
            ).map((screen) => (
              <div key={screen.tab} className="flex flex-col items-center">
                <span className="mb-2 text-[12px] font-semibold text-[#4B3F49]">
                  {screen.label}
                </span>
                <PhoneScreen
                  tab={screen.tab}
                  kols={kols}
                  notifications={notifications}
                  activeSheet={
                    trioSheet?.screen === screen.tab ? trioSheet.sheet : null
                  }
                  onSelectTab={(nextTab) => {
                    setActiveTab(nextTab);
                    setDesktopMode('single');
                  }}
                  onToggleBookmark={handleToggleBookmark}
                  onOpenSheet={(sheet) =>
                    setTrioSheet({ screen: screen.tab, sheet })
                  }
                  onCloseSheet={() => setTrioSheet(null)}
                  onMarkAllRead={handleMarkAllRead}
                  onNavigateFromNotif={handleNavigateFromNotif}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
