<script lang="ts" setup>
import { Account } from '../../composables/account';

const props = defineProps(['accounts', 'allowEdit']);
defineEmits<{ unselect: [account: Account] }>();
</script>

<template>
  <div class="selectedAccounts">
    <div class="tag is-primary is-medium" v-for="account in props.accounts" :key="account.id">
      {{ account.getFullName() }}
      <button
        class="delete is-small"
        v-if="allowEdit"
        @click="$emit('unselect', account as Account)"
      ></button>
    </div>
  </div>
</template>

<style scoped>
.selectedAccounts {
  margin-bottom: 0.75rem;
}
.tag {
  margin-bottom: 0.25em;
  margin-right: 0.25em;
}
</style>
