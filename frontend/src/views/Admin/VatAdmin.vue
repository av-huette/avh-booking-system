<script setup lang="ts">
import { useRouter } from 'vue-router';
import { useVatStore } from '../../store/VatStore';
import AdminLayout from '../../components/AdminLayout.vue';

const router = useRouter();
const vat$ = useVatStore();
</script>

<template>
  <AdminLayout area="payment">
    <h1 class="title">Steuersätze</h1>

    <div class="panel">
      <p class="panel-heading has-text-primary-dark">Steuersätze</p>
      <div class="panel-block">
        <table class="table is-fullwidth is-striped is-hoverable">
          <thead>
            <tr>
              <th>Steuersatz</th>
              <th>BU-Schlüssel</th>
              <th class="has-text-right">Edit</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="vat in vat$.all" :key="vat.id">
              <td>{{ vat.rate }} %</td>
              <!-- ToDo: remove '–' fallback once the backend always delivers buKey -->
              <td>{{ vat.buKey ?? '–' }}</td>
              <td class="has-text-right">
                <button
                  class="button is-small"
                  @click="router.push({ name: 'VatAdminEdit', params: { vatId: vat.id } })"
                >
                  <span class="icon is-small"><icon :icon="['fas', 'pen']" /></span>
                </button>
              </td>
            </tr>
            <tr v-if="vat$.all.length === 0">
              <td colspan="3" class="has-text-grey has-text-centered is-italic">
                Keine Steuersätze vorhanden
              </td>
            </tr>
            <tr>
              <td colspan="2" class="has-text-centered">
                <button class="button" @click="router.push({ name: 'VatAdminAdd' })">
                  <span class="icon"><icon :icon="['fas', 'plus']" /></span>
                  <span>Steuersatz hinzufügen</span>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </AdminLayout>
</template>

<style scoped>
td {
  vertical-align: middle;
}
</style>
