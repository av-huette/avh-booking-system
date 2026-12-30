<script lang="ts" setup>
import { useAccountStore } from '../../store/AccountStore';
import { type CartItem, aggregateCartItems } from '../../composables/cartItem.ts';
import type { Account } from '../../composables/account.ts';
import CartProduct from './CartProduct.vue';
import { computed } from 'vue';

const account$ = useAccountStore();

const props = defineProps<{
  contents: CartItem[];
  accounts: Account[];
  allowEdit: boolean;
}>();

const rows = computed(() => aggregateCartItems(props.contents, props.accounts));
</script>

<template>
  <p v-if="allowEdit && account$.selected.length == 0">{{ $t('messages.selectAccount') }}</p>
  <div class="cartList" v-if="account$.selected.length != 0 || !allowEdit">
    <div class="table-container">
      <table class="table is-striped">
        <thead>
          <tr>
            <th>{{ $t('quantity') }}</th>
            <th>{{ $t('booking.products') }}</th>
            <th class="has-text-right">{{ $t('transaction.vat') }}</th>
            <th class="has-text-right">{{ $t('transaction.price') }}</th>
            <th class="has-text-right">{{ $t('transaction.amount') }}</th>
          </tr>
        </thead>
        <tbody>
          <CartProduct
            :allowEdit="allowEdit"
            v-for="row in rows"
            :key="row.product.id"
            :content="row"
          />
        </tbody>
      </table>
    </div>
    <div class="dblhr"></div>
  </div>
</template>

<style scoped>
.table-container {
  border-radius: var(--bulma-control-radius);
  margin-bottom: 0.75rem;
  border: 1px solid hsl(var(--bulma-scheme-h), var(--bulma-scheme-s), var(--bulma-border-l));

  .table {
    width: 100%;
    /* background-color: transparent; */
    margin-bottom: 0;
  }
}
.dblhr {
  --_height: 4px;
  height: var(--_height);
  border-top: calc(var(--_height) / 3) solid
    hsl(var(--bulma-text-h), var(--bulma-text-s), var(--bulma-text-strong-l));
  border-bottom: calc(var(--_height) / 3) solid
    hsl(var(--bulma-text-h), var(--bulma-text-s), var(--bulma-text-strong-l));
  margin-bottom: 0.5rem;
}
</style>
