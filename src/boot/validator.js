import { boot } from "quasar/wrappers";

// "async" is optional;
// more info on params: https://v2.quasar.dev/quasar-cli/boot-files
export default boot(({ router, store }) => {
  store
    .dispatch("Core/Authenticate/VALIDATE_USER_TOKEN")
    .then((response) => {
      if (response.status !== "success") {
        router.replace({ name: "core-login" });
      }
    })
    .catch(() => {
      router.replace({ name: "core-login" });
    })
    .finally(() => {
      store.commit("Core/Triggers/TOGGLE_LOADING_STATE");
    });
});
