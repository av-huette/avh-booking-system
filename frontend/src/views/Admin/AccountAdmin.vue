<template>
  <AdminLayout area="account">
    <h1 class="title">Account Settings</h1>
    <Buttons :addons="true">
      <Button
        icon-position="left"
        :fa-icon="['fas', 'user-plus']"
        @click="$router.push({name: 'AccountAdminAdd'})">
        Account hinzufügen
      </Button>
    </Buttons>
    <AccountSelector show="list" :all="true"></AccountSelector>
  </AdminLayout>
</template>

<script lang="ts">
import AccountSelector from '../../components/AccountSelector/AccountSelector.vue';
import AdminLayout from '../../components/AdminLayout.vue';
import Button from '../../composables/elements/Button.vue';
import Buttons from '../../composables/elements/Buttons.vue';

export default {
  data() {
    return {

    }
  },
  components: {
    AccountSelector,
    AdminLayout,
    Button,
    Buttons
  }
}
</script>