<script setup lang="ts">
import { ref, computed } from 'vue';
import AdminLayout from '../../components/AdminLayout.vue';
import ButtonGroup from '../../composables/elements/ButtonGroup.vue';
import BaseButton from '../../composables/elements/BaseButton.vue';
import { useLocationStore } from '../../store/LocationStore';

interface CardReader {
  id: string; // Stripe reader ID (tmr_...)
  label: string;
  deviceType: string;
  status: 'online' | 'offline';
}

const location$ = useLocationStore();

// Dummy: The card readers have to be read from Stripe by the backend.
// ToDo: query the card readers via WS once the message type is agreed on with the backend
const cardReaders = ref<CardReader[]>([
  { id: 'tmr_DUMMY0001', label: 'Theke', deviceType: 'bbpos_wisepos_e', status: 'online' },
  { id: 'tmr_DUMMY0002', label: 'Mobil', deviceType: 'stripe_m2', status: 'offline' },
]);

// Assignment card reader ID -> location ID (null = not used). One card reader per location.
function assignmentsFromLocations(): Record<string, number | null> {
  const result: Record<string, number | null> = {};
  cardReaders.value.forEach((cardReader) => {
    result[cardReader.id] =
      location$.all.find((loc) => loc.stripeReaderId == cardReader.id)?.id ?? null;
  });
  return result;
}

const saved = ref(assignmentsFromLocations());
const draft = ref({ ...saved.value });
const saveStatus = ref<'idle' | 'pending' | 'success'>('idle');

const isDirty = computed(() =>
  cardReaders.value.some((cardReader) => draft.value[cardReader.id] !== saved.value[cardReader.id]),
);

// A location can only be assigned to one card reader
function isTakenByOtherCardReader(locationId: number, cardReaderId: string): boolean {
  return Object.entries(draft.value).some(
    ([id, locId]) => id != cardReaderId && locId == locationId,
  );
}

function save() {
  saveStatus.value = 'pending';
  // ToDo: send an update mutation for each changed location (stripeReaderId) once the backend supports it
  window.setTimeout(() => {
    saved.value = { ...draft.value };
    saveStatus.value = 'success';
    window.setTimeout(() => {
      saveStatus.value = 'idle';
    }, 1500);
  }, 500);
}

function reset() {
  draft.value = { ...saved.value };
}
</script>

<template>
  <AdminLayout area="payment">
    <h1 class="title">Kartenlesegeräte</h1>
    <h2 class="subtitle">Stripe-Kartenlesegeräte den Standorten zuordnen</h2>

    <div class="notification is-warning is-light">
      Die Kartenlesegeräte sind Beispieldaten. Das Auslesen aus Stripe und das Speichern folgen,
      sobald das Backend es unterstützt.
    </div>

    <div class="panel">
      <p class="panel-heading has-text-primary-dark">Kartenlesegeräte</p>
      <div class="panel-block">
        <table class="table is-fullwidth is-striped is-hoverable">
          <thead>
            <tr>
              <th>Name</th>
              <th>ID</th>
              <th>Gerät</th>
              <th>Status</th>
              <th>Standort</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="cardReader in cardReaders" :key="cardReader.id">
              <td>{{ cardReader.label }}</td>
              <td>
                <code>{{ cardReader.id }}</code>
              </td>
              <td>{{ cardReader.deviceType }}</td>
              <td>
                <span
                  class="tag"
                  :class="cardReader.status == 'online' ? 'is-success' : 'is-warning'"
                  >{{ cardReader.status }}</span
                >
              </td>
              <td>
                <div class="select is-small">
                  <select v-model="draft[cardReader.id]">
                    <option :value="null">Nicht genutzt</option>
                    <option
                      v-for="loc in location$.all"
                      :key="loc.id"
                      :value="loc.id"
                      :disabled="isTakenByOtherCardReader(loc.id!, cardReader.id)"
                    >
                      {{ loc.name }}
                    </option>
                  </select>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="is-flex is-align-items-center">
      <ButtonGroup>
        <BaseButton
          :fa-icon="['fas', 'times']"
          icon-position="left"
          @click="reset"
          :disabled="!isDirty || saveStatus === 'pending'"
        >
          Zurücksetzen
        </BaseButton>
        <BaseButton
          class="is-primary"
          @click="save"
          :fa-icon="['fas', 'save']"
          icon-position="right"
          :disabled="!isDirty || saveStatus === 'pending'"
        >
          Speichern
        </BaseButton>
      </ButtonGroup>
      <span v-if="saveStatus === 'pending'" class="ml-3 icon has-text-grey">
        <icon :icon="['fas', 'spinner']" :spin="true" />
      </span>
      <span v-else-if="saveStatus === 'success'" class="ml-3 icon-text has-text-success">
        <span class="icon"><icon :icon="['fas', 'check']" /></span>
        <span>Saved</span>
      </span>
    </div>
  </AdminLayout>
</template>
