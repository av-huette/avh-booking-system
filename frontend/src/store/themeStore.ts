import { defineStore } from 'pinia';

export const THEMES = [
  { key: 'catppuccin-latte', label: 'Latte' },
  { key: 'catppuccin-frappe', label: 'Frappé' },
  { key: 'catppuccin-macchiato', label: 'Macchiato' },
  { key: 'catppuccin-mocha', label: 'Mocha' },
] as const;

export type ThemeFlavor = (typeof THEMES)[number]['key'];

export const useThemeStore = defineStore('theme', {
  state: () => ({ currentTheme: 'catppuccin-mocha' as ThemeFlavor }),
  getters: {
    isDark(): boolean {
      return this.currentTheme !== 'catppuccin-latte';
    },
    label(): string {
      return THEMES.find((t) => t.key === this.currentTheme)?.label ?? '';
    },
  },
  actions: {
    applyTheme(flavor: ThemeFlavor) {
      this.currentTheme = flavor;
      document.documentElement.setAttribute('data-theme', flavor);
      document.documentElement.setAttribute(
        'data-bulma-theme',
        flavor === 'catppuccin-latte' ? 'light' : 'dark',
      );
    },
    init() {
      if (THEMES.some((t) => t.key === this.currentTheme)) {
        this.applyTheme(this.currentTheme);
        return;
      }
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      this.applyTheme(prefersDark ? 'catppuccin-mocha' : 'catppuccin-latte');
    },
  },
  persist: {
    storage: localStorage,
    pick: ['currentTheme'],
  },
});
