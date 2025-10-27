<template>
  <q-header>
    <div class="row items-center justify-between core-header q-px-md q-pt-sm">
      <div class="col-5">
        <q-input
          round
          filled
          dense
          bg-color="white"
          placeholder="Search Filter..."
        >
          <template v-slot:prepend>
            <q-icon class="q-pl-md" name="search" />
          </template>
        </q-input>
      </div>
      <div class="col-6">
        <div class="row items-center justify-end">
          <div class="col-auto q-pt-xs q-pr-md">
            <q-icon name="home" size="sm" />
          </div>
          <div class="col-3 q-pt-sm q-pr-md">
            <q-btn
              rounded
              outline
              no-caps
              class="full-width"
              color="purple"
              label="All Apps"
            />
          </div>
          <div class="col-auto q-pt-sm">
            <q-avatar>
              <img src="./../../assets/yes.jpg" />
            </q-avatar>
          </div>
          <div class="col-auto q-pl-sm q-pt-sm">
            <q-btn rounded flat dense icon="expand_more">
              <q-popup-proxy>
                <q-list>
                  <q-item clickable @click="logoutUser">
                    <q-item-section avatar>
                      <q-icon name="logout" />
                    </q-item-section>
                    <q-item-section> Log Out </q-item-section>
                  </q-item>
                </q-list>
              </q-popup-proxy>
            </q-btn>
          </div>
        </div>
      </div>
    </div>
  </q-header>
</template>

<script>
export default {
  name: "Header",
  methods: {
    logoutUser() {
      this.$store.commit("Core/Triggers/TOGGLE_LOADING_STATE");
      this.$store
        .dispatch("Core/Authenticate/LOGOUT_USER", {})
        .then((response) => {
          if (response.status === "success") {
            this.$router.replace({ name: "core-login" });
          }

          this.$q.notify("Logout successful.");
        })
        .catch((error) => {
          console.log(error);

          this.$q.notify("API Error: Please try again.");
        })
        .finally(() => {
          this.$store.commit("Core/Triggers/TOGGLE_LOADING_STATE");
        });
    },
  },
};
</script>

<style scoped>
.core-header {
  background-color: #252c3e;
}
</style>
