<template>
  <AdminLayout area="product">
    <h1 class="title">Product Settings</h1>
    <Buttons :addons="true">
      <Button
        icon-position="left"
        :fa-icon="['fas', 'cart-plus']"
        @click="$router.push({name: 'ProductAdminAdd'})">
        Produkt hinzufügen
      </Button>
    </Buttons>
    <ProductSelector show="list" :all="true"></ProductSelector>
  </AdminLayout>
</template>

<script lang="ts">
import ProductSelector from '../../components/ProductSelector/ProductSelector.vue';
import AdminLayout from '../../components/AdminLayout.vue';
import Button from '../../composables/elements/Button.vue';
import Buttons from '../../composables/elements/Buttons.vue';
import { useAccountStore } from '../../store/AccountStore';

export default {
  data() {
    return {

    }
  },
  components: {
    ProductSelector,
    AdminLayout,
    Buttons,
    Button
  },
  mounted() {
      useAccountStore().selected = [];
  },
}
</script>