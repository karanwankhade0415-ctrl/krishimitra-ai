"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  BookOpen,
  Bot,
  CalendarDays,
  Camera,
  CloudSun,
  Coins,
  Droplets,
  FlaskConical,
  Globe,
  Landmark,
  LayoutDashboard,
  LogOut,
  MapPin,
  Menu,
  Moon,
  Sprout,
  Store,
  Sun,
  Tractor,
  User,
  X,
} from "lucide-react";
import { useApp } from "@/components/providers/app-providers";
import { useFarmData } from "@/components/providers/farm-data-provider";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { t, language, toggleLanguage, theme, toggleTheme, pick } = useApp();
  const {
    isDemoMode,
    profile,
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    signOutUser,
  } = useFarmData();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const unreadCount = notifications.filter((n) => !n.is_read).length;

  const navGroups = [
    {
      label: pick("Overview", "मुख्य"),
      items: [
        { href: "/dashboard", label: t.nav.dashboard, icon: LayoutDashboard },
        { href: "/my-farm", label: t.nav.myFarm, icon: Tractor },
      ],
    },
    {
      label: pick("AI Advisory", "AI सलाह"),
      items: [
        { href: "/assistant", label: t.nav.assistant, icon: Bot },
        { href: "/disease-detection", label: t.nav.diseaseDetection, icon: Camera },
        { href: "/crop-recommendation", label: t.nav.cropRecommendation, icon: Sprout },
        { href: "/fertilizer-advisor", label: t.nav.fertilizerAdvisor, icon: FlaskConical },
      ],
    },
    {
      label: pick("Live Intelligence", "लाइव जानकारी"),
      items: [
        { href: "/weather", label: t.nav.weather, icon: CloudSun },
        { href: "/mandi-prices", label: t.nav.mandiPrices, icon: Store },
        { href: "/schemes", label: t.nav.schemes, icon: Landmark },
        { href: "/irrigation", label: t.nav.irrigation, icon: Droplets },
      ],
    },
    {
      label: pick("Planning & Records", "योजना व रिकॉर्ड"),
      items: [
        { href: "/crop-calendar", label: t.nav.cropCalendar, icon: CalendarDays },
        { href: "/expenses", label: t.nav.expenses, icon: Coins },
        { href: "/knowledge", label: t.nav.knowledge, icon: BookOpen },
        { href: "/profile", label: t.nav.profile, icon: User },
      ],
    },
  ];

  const mobileTabs = [
    { href: "/dashboard", label: pick("Home", "होम"), icon: LayoutDashboard },
    { href: "/assistant", label: pick("AI Chat", "AI चैट"), icon: Bot },
    { href: "/disease-detection", label: pick("Scan", "स्कैन"), icon: Camera },
    { href: "/weather", label: pick("Weather", "मौसम"), icon: CloudSun },
  ];

  return (
    <div className="min-h-screen flex bg-background agri-mesh">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-72 lg:flex-col lg:fixed lg:inset-y-0 border-r border-border/80 bg-card/85 backdrop-blur-xl z-30 no-print">
        <div className="flex h-16 items-center gap-3 px-5 border-b border-border/70">
          <Link href="/dashboard" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-green-700 text-white shadow-sm">
              <Sprout className="h-5 w-5" />
            </span>
            <div className="leading-tight">
              <p className="font-bold text-base tracking-tight">{t.brandName}</p>
              <p className="text-[11px] text-muted-foreground">
                {profile.district}, {profile.state}
              </p>
            </div>
          </Link>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
          {navGroups.map((group) => (
            <div key={group.label} className="space-y-1">
              <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                {group.label}
              </p>
              {group.items.map((item) => {
                const Icon = item.icon;
                const active =
                  pathname === item.href ||
                  pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all",
                      active
                        ? "bg-emerald-600 text-white shadow-sm dark:bg-emerald-500 dark:text-emerald-950"
                        : "text-muted-foreground hover:bg-secondary/80 hover:text-foreground"
                    )}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="p-3 border-t border-border/70 space-y-2">
          <Button
            variant="ghost"
            onClick={signOutUser}
            className="w-full justify-start gap-2.5 text-muted-foreground hover:text-destructive"
          >
            <LogOut className="h-4 w-4" />
            <span>{t.nav.logout}</span>
          </Button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col lg:pl-72 min-w-0">
        {/* Top Utility Header */}
        <header className="sticky top-0 z-30 h-16 border-b border-border/70 bg-background/80 backdrop-blur-xl px-4 sm:px-6 flex items-center justify-between gap-3 no-print">
          <div className="flex items-center gap-2.5 min-w-0">
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5" />
            </Button>

            <div className="hidden sm:flex items-center gap-2 text-xs font-medium bg-secondary/75 px-3 py-1.5 rounded-full border border-border/60">
              <MapPin className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span className="truncate max-w-[200px]">
                {profile.village ? `${profile.village}, ` : ""}
                {profile.district}, {profile.state}
              </span>
            </div>

            {isDemoMode ? (
              <Badge variant="amber" className="shrink-0">
                {t.common.demoBadge}
              </Badge>
            ) : null}
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleLanguage}
              className="gap-1.5"
              aria-label="Switch language"
            >
              <Globe className="h-4 w-4" />
              <span className="hidden sm:inline">
                {language === "en" ? "हिन्दी" : "English"}
              </span>
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </Button>

            {/* Notifications popover */}
            <div className="relative">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setNotifOpen((o) => !o)}
                aria-label="Notifications"
                className="relative"
              >
                <Bell className="h-4 w-4" />
                {unreadCount > 0 ? (
                  <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-amber-500" />
                ) : null}
              </Button>

              {notifOpen ? (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl border bg-card shadow-xl p-4 z-50 space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-bold">{t.common.notifications}</p>
                    <button
                      type="button"
                      onClick={() => markAllNotificationsRead()}
                      className="text-xs font-medium text-emerald-700 dark:text-emerald-400 hover:underline"
                    >
                      {pick("Mark all read", "सभी पढ़ा हुआ मानें")}
                    </button>
                  </div>
                  <div className="max-h-72 overflow-y-auto space-y-2">
                    {notifications.length === 0 ? (
                      <p className="text-xs text-muted-foreground py-4 text-center">
                        {pick("No notifications yet.", "कोई सूचना नहीं है।")}
                      </p>
                    ) : (
                      notifications.slice(0, 8).map((n) => (
                        <div
                          key={n.id}
                          onClick={() => markNotificationRead(n.id)}
                          className={cn(
                            "rounded-xl border p-3 text-xs cursor-pointer transition-colors",
                            n.is_read
                              ? "bg-muted/30 opacity-75"
                              : "bg-emerald-500/8 border-emerald-500/25"
                          )}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-semibold">{n.title}</span>
                            {!n.is_read ? (
                              <span className="h-2 w-2 rounded-full bg-emerald-500 shrink-0" />
                            ) : null}
                          </div>
                          <p className="text-muted-foreground mt-1">
                            {n.message}
                          </p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              ) : null}
            </div>

            <Link href="/profile">
              <Button variant="outline" size="sm" className="gap-2">
                <User className="h-4 w-4" />
                <span className="hidden md:inline max-w-[120px] truncate">
                  {profile.full_name.split(" ")[0]}
                </span>
              </Button>
            </Link>
          </div>
        </header>

        {/* Demo Mode Transparency Strip */}
        {isDemoMode ? (
          <div className="bg-amber-50/90 dark:bg-amber-950/40 border-b border-amber-500/20 px-4 sm:px-6 py-2 text-xs text-amber-900 dark:text-amber-200 flex items-center justify-between gap-2 no-print">
            <span>{t.common.demoBanner}</span>
            <Link
              href="/profile"
              className="font-semibold underline whitespace-nowrap"
            >
              {pick("Setup Status", "सेटअप स्थिति")}
            </Link>
          </div>
        ) : null}

        {/* Page Body */}
        <main className="flex-1 p-4 sm:p-6 pb-24 lg:pb-8 max-w-[1440px] w-full mx-auto">
          {children}
        </main>
      </div>

      {/* Mobile Slide-Over Drawer */}
      {mobileMenuOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative w-72 max-w-[85vw] bg-card h-full flex flex-col border-r shadow-2xl z-10">
            <div className="h-16 px-4 border-b flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sprout className="h-5 w-5 text-emerald-600" />
                <span className="font-bold">{t.brandName}</span>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            <nav className="flex-1 overflow-y-auto p-3 space-y-5">
              {navGroups.map((group) => (
                <div key={group.label} className="space-y-1">
                  <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {group.label}
                  </p>
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const active = pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={cn(
                          "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium",
                          active
                            ? "bg-emerald-600 text-white"
                            : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                        )}
                      >
                        <Icon className="h-4 w-4 shrink-0" />
                        <span>{item.label}</span>
                      </Link>
                    );
                  })}
                </div>
              ))}
            </nav>

            <div className="p-3 border-t">
              <Button
                variant="ghost"
                onClick={signOutUser}
                className="w-full justify-start gap-2 text-destructive"
              >
                <LogOut className="h-4 w-4" />
                <span>{t.nav.logout}</span>
              </Button>
            </div>
          </div>
        </div>
      ) : null}

      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 inset-x-0 z-30 lg:hidden border-t border-border/80 bg-card/95 backdrop-blur-xl flex items-center justify-around h-16 px-2 no-print">
        {mobileTabs.map((tab) => {
          const Icon = tab.icon;
          const active = pathname === tab.href;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={cn(
                "flex flex-col items-center justify-center gap-1 px-3 py-1 rounded-xl text-[11px] font-medium",
                active
                  ? "text-emerald-700 dark:text-emerald-400 font-semibold"
                  : "text-muted-foreground"
              )}
            >
              <Icon className="h-5 w-5" />
              <span>{tab.label}</span>
            </Link>
          );
        })}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          className="flex flex-col items-center justify-center gap-1 px-3 py-1 rounded-xl text-[11px] font-medium text-muted-foreground"
        >
          <Menu className="h-5 w-5" />
          <span>{pick("More", "अधिक")}</span>
        </button>
      </nav>
    </div>
  );
}
