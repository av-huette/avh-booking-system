<template>
  <h1 class="title" v-if="doneMounting && isEdit">
    Edit Product:
    {{ product.name }}
  </h1>
  <h1 class="title" v-if="doneMounting && !isEdit">Neues Produkt erstellen</h1>

  <div class="columns">
    <div class="column is-3">ID:</div>
    <div class="column">
      <input type="text" class="input" :value="product.id" disabled />
    </div>
  </div>

  <div class="columns">
    <div class="column is-3">Name:</div>
    <div class="column">
      <input type="text" class="input" v-model="product.name" />
    </div>
  </div>

  <div class="columns">
    <div class="column is-3">
      Category:
      <router-link :to="{ name: 'CategoryAdmin', params: { type: 'product' } }" class="tag">
        <icon :icon="['fas', 'gear']" title="Categories" />
      </router-link>
    </div>
    <div class="column">
      <div class="control has-icons-left">
        <div class="select">
          <select v-model="product.category">
            <option
              v-for="category in category$.productCategories"
              :key="category.id"
              :value="category.id"
              class="has-icons-left"
            >
              {{ category.name }}
            </option>
          </select>
        </div>
        <div class="icon is-small is-left">
          <icon :icon="categoryIcon" />
        </div>
      </div>
    </div>
  </div>

  <div class="columns">
    <div class="column is-3">
      Produktgruppe:
      <router-link :to="{ name: 'ProductGroupAdmin' }" class="tag">
        <icon :icon="['fas', 'gear']" title="Produktgruppen" />
      </router-link>
    </div>
    <div class="column">
      <div class="control has-icons-left">
        <div class="select">
          <select v-model="product.productGroup">
            <option :value="0">Keine Gruppe</option>
            <option
              v-for="group in productGroup$.all.filter((g) => g.id !== 0)"
              :key="group.id"
              :value="group.id"
            >
              {{ group.name }}
            </option>
          </select>
        </div>
        <div class="icon is-small is-left">
          <icon :icon="['fas', 'list']" />
        </div>
      </div>
    </div>
  </div>

  <div class="columns">
    <div class="column is-3">
      Size and Unit:
      <router-link :to="{ name: 'UnitAdmin' }" class="tag">
        <icon :icon="['fas', 'gear']" title="Units" />
      </router-link>
    </div>
    <div class="column is-1">
      <input type="number" class="input no-controls" v-model="product.size" />
    </div>
    <div class="column is-3">
      <div class="select">
        <select v-model="product.unit">
          <option v-for="unit in unit$.all" :key="unit.id" :value="unit.id" class="has-icons-left">
            {{ unit.name }}
          </option>
        </select>
      </div>
    </div>
  </div>

  <div class="columns">
    <div class="column is-3">Price:</div>
    <div class="column has-icons-left" v-if="doneMounting">
      <p class="control has-icons-left">
        <input type="number" class="input no-controls" v-model="price" />
        <span class="icon is-small is-left">
          <icon :icon="['fas', 'coins']" />
        </span>
      </p>
    </div>
  </div>

  <div class="columns">
    <div class="column is-3">
      Vat:
      <router-link :to="{ name: 'VatAdmin' }" class="tag">
        <icon :icon="['fas', 'gear']" title="VAT Rates" />
      </router-link>
    </div>
    <div class="column is-3">
      <div class="control has-icons-left">
        <div class="select">
          <select v-model="product.vat">
            <option v-for="vat in vat$.vats" :key="vat.id" :value="vat.id" class="has-icons-left">
              {{ vat.rate }}%
            </option>
          </select>
          <div class="icon is-small is-left">
            <icon :icon="['fas', 'university']" />
          </div>
        </div>
      </div>
    </div>
  </div>

  <div class="columns" v-if="doneMounting && isEdit">
    <div class="column is-3">Category Visibility:</div>
    <div class="column">
      <div class="buttons">
        <label
          class="checkbox button has-icons-right has-icons-left"
          v-for="category in category$.accountCategories"
          :key="category.id"
          :class="selectedCategoryIds.includes(category.id) ? '' : 'not-visible'"
        >
          <!-- :checked="visibility.includes(category.id)" -->
          <div class="icon is-small is-left">
            <icon :icon="['fas', 'eye']" v-if="selectedCategoryIds.includes(category.id)" />
            <icon :icon="['fas', 'eye-slash']" v-if="!selectedCategoryIds.includes(category.id)" />
          </div>
          <input
            type="checkbox"
            :checked="selectedCategoryIds.includes(category.id)"
            @change="toggleVisibleCategory(category.id)"
            style="visibility: hidden; width: 0"
          />
          <span>{{ category.name }}</span>
          <div class="icon is-small is-right">
            <icon :icon="category.icon" />
          </div>
        </label>
      </div>
    </div>
  </div>

  <div class="columns" v-if="doneMounting && isEdit">
    <div class="column is-3">Location Visibility:</div>
    <div class="column">
      <div class="buttons">
        <label
          class="checkbox button has-icons-left"
          v-for="loc in location$.all"
          :key="loc.id"
          :class="selectedLocationIds.includes(loc.id!) ? '' : 'not-visible'"
        >
          <div class="icon is-small is-left">
            <icon :icon="['fas', 'eye']" v-if="selectedLocationIds.includes(loc.id!)" />
            <icon :icon="['fas', 'eye-slash']" v-if="!selectedLocationIds.includes(loc.id!)" />
          </div>
          <input
            type="checkbox"
            :checked="selectedLocationIds.includes(loc.id!)"
            @change="toggleVisibleLocation(loc.id!)"
            style="visibility: hidden; width: 0"
          />
          <span>{{ loc.name }}</span>
        </label>
      </div>
      <p
        class="help is-warning"
        v-if="selectedCategoryIds.length == 0 || selectedLocationIds.length == 0"
      >
        The product is only visible once at least one category and one location are selected. Until
        then, the selection is not saved.
      </p>
    </div>
  </div>

  <div class="columns">
    <div class="column is-3"></div>
    <div class="column">
      <div class="is-flex is-align-items-center">
        <ButtonGroup>
          <BaseButton :fa-icon="['fas', 'times']" icon-position="left" @click="$router.go(-1)">
            Cancel
          </BaseButton>
          <BaseButton
            class="is-primary"
            @click="actionButtonClicked"
            :fa-icon="['fas', 'save']"
            icon-position="right"
            :disabled="saveStatus === 'pending'"
          >
            {{ actionButton }}
          </BaseButton>
        </ButtonGroup>
        <span v-if="saveStatus === 'pending'" class="ml-3 icon has-text-grey">
          <icon :icon="['fas', 'spinner']" :spin="true" />
        </span>
        <span v-else-if="saveStatus === 'success'" class="ml-3 icon-text has-text-success">
          <span class="icon"><icon :icon="['fas', 'check']" /></span>
          <span>Saved</span>
        </span>
        <span v-else-if="saveStatus === 'error'" class="ml-3 icon-text has-text-danger">
          <span class="icon"><icon :icon="['fas', 'times']" /></span>
          <span>Saving failed</span>
        </span>
      </div>
    </div>
  </div>

  <ErrorModal v-model="errorModalVisible" :error="currentError" />
</template>

<script lang="ts">
import { Product } from '../../composables/product';
import { useProductStore } from '../../store/ProductStore';
import { useCategoryStore } from '../../store/CategoryStore';
import { useProductVisibilityStore } from '../../store/ProductVisibilityStore.ts';
import { useLocationStore } from '../../store/LocationStore.ts';
import { useProductGroupStore } from '../../store/ProductGroupStore.ts';
import { useUnitStore } from '../../store/UnitStore.ts';
import ButtonGroup from '../../composables/elements/ButtonGroup.vue';
import BaseButton from '../../composables/elements/BaseButton.vue';
import { useSocketStore } from '../../store/socketStore';
import { useVatStore } from '../../store/VatStore.ts';
import ErrorModal from '../../components/ErrorModal.vue';

export default {
  data() {
    return {
      product$: useProductStore(),
      category$: useCategoryStore(),
      visibility$: useProductVisibilityStore(),
      location$: useLocationStore(),
      productGroup$: useProductGroupStore(),
      unit$: useUnitStore(),
      socket$: useSocketStore(),
      vat$: useVatStore(),
      product: {} as Product,
      doneMounting: false,
      saveStatus: 'idle' as 'idle' | 'pending' | 'success' | 'error',
      errorModalVisible: false,
      currentError: null as { code: string; message: string; details?: string } | null,
      saveTimeoutId: null as number | null,
      mutationHandler: null as ((res: any) => void) | null,
      wsErrorHandler: null as ((err: any) => void) | null,
      // Visibility is kept locally so that one side survives while the other one is still empty
      selectedCategoryIds: [] as number[],
      selectedLocationIds: [] as number[],
    };
  },
  mounted() {
    if (this.isEdit) {
      const product = this.product$.byId(parseInt(this.$route.params.productId.toString()));
      if (!product) return;
      this.product = product.copy();
      this.selectedCategoryIds = this.visibility$.categoriesOf(product.id!);
      this.selectedLocationIds = this.visibility$.locationsOf(product.id!);
    } else {
      const newProduct = {} as Product;
      this.product = new Product(newProduct);
    }
    this.doneMounting = true;
  },
  beforeUnmount() {
    this.cleanupSaveListeners();
  },
  computed: {
    categoryIcon() {
      return this.category$.byId(this.product.category)?.icon;
    },
    actionButton() {
      return this.isEdit ? 'Speichern' : 'Neu Erstellen';
    },
    isEdit() {
      return this.$route.params.productId?.toString().length > 0;
    },
    price: {
      get() {
        return this.product.price / 100;
      },
      set(newValue: number) {
        this.product.price = Math.round(newValue * 100);
      },
    },
  },
  methods: {
    toggleVisibleCategory(categoryId: number) {
      this.selectedCategoryIds = this.toggleId(this.selectedCategoryIds, categoryId);
      this.visibility$.setVisibility(
        this.product.id!,
        this.selectedCategoryIds,
        this.selectedLocationIds,
      );
    },
    toggleVisibleLocation(locationId: number) {
      this.selectedLocationIds = this.toggleId(this.selectedLocationIds, locationId);
      this.visibility$.setVisibility(
        this.product.id!,
        this.selectedCategoryIds,
        this.selectedLocationIds,
      );
    },
    toggleId(ids: number[], id: number): number[] {
      return ids.includes(id) ? ids.filter((i) => i != id) : [...ids, id];
    },
    cleanupSaveListeners() {
      if (this.mutationHandler) {
        this.socket$.wsClient.off('mutationResult', this.mutationHandler);
        this.mutationHandler = null;
      }
      if (this.wsErrorHandler) {
        this.socket$.wsClient.off('wsError', this.wsErrorHandler);
        this.wsErrorHandler = null;
      }
      if (this.saveTimeoutId !== null) {
        window.clearTimeout(this.saveTimeoutId);
        this.saveTimeoutId = null;
      }
    },
    startSave() {
      this.saveStatus = 'pending';
      const saveStartTime = Date.now();

      this.mutationHandler = (res: any) => {
        if (res.table !== 'product') return;
        if (this.isEdit && res.id !== this.product.id) return;
        this.cleanupSaveListeners();
        const elapsed = Date.now() - saveStartTime;
        window.setTimeout(
          () => {
            this.saveStatus = 'success';
            window.setTimeout(() => {
              this.$router.push({ name: 'ProductAdmin' });
            }, 500);
          },
          Math.max(0, 500 - elapsed),
        );
      };

      this.wsErrorHandler = (err: any) => {
        this.cleanupSaveListeners();
        this.saveStatus = 'idle';
        this.currentError = err;
        this.errorModalVisible = true;
      };

      this.socket$.wsClient.on('mutationResult', this.mutationHandler);
      this.socket$.wsClient.on('wsError', this.wsErrorHandler);

      this.saveTimeoutId = window.setTimeout(() => {
        this.cleanupSaveListeners();
        this.saveStatus = 'error';
        window.setTimeout(() => {
          this.saveStatus = 'idle';
        }, 500);
      }, 5000);
    },
    actionButtonClicked() {
      if (this.isEdit) {
        this.startSave();
        this.socket$.updateProduct(this.product as Product);
        return;
      }
      this.startSave();
      this.socket$.addProduct(this.product as Product);
    },
  },
  components: {
    BaseButton,
    ButtonGroup,
    ErrorModal,
  },
};
</script>

<style scoped>
.no-controls {
  -moz-appearance: textfield;
}
.no-controls::-webkit-outer-spin-button,
.no-controls::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}
.not-visible {
  opacity: 0.6;
}
.columns {
  align-items: center;
}
</style>
