<template>
  <AdminLayout area="product">
    <h1 class="title">Products</h1>
    <ButtonGroup :addons="true">
      <BaseButton
        icon-position="left"
        :fa-icon="['fas', 'cart-plus']"
        @click="$router.push({ name: 'ProductAdminAdd' })"
      >
        Produkt hinzufügen
      </BaseButton>
    </ButtonGroup>
    <ProductSelector show="list" :all="true"></ProductSelector>
  </AdminLayout>
</template>

<script lang="ts">
import ProductSelector from '../../components/ProductSelector/ProductSelector.vue';
import AdminLayout from '../../components/AdminLayout.vue';
import BaseButton from '../../composables/elements/BaseButton.vue';
import ButtonGroup from '../../composables/elements/ButtonGroup.vue';
import { useAccountStore } from '../../store/AccountStore';

export default {
  data() {
    return {};
  },
  components: {
    ProductSelector,
    AdminLayout,
    ButtonGroup,
    BaseButton,
  },
  mounted() {
    useAccountStore().selected = [];
  },
};
</script>
