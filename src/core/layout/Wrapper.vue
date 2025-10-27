<template>
  <div class="core-wrapper">
    <q-layout view="lHr lpr lfr">
      <Header v-if="GET_LOGGED_IN_USER !== null" />
      <LeftDrawer v-if="GET_LOGGED_IN_USER !== null" />
      <RightDrawer v-if="GET_LOGGED_IN_USER !== null" />
      <q-page-container>
        <router-view v-if="!GET_LOADING_STATE" />
      </q-page-container>
    </q-layout>
    <q-inner-loading :showing="GET_LOADING_STATE">
      <q-spinner size="50px" />
    </q-inner-loading>
  </div>
</template>

<script>
import Header from "src/core/components/wrapper/Header";
import LeftDrawer from "src/core/components/wrapper/LeftDrawer";
import RightDrawer from "src/core/components/wrapper/RightDrawer";
import { mapGetters } from "vuex";

export default {
  name: "Bootstrapper",
  components: {
    Header,
    LeftDrawer,
    RightDrawer,
  },
  computed: {
    ...mapGetters({
      GET_LOGGED_IN_USER: "Core/Authenticate/GET_LOGGED_IN_USER",
      GET_LOADING_STATE: "Core/Triggers/GET_LOADING_STATE",
    }),
  },
};
</script>

<style scoped>
.core-wrapper {
  background-color: #252c3e;
}
</style>
