<script setup lang="ts">
import { computed } from 'vue';
import { useSettingStore } from '../store/SettingStore';

const setting$ = useSettingStore();
const organizationName = computed(() => {
  const cT = setting$.get('organizationName');
  if (cT == -1) {
    return 'Set an Organization Name in the Organization Settings';
  }
  return cT.value;
});

const organizationSlogan = computed(() => {
  const cT = setting$.get('organizationSlogan');
  if (cT == -1) {
    return 'Set a Slogan in the Organization Settings';
  }
  return cT.value;
});

const organizationLogo = computed(() => {
  const logo = setting$.get('organizationLogo');
  if (logo == -1) {
    return null;
  }
  return logo.value;
});
</script>

<template>
  <div class="grid">
    <div class="cell">
      <h1 class="title is-1">{{ organizationName }}</h1>
    </div>
    <div class="cell">
      <img v-if="organizationLogo != null" :src="organizationLogo" />
      <p v-if="organizationLogo == null">Set an Organization Logo in the Organization Settings</p>
    </div>
    <div class="cell">
      <span class="title is-4">{{ organizationSlogan }}</span>
    </div>
  </div>
</template>

<style scoped>
.grid {
  align-items: center;
  justify-items: center;
  grid-template-columns: auto;
  grid-template-rows: 1fr auto 1fr;
}
</style>
