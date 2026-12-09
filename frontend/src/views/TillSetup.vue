<template>
  <section class="hero is-fullheight">
    <div class="hero-body">
      <div class="container">
        <div class="columns is-centered">
          <div class="column is-4">
            <div class="box">
              <h1 class="title">Client Setup</h1>
              <p class="subtitle">Set a name for this terminal and choose its location.</p>
              <div class="field">
                <label class="label">Client Name</label>
                <div class="control">
                  <input
                    class="input"
                    type="text"
                    v-model="tillName"
                    placeholder="e.g. Bar, Kitchen"
                    @keyup.enter="save"
                  />
                </div>
              </div>
              <div class="field">
                <label class="label">Location</label>
                <div class="control">
                  <div class="select is-fullwidth">
                    <select v-model="locationId">
                      <option :value="null" disabled>Select a location</option>
                      <option v-for="loc in location$.all" :key="loc.id" :value="loc.id">{{ loc.name }}</option>
                    </select>
                  </div>
                </div>
              </div>
              <div class="field">
                <div class="control">
                  <button class="button is-primary" :disabled="!canSave" @click="save">
                    Save
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import { useTillStore } from '../store/TillStore';
import { useLocationStore } from '../store/LocationStore';
import { useSocketStore } from '../store/socketStore';

export default {
  data() {
    const till$ = useTillStore();
    return {
      tillName: till$.tillName,
      locationId: till$.locationId as number | null,
      till$,
      location$: useLocationStore(),
    };
  },
  computed: {
    canSave(): boolean {
      return this.tillName.trim() != '' && this.locationId != null;
    },
  },
  mounted() {
    // The socket connects without a client ID (the till's name) until setup is done; the backend accepts this.
    useSocketStore().queryLocations();
  },
  methods: {
    save() {
      if (!this.canSave) return;
      this.till$.tillName = this.tillName.trim();
      this.till$.locationId = this.locationId;
      this.till$.$persist(); // write to localStorage before reloading
      // Reload so that the socket reconnects with the new client ID and all data is loaded
      location.reload();
    },
  },
};
</script>
