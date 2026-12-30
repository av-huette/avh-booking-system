<template>
  <AdminLayout area="account">
    <h1 class="title">Accounts</h1>
    <ButtonGroup :addons="true">
      <BaseButton
        icon-position="left"
        :fa-icon="['fas', 'user-plus']"
        @click="$router.push({ name: 'AccountAdminAdd' })"
      >
        Account hinzufügen
      </BaseButton>
    </ButtonGroup>
    <AccountSelector show="list" :all="true"></AccountSelector>
  </AdminLayout>
</template>

<script lang="ts">
import AccountSelector from '../../components/AccountSelector/AccountSelector.vue';
import AdminLayout from '../../components/AdminLayout.vue';
import BaseButton from '../../composables/elements/BaseButton.vue';
import ButtonGroup from '../../composables/elements/ButtonGroup.vue';

export default {
  data() {
    return {};
  },
  components: {
    AccountSelector,
    AdminLayout,
    BaseButton,
    ButtonGroup,
  },
};
</script>
