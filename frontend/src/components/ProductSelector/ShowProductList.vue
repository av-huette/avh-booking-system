<template>
  <div class="table-container">
    <table class="table is-striped is-hoverable">
      <tbody>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Size</th>
          <th>Unit</th>
          <th>Category</th>
          <th>Group</th>
          <th>Visibility</th>
          <th>Location</th>
          <th>Price</th>
          <th>Vat</th>
          <th v-show="hasEditProductPermission">Actions</th>
        </tr>
        <tr
          :class="product$.selected == product ? 'is-primary' : ''"
          v-for="product in products"
          :key="product.id"
          @click="product$.select(product)"
        >
          <td>{{ product.id }}</td>
          <td>{{ product.name }}</td>
          <td>{{ product.size }}</td>
          <td>{{ product.getUnit()?.name }}</td>
          <td>
            <button
              class="tag"
              :class="{
                'is-skeleton': product.getCategory() == undefined,
                'is-warning': product.getCategory()?.enabled === false,
              }"
            >
              <span class="icon"><icon :icon="product.getCategory()?.icon" /></span>
              <span>{{ product.getCategory()?.name }}</span>
              <span v-if="!product.getCategory()?.enabled" class="icon"
                ><icon :icon="['fas', 'eye-slash']"
              /></span>
            </button>
          </td>
          <td>
            <span class="tag" v-if="product.productGroup != 0">{{ product.getGroup()?.name }}</span>
          </td>
          <td>
            <span
              v-if="visibility$.categoriesOf(product.id!).length == 0"
              class="tag is-warning"
              :title="$t('productFilter.hidden')"
            >
              <span class="icon"><icon :icon="['fas', 'eye-slash']" /></span>
            </span>
            <button
              v-for="categoryId in visibility$.categoriesOf(product.id!)"
              :key="categoryId"
              class="tag"
            >
              <span class="icon"><icon :icon="category$.byId(categoryId)?.icon" /></span>
              <span>{{ category$.byId(categoryId)?.name }}</span>
            </button>
          </td>
          <td>
            <span
              v-for="locationId in visibility$.locationsOf(product.id!)"
              :key="locationId"
              class="tag"
              >{{ location$.byId(locationId)?.name }}</span
            >
          </td>
          <td>{{ $n(product.price / 100, 'currency') }}</td>
          <td>{{ product.getVat()?.rate }}%</td>
          <td v-show="hasEditProductPermission">
            <button class="tag">
              <router-link :to="{ name: 'ProductAdminSingle', params: { productId: product.id } }">
                <span class="icon"><icon :icon="['fas', 'pen']" /></span>
              </router-link>
            </button>
            <button class="tag">
              <span class="icon"><icon :icon="['fas', 'trash']" /></span>
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.tag:not(:last-child) {
  margin-right: 0.5em;
}
</style>

<script lang="ts">
import type { Product } from '../../composables/product';
import { useProductStore } from '../../store/ProductStore';
import { useProductVisibilityStore } from '../../store/ProductVisibilityStore';
import { useCategoryStore } from '../../store/CategoryStore';
import { useLocationStore } from '../../store/LocationStore';
import type { PropType } from 'vue';

export default {
  data() {
    return {
      product$: useProductStore(),
      visibility$: useProductVisibilityStore(),
      category$: useCategoryStore(),
      location$: useLocationStore(),
      dev: false,
    };
  },
  props: {
    products: {
      type: Array as PropType<Product[]>,
    },
  },
  methods: {
    copyText(txt: string) {
      navigator.clipboard.writeText(txt);
    },
  },
  computed: {
    hasEditProductPermission() {
      if (this.dev) {
        console.warn(
          'User has elevated privileges to edit products because you are running this in development environment',
        );
        return true;
      }
      //ToDo Check if currently loged in user is allowed to edit products
      return false;
    },
  },
  mounted() {
    this.dev = import.meta.env.DEV;
  },
};
</script>

<style scoped>
.has-copy-btn {
  position: relative;

  .icon {
    position: absolute;
    left: 100%;
    z-index: 10;
    padding: 0.8em;
    background-color: rgba(0, 0, 0, 0.3);
    border-radius: var(--bulma-radius);
    visibility: hidden;
    pointer-events: none;
    cursor: pointer;
  }
  &:hover .icon {
    visibility: visible;
    pointer-events: all;
  }
}
</style>
