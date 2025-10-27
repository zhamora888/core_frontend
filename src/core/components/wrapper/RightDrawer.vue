<template>
  <q-drawer
    show-if-above
    :mini="miniState"
    @mouseover="miniState = false"
    @mouseout="miniState = true"
    v-model="yes"
    side="right"
    :width="300"
    :mini-width="5"
  >
    <div
      class="
        column
        full-height
        items-center
        justify-center
        core-right-drawer
        q-px-md
      "
    >
      <div class="col-12">
        <q-list separator>
          <q-item-label header class="text-white">Notifications</q-item-label>
          <q-item
            v-for="notification in GET_NOTIFICATIONS"
            :key="notification.id"
            :active="notification.is_read === 0"
            active-class="bg-teal-1"
            clickable
            v-ripple
          >
            <q-item-section>
              <q-item-label>
                {{ notification.notification_content }}
              </q-item-label>
            </q-item-section>
            <q-item-section side top>
              {{ notification.date_created }}
            </q-item-section>
          </q-item>
        </q-list>
      </div>
    </div>
  </q-drawer>
</template>

<script>
import { mapGetters } from "vuex";

export default {
  name: "RightDrawer",
  mounted() {
    // this.$store.dispatch(
    //   "Core/Notifications/CONNECT_TO_REALTIME_NOTIFICATIONS"
    // );
    this.$store.dispatch("Core/Notifications/GET_NOTIFICATIONS", {
      account_id: this.GET_LOGGED_IN_USER.id,
    });
  },
  computed: {
    ...mapGetters({
      GET_NOTIFICATIONS: "Core/Notifications/GET_TEN_NOTIFICATIONS",
      GET_LOGGED_IN_USER: "Core/Authenticate/GET_LOGGED_IN_USER",
    }),
  },
  data() {
    return {
      yes: true,
      miniState: true,
    };
  },
};
</script>

<style scoped>
.core-right-drawer {
  background-color: #333c52;
}
</style>
