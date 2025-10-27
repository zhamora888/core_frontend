import { LocalStorage } from "quasar";
import { httpDel, httpGet, httpPost } from "boot/axios";

const store = {
  namespaced: true,
  state: {
    loggedInUser: null,
  },
  getters: {
    GET_LOGGED_IN_USER: (state) => {
      return state.loggedInUser;
    },
    GET_SYSTEMS: (state) => {
      return state.loggedInUser.permissions.systems;
    },
  },
  mutations: {
    SET_LOGGED_IN_USER(state, userInfo) {
      state.loggedInUser = userInfo;
    },
    SET_BEARER_TOKEN(state, token) {
      if (token !== null) {
        LocalStorage.set("Bearer", token);
      } else {
        LocalStorage.remove("Bearer");
      }
    },
  },
  actions: {
    VALIDATE_USER_TOKEN(context, payload) {
      return new Promise((resolve, reject) => {
        httpGet("core/authenticate", {
          success: (response) => {
            if (response.data.status === "success") {
              context.commit("SET_LOGGED_IN_USER", response.data.data.user);
            } else {
              context.commit("SET_LOGGED_IN_USER", null);
              context.commit("SET_BEARER_TOKEN", null);
            }

            resolve(response.data);
          },
          catch: (response) => {
            context.commit("SET_LOGGED_IN_USER", null);
            context.commit("SET_BEARER_TOKEN", null);

            reject(response.data);
          },
        });
      });
    },
    LOGIN_USER(context, payload) {
      return new Promise((resolve, reject) => {
        httpPost("core/authenticate", payload, {
          success: (response) => {
            if (response.data.status === "success") {
              context.commit("SET_LOGGED_IN_USER", response.data.data.user);
              context.commit("SET_BEARER_TOKEN", response.data.data.token);
            }

            resolve(response.data);
          },
          catch: (response) => {
            reject(response.data);
          },
        });
      });
    },
    LOGOUT_USER(context, payload) {
      return new Promise((resolve, reject) => {
        httpDel("core/authenticate", payload, {
          success: (response) => {
            if (response.data.status === "success") {
              context.commit("SET_LOGGED_IN_USER", null);
              context.commit("SET_BEARER_TOKEN", null);
            }

            resolve(response.data);
          },
          catch: (response) => {
            reject(response.data);
          },
        });
      });
    },
  },
};

export default store;
