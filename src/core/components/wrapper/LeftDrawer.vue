<template>
  <q-drawer v-model="yes" side="left" :width="75">
    <div
      class="column items-center justify-between full-height core-left-drawer"
    >
      <div class="col-auto q-pt-md">
        <img class="q-pt-sm" src="./../../assets/core-icon.svg" width="20" />
      </div>
      <div class="col-auto">
        <div class="column items-center q-pb-md">
          <div class="col-auto q-py-sm">
            <q-btn flat dense color="white" icon="local_activity" />
          </div>
          <div class="col-auto q-py-sm">
            <q-btn flat dense color="white" icon="person" />
          </div>
          <div class="col-auto q-py-sm">
            <q-btn flat dense color="white" icon="settings" />
          </div>
          <div class="col-auto q-py-sm">
            <q-btn flat dense color="white" icon="help" />
          </div>
        </div>
      </div>
    </div>
  </q-drawer>
</template>

<script>
export default {
  name: "LeftDrawer",
  data() {
    return {
      yes: true,
    };
  },
};
</script>

<style scoped>
.core-left-drawer {
  background-color: #202633;
}
</style>
