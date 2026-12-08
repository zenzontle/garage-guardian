'use client';

import { useTranslations } from 'next-intl';
import { CalendarDays, Menu } from 'lucide-react';
import { LocaleSelector } from '../i18n/locale-selector';
import { useDisplay } from '@/i18n/use-display';
import { todayISO } from '@/lib/utils/today-iso';
import type { Page } from './garage-navigation';
import { useSyncExternalStore, type RefObject } from 'react';
import { GarageProfile } from './garage-profile';

const subscribeNever = () => () => {};

export function GarageTopbar({
  page,
  loading = false,
  menuOpen,
  menuTrigger,
  onMenuToggle,
}: {
  page: Page;
  /** Hides language and account controls until the garage has loaded. */
  loading?: boolean;
  menuOpen: boolean;
  menuTrigger: RefObject<HTMLButtonElement | null>;
  onMenuToggle: () => void;
}) {
  const t = useTranslations();
  const { displayDate } = useDisplay();
  // The server renders in UTC; the visitor's "today" is only known in the browser.
  const today = useSyncExternalStore(subscribeNever, todayISO, () => null);
  return (
    <header className="topbar">
      <button
        className="mobile-menu icon-button"
        ref={menuTrigger}
        aria-label={t(menuOpen ? 'app.closeMenu' : 'app.openMenu')}
        aria-expanded={menuOpen}
        aria-controls="garage-sidebar"
        onClick={onMenuToggle}
        onKeyDown={(event) => {
          if (menuOpen && event.key === 'Escape') {
            event.preventDefault();
            onMenuToggle();
          }
        }}
        onBlur={(event) => {
          if (menuOpen && !document.getElementById('garage-sidebar')?.contains(event.relatedTarget))
            onMenuToggle();
        }}
      >
        <Menu size={22} aria-hidden="true" />
      </button>
      <span className="breadcrumbs">
        <span className="breadcrumbs-home">{t('app.yourGarage')}</span>
        <span className="breadcrumbs-divider">/</span>{' '}
        <strong>
          {t(
            page === 'notifications'
              ? 'notifications.pageTitle'
              : page === 'account'
                ? 'account.settings'
                : page === 'security'
                  ? 'account.security'
                  : `navigation.${page}`,
          )}
        </strong>
      </span>
      <div className="topbar-right">
        {!loading && <LocaleSelector />}
        <span className="today-pill">
          <CalendarDays size={15} />
          {today && displayDate(today)}
        </span>
        {loading ? <span className="skeleton avatar" aria-hidden="true" /> : <GarageProfile />}
      </div>
    </header>
  );
}
