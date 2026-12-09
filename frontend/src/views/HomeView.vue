<script setup lang="ts">
import { computed } from 'vue';
import { useSettingStore } from '../store/SettingStore';

const setting$ = useSettingStore();
const organizationName = computed(() => {
  let cT = setting$.get("organizationName");
  if (cT == -1){
    return "Set a Company Title in the General Settings > Company Settings"
  }
  return cT.value;
});

const organizationSlogan = computed(() => {
  let cT = setting$.get("organizationSlogan");
  if (cT == -1){
    return "Set a Slogan in the General Settings > Company Settings"
  }
  return cT.value;
})

const organizationLogo = computed(() => {
  const logo = setting$.get("organizationLogo");
  if (logo == -1){
      return null;
    }
    return logo.value;
})



</script>

<template>
  <div class="grid">
    <div class="cell">
      <h1 class="title is-1">{{organizationName}}</h1>
    </div>
    <div class="cell">
      <img v-if="organizationLogo != null" :src="organizationLogo">
      <p v-if="organizationLogo == null">Set a Company Logo in the General Settings > Company Settings</p>
    </div>
    <div class="cell">
      <span class="title is-4">{{organizationSlogan}}</span>
    </div>

  </div>
  
</template>

<style scoped>
.grid{
  align-items:center;
  justify-items: center;
  grid-template-columns: auto;
  grid-template-rows: 1fr auto 1fr;
}
</style>
