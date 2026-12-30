import { defineStore } from 'pinia';
import { Booking } from '../composables/booking';
import type { CartItem } from '../composables/cartItem';
import type { BookingType } from '../composables/booking';
import type { Account } from '../composables/account';
import { useTillStore } from './TillStore';

export const useBookingStore = defineStore('booking', {
  state: () => {
    return {
      bookings: [] as Booking[],
    };
  },
  actions: {
    addBooking(cartItems: CartItem[], account: Account, type: BookingType, reference?: Booking) {
      const timestamp = new Date(Date.now()).toISOString();
      const newBooking = new Booking({
        products: cartItems,
        account: account,
        timestamp: timestamp,
        type: type,
        locationId: useTillStore().currentLocation?.id ?? undefined,
        reference: reference,
      } as Booking);

      this.bookings.push(newBooking);
      console.log(newBooking);
      // ToDo: add listener to store mutations to communicate with websocket
      // Let Websocket send mutations to the accounts, so that these will be patched automatically
    },
  },
});
