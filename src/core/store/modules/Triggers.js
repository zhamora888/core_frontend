const store = {
  namespaced: true,
  state: {
    isLoading: true,
  },
  getters: {
    GET_LOADING_STATE: (state) => {
      return state.isLoading;
    },
  },
  mutations: {
    TOGGLE_LOADING_STATE(state, payload) {
      state.isLoading = !state.isLoading;
    },
  },
};

export default store;
