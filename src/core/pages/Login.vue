<template>
  <div class="fullscreen">
    <div class="row full-height full-width justify-center items-center">
      <div class="col-3">
        <div class="row">
          <div class="col-12 q-pa-md">
            <q-input
              dense
              class="q-pb-sm"
              type="text"
              v-model="username"
              placeholder="Username"
            >
              <template v-slot:prepend>
                <q-icon class="q-px-sm" name="person" />
              </template>
            </q-input>
            <q-input
              dense
              class="q-pt-sm"
              type="password"
              v-model="password"
              placeholder="Password"
            >
              <template v-slot:prepend>
                <q-icon class="q-px-sm" name="lock" />
              </template>
            </q-input>
          </div>
          <div class="col-12 q-pa-md q-mt-sm">
            <div class="q-mx-lg">
              <q-btn
                rounded
                no-caps
                class="full-width q-py-sm"
                label="Log in"
                :loading="triggers.isLoading"
                @click="loginUser"
              />
            </div>
            <div class="q-mt-sm">
              <div class="text-center">
                <q-btn flat no-caps rounded label="Forgot Password?" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "Login",
  data() {
    return {
      username: null,
      password: null,
      triggers: {
        isLoading: false,
        isValidatingUser: true,
      },
    };
  },
  methods: {
    loginUser() {
      this.triggers.isLoading = !this.triggers.isLoading;

      this.$store
        .dispatch("Core/Authenticate/LOGIN_USER", {
          username: this.username,
          password: this.password,
        })
        .then((response) => {
          if (response.status === "success") {
            this.$router.replace({ name: "core-index" });
          }

          this.$q.notify(response.message);
        })
        .catch((error) => {
          console.log(error);

          this.$q.notify("API Error: Please try again.");
        })
        .finally(() => {
          this.triggers.isLoading = !this.triggers.isLoading;
        });
    },
  },
};
</script>

<style scoped></style>
