<template>
  <ButtonGroup>
    <BaseButton
      class="is-warning"
      @click="$emit('discardCart')"
      :title="$t('transaction.discardCartTooltip')"
      :fa-icon="['fas', 'trash']"
      icon-position="left"
    >
      {{ $t('transaction.discardCart') }}
    </BaseButton>

    <BaseButton
      v-if="!cart$.exceedsMaxDebt"
      class="is-primary"
      @click="checkoutOrder"
      :title="$t('transaction.bookNowTooltip')"
      :fa-icon="['fas', 'beer']"
      icon-position="right"
    >
      {{ $t('transaction.bookNow') }}
    </BaseButton>

    <BaseButton
      v-if="cart$.exceedsMaxDebt"
      class="is-danger"
      :title="$t('transaction.payNowTooltip')"
      :fa-icon="['fas', 'coins']"
      icon-position="right"
    >
      {{ $t('transaction.payNow') }}
    </BaseButton>
  </ButtonGroup>

  <MessageBox class="is-danger hint" v-if="cart$.exceedsMaxDebt">
    <icon :icon="['fas', 'warning']" />
    {{ $t('transaction.maxDebtExceeded') }} <br />
    <router-link to="/top-up">{{ $t('transaction.topUp') }}</router-link>
    {{ $t('transaction.orPayNow') }}
  </MessageBox>
</template>

<style scoped>
.buttons {
  margin-top: 0.5rem;
  justify-content: space-between;
}
</style>

<script lang="ts">
import { useAccountStore } from '../../store/AccountStore';
import { useCartStore } from '../../store/CartStore';
import BaseButton from '../../composables/elements/BaseButton.vue';
import ButtonGroup from '../../composables/elements/ButtonGroup.vue';
import MessageBox from '../../composables/elements/MessageBox.vue';
import { useBookingStore } from '../../store/BookingStore';

export default {
  data() {
    return {
      account$: useAccountStore(),
      cart$: useCartStore(),
      booking$: useBookingStore(),
    };
  },
  components: {
    BaseButton,
    ButtonGroup,
    MessageBox,
  },
  methods: {
    checkoutOrder() {
      // One booking per account, containing only its own cart items
      this.account$.selected.forEach((account) => {
        const contents = this.cart$.cartItems.filter((cont) => cont.account.id == account.id);
        if (contents.length == 0) {
          return;
        }
        this.booking$.addBooking(contents, account, 0);
      });
      this.$emit('discardCart');
      // ToDo: this
    },
  },
  emits: {
    discardCart: null,
  },
};
</script>
