<template>
  <AdminLayout area="system">
    <h1 class="title">Till</h1>
    <h2 class="subtitle">Name und Standort dieser Kasse</h2>
    <div class="field">
      <label class="label">Till Name</label>
      <div class="control">
        <input class="input" type="text" v-model="tillName" placeholder="e.g. Bar, Kitchen" />
      </div>
      <p class="help">
        Identifies this till to the server. Changes take effect after saving and reloading.
      </p>
    </div>
    <div class="field">
      <div class="control">
        <button
          class="button is-primary"
          :disabled="!tillName.trim() || tillName.trim() == till$.tillName"
          @click="save"
        >
          Save &amp; Reload
        </button>
      </div>
    </div>
    <div class="field">
      <label class="label">Location</label>
      <div class="control">
        <div class="select">
          <select :value="till$.locationId" @change="setLocation">
            <option v-for="loc in location$.all" :key="loc.id" :value="loc.id">
              {{ loc.name }}
            </option>
          </select>
        </div>
      </div>
      <p class="help">
        Only products visible at this location are shown. Card payments use the card reader of this
        location.
        <span v-if="till$.currentLocation && !till$.currentCardReaderId" class="has-text-warning"
          >No card reader configured for this location.</span
        >
      </p>
    </div>
  </AdminLayout>
</template>

<script lang="ts">
import AdminLayout from '../../components/AdminLayout.vue';
import { useTillStore } from '../../store/TillStore';
import { useLocationStore } from '../../store/LocationStore';

export default {
  components: {
    AdminLayout,
  },
  data() {
    const till$ = useTillStore();
    return {
      tillName: till$.tillName,
      till$,
      location$: useLocationStore(),
    };
  },
  methods: {
    save() {
      const name = this.tillName.trim();
      if (!name) return;
      // Persisted by the TillStore; the reload reconnects the socket with the new client ID
      this.till$.tillName = name;
      this.till$.$persist(); // write to localStorage before reloading
      location.reload();
    },
    setLocation(e: Event) {
      // Takes effect immediately, no reload needed
      this.till$.locationId = parseInt((e.target as HTMLSelectElement).value);
    },
  },
};
</script>
