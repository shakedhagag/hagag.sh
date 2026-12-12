import { useSyncExternalStore } from 'react';

const THEME_KEY = 'theme';
const SOUND_KEY = 'sound';
const CHANGE_EVENT = 'preferenceschange';

export const RESTORE_PREFERENCES_BEFORE_PAINT = `try {
  document.documentElement.classList.toggle('dark', localStorage.getItem('${THEME_KEY}') === 'dark');
  if (localStorage.getItem('${SOUND_KEY}') === 'on') document.documentElement.dataset.sound = 'on';
} catch {}`;

function subscribe(update: () => void) {
  window.addEventListener(CHANGE_EVENT, update);
  return () => window.removeEventListener(CHANGE_EVENT, update);
}

function save(key: string, value: string) {
  window.dispatchEvent(new Event(CHANGE_EVENT));
  try {
    localStorage.setItem(key, value);
  } catch {
    // The toggles still work for this visit when storage is disabled.
  }
}

export function isSoundOn() {
  return document.documentElement.dataset.sound === 'on';
}

function isDarkTheme() {
  return document.documentElement.classList.contains('dark');
}

export function useSoundOn() {
  return useSyncExternalStore(subscribe, isSoundOn, () => false);
}

export function useDarkTheme() {
  return useSyncExternalStore(subscribe, isDarkTheme, () => false);
}

export function setSoundOn(on: boolean) {
  const value = on ? 'on' : 'off';
  document.documentElement.dataset.sound = value;
  save(SOUND_KEY, value);
}

export function toggleDarkTheme() {
  const dark = document.documentElement.classList.toggle('dark');
  save(THEME_KEY, dark ? 'dark' : 'light');
}
