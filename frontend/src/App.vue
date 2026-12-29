<template>
  <!-- ToDo: Maybe a whole 'Welcome Experience' should be introduced.
   It could just be limited to setting the till name, when evrything else is done.
   But if this is the first installation, maybe it would be nice to be able to be redirected to the
   administration directly. -->
  <TillSetup v-if="till$.needsSetup" />
  <template v-else>
    <DevModeBar v-if="dev && !$route.meta.fullscreen" />
    <MainNavigation v-if="!$route.meta.fullscreen" />
    <RouterView />
  </template>
</template>

<script lang="ts">
import MainNavigation from './components/MainNavigation.vue';
import DevModeBar from './components/DevModeBar.vue';
import TillSetup from './views/TillSetup.vue';
import { useSocketStore } from './store/socketStore';
import { useTillStore } from './store/TillStore';
import { useThemeStore } from './store/themeStore';


export default {
  components: {
    MainNavigation,
    DevModeBar,
    TillSetup,
  },
  data() {
    return {
      dev: false,
      till$: useTillStore(),
      socket$: useSocketStore(),
      theme$: useThemeStore(),
    };
  },
  mounted() {
    this.dev = import.meta.env.DEV;
    if (this.socket$ && !this.till$.needsSetup) {
      this.socket$.getAllFromDb();
    }
    this.theme$.init()
  },
  methods: {
  },
};
</script>
