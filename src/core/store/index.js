import Authenticate from "./modules/Authenticate";
import Triggers from "./modules/Triggers";
import Notifications from "./modules/Notifications";

const store = {
  Core: {
    modules: {
      Authenticate,
      Triggers,
      Notifications,
    },
    namespaced: true,
  },
};

export default store;
