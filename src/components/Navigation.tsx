'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useDarkMode } from '@/lib/useDarkMode';

const navItems = [
  { href: '/', label: 'Начало', icon: '🏠' },
  { href: '/vocabulary', label: 'Думи', icon: '📚' },
  { href: '/grammar', label: 'Граматика', icon: '📝' },
  { href: '/scenarios', label: 'Диалози', icon: '💬' },
  { href: '/practice', label: 'Практика', icon: '🎯' },
];

const sidebarItems = [
  ...navItems,
  { href: '/verbs', label: 'Глаголи', icon: '🔄' },
  { href: '/reference', label: 'Справочник', icon: '📖' },
];

export default function Navigation() {
  const pathname = usePathname();
  const { dark, toggle } = useDarkMode();

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 bg-white dark:bg-dark-surface border-r border-cream-dark dark:border-dark-card z-40">
        <div className="p-6 border-b border-cream-dark dark:border-dark-card">
          <Link href="/" className="flex items-center gap-3">
            <span className="text-3xl">🇮🇹</span>
            <div>
              <h1 className="font-bold text-lg text-navy dark:text-dark-text">Italiano</h1>
              <p className="text-xs text-gray-500 dark:text-dark-muted">За българи в Италия</p>
            </div>
          </Link>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {sidebarItems.map(item => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  active
                    ? 'bg-terracotta text-white shadow-md'
                    : 'text-navy dark:text-dark-text hover:bg-cream dark:hover:bg-dark-card'
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-cream-dark dark:border-dark-card">
          <button
            onClick={toggle}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-navy dark:text-dark-text hover:bg-cream dark:hover:bg-dark-card w-full transition-all"
          >
            <span className="text-lg">{dark ? '☀️' : '🌙'}</span>
            {dark ? 'Светъл режим' : 'Тъмен режим'}
          </button>
        </div>
      </aside>

      {/* Mobile Bottom Nav */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-dark-surface border-t border-cream-dark dark:border-dark-card z-50 safe-bottom">
        <div className="flex justify-around items-center h-16">
          {navItems.map(item => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex flex-col items-center gap-0.5 py-1 px-3 rounded-lg transition-all ${
                  active
                    ? 'text-terracotta'
                    : 'text-gray-400 dark:text-dark-muted'
                }`}
              >
                <span className="text-xl">{item.icon}</span>
                <span className="text-[10px] font-medium">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Mobile top bar with dark mode toggle */}
      <header className="lg:hidden fixed top-0 left-0 right-0 bg-white dark:bg-dark-surface border-b border-cream-dark dark:border-dark-card z-40 h-14 flex items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl">🇮🇹</span>
          <span className="font-bold text-navy dark:text-dark-text">Italiano</span>
        </Link>
        <div className="flex items-center gap-2">
          <Link href="/verbs" className="p-2 text-lg">🔄</Link>
          <Link href="/reference" className="p-2 text-lg">📖</Link>
          <button onClick={toggle} className="p-2 text-lg">{dark ? '☀️' : '🌙'}</button>
        </div>
      </header>
    </>
  );
}
