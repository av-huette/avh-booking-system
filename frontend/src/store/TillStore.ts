import { defineStore } from 'pinia';
import { type Location } from '../composables/location';
import { useLocationStore } from './LocationStore';

// The configuration of this till, stored only in this browser.
// The till's name is also its WebSocket client ID.
export const useTillStore = defineStore('till', {
  state: () => {
    return {
      tillName: '',
      locationId: null as number | null,
    };
  },
  getters: {
    needsSetup(): boolean {
      return !this.hasTillName || !this.hasLocation;
    },
    hasLocation(): boolean {
      return this.locationId != null;
    },
    currentLocation(): Location | undefined {
      return this.locationId == null ? undefined : useLocationStore().byId(this.locationId);
    },
    // Card reader of the location of this till (used for card payments)
    currentCardReaderId(): string | undefined {
      return this.currentLocation?.stripeReaderId || undefined;
    },
    hasTillName(): boolean {
      return this.tillName != '';
    },
  },
  persist: {
    storage: localStorage,
  },
});
