<template>
  <p class="control has-icons-left has-icons-right">
    <input v-model="search" type="text" class="input" :placeholder="$t('search')" />
    <span class="icon is-left">
      <icon :icon="['fas', 'search']" />
    </span>
    <span v-if="search != ''" class="icon is-right" @click="search = ''">
      <icon :icon="['fas', 'times']" />
    </span>
  </p>
  <!-- Category Filter -->
  <div class="tags is-flex is-justify-content-space-around category-filter">
    <button
      class="tag is-hoverable"
      :class="selectedCategory == 0 ? 'is-primary' : ''"
      @click="selectCategory(0)"
    >
      {{ $t('all') }}
    </button>
    <button
      v-for="category in categories"
      :key="category.id"
      class="tag is-hoverable"
      :class="selectedCategory == category.id ? 'is-primary' : ''"
      @click="selectCategory(category.id)"
    >
      <span class="icon"><icon :icon="category.icon" /></span>
      <span>{{ category.name }}</span>
    </button>
  </div>
  <!-- Location / Visibility Filter (Settings only) -->
  <template v-if="showFilters">
    <div
      v-if="canSeeAllLocations"
      class="tags is-flex is-justify-content-space-around location-filter"
    >
      <button
        v-for="location in location$.all"
        :key="location.id"
        class="tag is-hoverable"
        :class="selectedLocationIds.includes(location.id!) ? 'is-primary' : ''"
        @click="toggleLocation(location.id!)"
      >
        <span class="icon"><icon :icon="['fas', 'location-dot']" /></span>
        <span>{{ location.name }}</span>
      </button>
    </div>
    <div class="level is-mobile product-filter">
      <div class="level-left">
        <p class="help">
          {{
            $t('productFilter.count', { shown: products.length, total: candidateProducts.length })
          }}
        </p>
      </div>
      <div class="level-right">
        <label class="checkbox">
          <input type="checkbox" v-model="showHidden" />
          {{ $t('productFilter.showHidden') }}
        </label>
      </div>
    </div>
  </template>
  <hr />

  <ShowProductButton v-if="show == 'button'" :products="products" />
  <ShowProductList v-if="show == 'list'" :products="products" />
</template>

<style scoped>
.icon.is-right {
  pointer-events: all;
  cursor: pointer;
}
.category-filter {
  margin-bottom: 0;
  margin-top: 0.5rem;
}
.location-filter {
  margin-bottom: 0;
  margin-top: 0.5rem;
}
.product-filter {
  margin-top: 0.5rem;
}
hr {
  margin: 0.5rem;
}
</style>

<script lang="ts">
import { useCategoryStore } from '../../store/CategoryStore';
import ShowProductButton from './ShowProductButton.vue';
import ShowProductList from './ShowProductList.vue';
import { useProductStore } from '../../store/ProductStore';
import { useAccountStore } from '../../store/AccountStore';
import { useProductGroupStore } from '../../store/ProductGroupStore.ts';
import { useProductVisibilityStore } from '../../store/ProductVisibilityStore';
import { useLocationStore } from '../../store/LocationStore';
import { useSettingStore } from '../../store/SettingStore';
import { useRightsStore } from '../../store/RightsStore';
import type { Product } from '../../composables/product';
import { useTillStore } from '../../store/TillStore.ts';

export default {
  components: {
    ShowProductButton,
    ShowProductList,
  },
  props: {
    show: String,
    all: Boolean,
  },
  data() {
    return {
      product$: useProductStore(),
      productGroup$: useProductGroupStore(),
      category$: useCategoryStore(),
      account$: useAccountStore(),
      visibility$: useProductVisibilityStore(),
      location$: useLocationStore(),
      setting$: useSettingStore(),
      rights$: useRightsStore(),
      selectedCategory: 0 as number,
      search: '' as string,
      showHidden: false as boolean,
      selectedLocationIds: useLocationStore().all.map(({ id }) => id) as number[],
      till$: useTillStore(),
    };
  },
  methods: {
    selectCategory(categoryId: number) {
      this.selectedCategory = categoryId;
    },
    toggleLocation(locationId: number) {
      if (this.selectedLocationIds.includes(locationId)) {
        this.selectedLocationIds = this.selectedLocationIds.filter((id) => id != locationId);
      } else {
        this.selectedLocationIds.push(locationId);
      }
    },
    // A product without any visibility is hidden (it can not be booked anywhere)
    isHidden(product: Product): boolean {
      return this.visibility$.byProductId(product.id ?? -1).length == 0;
    },
  },
  computed: {
    // Location and visibility filters are only used in the settings list
    showFilters(): boolean {
      return this.all && this.show == 'list';
    },
    canSeeAllLocations(): boolean {
      return this.rights$.canSeeAllLocations;
    },
    effectiveLocationIds(): number[] {
      return this.canSeeAllLocations
        ? this.selectedLocationIds
        : [this.till$.currentLocation?.id ?? 0];
    },
    baseProducts(): Product[] {
      const selectedAccountCategorys = [
        ...new Set(this.account$.selected.map((a) => a.category)),
      ] as number[];
      return this.product$.getBySearchAndCategory(
        this.search,
        this.selectedCategory,
        selectedAccountCategorys,
        this.all,
      );
    },
    // Products of the selected locations plus hidden products (all products that could be shown)
    candidateProducts(): Product[] {
      if (!this.showFilters) return this.baseProducts;
      return this.baseProducts.filter((prod) => {
        return (
          this.isHidden(prod) ||
          this.effectiveLocationIds.some((locId) =>
            this.visibility$.isVisibleAtLocation(prod.id ?? -1, locId),
          )
        );
      });
    },
    products(): Product[] {
      if (!this.showFilters || this.showHidden) return this.candidateProducts;
      return this.candidateProducts.filter((prod) => !this.isHidden(prod));
    },
    categories() {
      if (this.all) return this.category$.productCategories;
      return this.category$.productCategories.filter((cat) => cat.enabled);
    },
  },
};
</script>
