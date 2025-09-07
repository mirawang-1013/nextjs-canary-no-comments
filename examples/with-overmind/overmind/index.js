import { rehydrate } from "overmind";
import { createHook } from "overmind-react";

export const config = {
  state: {
    page: null,
    items: [],
  },
  actions: {
    changePage({ state }, mutations) {
      rehydrate(state, mutations || []);

      switch (state.page) {
        case "Index":
          
          break;
        case "About":
          
          break;
        default:
          break;
      }
    },
  },
};

export const useOvermind = createHook();
