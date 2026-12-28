'use client';
import { useState, useEffect, useCallback } from 'react';

export type Theme = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'w-theme';
const TRANSITION_CLASS = 'theme-tx';
const DARK_QUERY = '(prefers-color-scheme: dark)';

/**
 * The exact logic the inline <script> in layout.tsx runs before first
 * paint. Kept as a string so the two can never drift apart: a stored
 * choice wins, otherwise follow the system setting.
 */
export const THEME_INIT_SCRIPT = `(function(){try{
var s=localStorage.getItem('${THEME_STORAGE_KEY}');
var t=s||(window.matchMedia('${DARK_QUERY}').matches?'dark':'light');
document.documentElement.setAttribute('data-theme',t);
}catch(e){document.documentElement.setAttribute('data-theme','light');}})();`;

function resolve(): Theme {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'light' || stored === 'dark') return stored;
  } catch {
    /* private mode / storage disabled — fall through to the system setting */
  }
  return window.matchMedia(DARK_QUERY).matches ? 'dark' : 'light';
}

function apply(theme: Theme, persist: boolean) {
  const root = document.documentElement;
  root.classList.add(TRANSITION_CLASS);
  root.setAttribute('data-theme', theme);
  if (persist) {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      /* nothing to do — the theme still applies for this visit */
    }
  }
  window.setTimeout(() => root.classList.remove(TRANSITION_CLASS), 300);
}

/**
 * Light / dark theme for the sun button.
 * System setting first, then the visitor's own choice is remembered.
 * No flash on load — the inline script above has already set the
 * attribute before React mounts.
 */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>('light');

  useEffect(() => {
    const initial = resolve();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reading an external store (localStorage + matchMedia), not derivable from props
    setTheme(initial);

    // Keep following the OS until the visitor picks a side themselves.
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(THEME_STORAGE_KEY);
    } catch {
      /* ignore */
    }
    if (stored) return;

    const mq = window.matchMedia(DARK_QUERY);
    const onChange = (e: MediaQueryListEvent) => {
      const next: Theme = e.matches ? 'dark' : 'light';
      apply(next, false);
      setTheme(next);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const toggle = useCallback(() => {
    setTheme((prev) => {
      const next: Theme = prev === 'dark' ? 'light' : 'dark';
      apply(next, true);
      return next;
    });
  }, []);

  return { theme, toggle, isDark: theme === 'dark' };
}
