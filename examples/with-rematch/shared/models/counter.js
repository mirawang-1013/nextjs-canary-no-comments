import { createModel } from "@rematch/core";

const counter = createModel({
  state: 0, 
  reducers: {
    
    increment: (state, payload) => {
      if (typeof payload === "object") return state + 1;
      return state + payload;
    },
  },
  effects: {
    
    
    async incrementAsync(payload, rootState) {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      this.increment(payload);
    },
  },
});

export default counter;
