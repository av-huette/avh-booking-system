import { defineStore } from 'pinia';
import { type CartItem } from '../composables/cartItem';
import { Product } from '../composables/product';
import { useAccountStore } from './AccountStore';
import type { BookingTotals } from '../composables/booking';
import type { Account } from '../composables/account';
import type { Category } from '../composables/category';

export interface CategoryTotals {
  category: Category | undefined;
  accountCount: number;
  totals: BookingTotals;
}

function calcTotals(contents: CartItem[]): BookingTotals {
  let total = 0;
  let vat = 0;
  contents.forEach((cont) => {
    const subTotal = cont.product.price * cont.quantity;
    const subVat = subTotal - (subTotal / (cont.vatRate + 100)) * 100;
    total += subTotal;
    vat += subVat;
  });
  return [total, vat] as BookingTotals;
}

export const useCartStore = defineStore('cart', {
  state: () => {
    return {
      cartItems: [] as CartItem[],
    };
  },
  getters: {
    totalsForAccount(): (account: Account) => BookingTotals {
      return (account: Account) =>
        calcTotals(this.cartItems.filter((cont) => cont.account.id == account.id));
    },
    // Amount per account (of the first selected account)
    getTotals(): BookingTotals {
      const account$ = useAccountStore();
      if (account$.selected.length == 0) {
        return [0, 0] as BookingTotals;
      }
      return this.totalsForAccount(account$.selected[0]);
    },
    // All accounts of one category have the same cart items, so one account represents the category
    totalsByCategory(): CategoryTotals[] {
      const account$ = useAccountStore();
      const result: CategoryTotals[] = [];
      const seenCategories: (number | undefined)[] = [];
      account$.selected.forEach((acc) => {
        if (seenCategories.includes(acc.category)) {
          return;
        }
        seenCategories.push(acc.category);
        result.push({
          category: acc.getCategory(),
          accountCount: account$.selected.filter((a) => a.category == acc.category).length,
          totals: this.totalsForAccount(acc),
        });
      });
      return result;
    },
    exceedsMaxDebt(): boolean {
      const account$ = useAccountStore();
      if (account$.selected.length > 1) {
        return false;
      }
      return (
        account$.selected[0].balance - this.totalsForAccount(account$.selected[0])[0] <
        account$.selected[0].maxDebt * -1
      );
    },
  },
  actions: {
    addToCart(product: Product, accounts: Account[] = useAccountStore().selected) {
      accounts.forEach((account) => {
        const alreadySelected = this.cartItems.filter(
          (cont) => cont.product.id == product.id && cont.account.id == account.id,
        );
        if (alreadySelected.length > 0) {
          alreadySelected[0].quantity++;
          return;
        }
        const newCartItem = {
          product: product,
          account: account,
          quantity: 1,
          price: product.price,
          vatRate: product.getVat()?.rate,
        } as CartItem;
        this.cartItems.push(newCartItem);
      });
    },
    removeFromCart(product: Product) {
      this.cartItems = this.cartItems.filter((cont) => {
        return cont.product != product;
      });
    },
    setQuantity(product: Product, quantity: number) {
      if (quantity <= 0) {
        this.removeFromCart(product);
        return;
      }
      this.cartItems.forEach((cont) => {
        if (cont.product == product) {
          cont.quantity = quantity;
        }
      });
    },
    changeQuantity(product: Product, delta: number) {
      const current = this.productCartQuantity(product);
      if (current == -1) {
        return;
      }
      this.setQuantity(product, current + delta);
    },
    removeAccount(account: Account) {
      this.cartItems = this.cartItems.filter((cont) => cont.account.id != account.id);
    },
    productCartQuantity(product: Product): number {
      let result = -1;
      this.cartItems.forEach((cont) => {
        if (cont.product != product) {
          return;
        }
        result = cont.quantity;
      });
      return result;
    },
  },
});
