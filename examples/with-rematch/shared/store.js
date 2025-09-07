import { useMemo } from "react";
import { init } from "@rematch/core";
import { counter, github } from "./models";

let store;

const exampleInitialState = {
  counter: 5,
};

export const initStore = (initialState = exampleInitialState) =>
  init({
    models: {
      counter,
      github,
    },
    redux: {
      initialState,
    },
  });

export const initializeStore = (preloadedState) => {
  let _store = store ?? initStore(preloadedState);

  
  
  if (preloadedState && store) {
    _store = initStore({
      ...store.getState(),
      ...preloadedState,
    });
    
    store = undefined;
  }

  
  if (typeof window === "undefined") return _store;
  
  if (!store) store = _store;

  return _store;
};

export function useStore(initialState) {
  const store = useMemo(() => initializeStore(initialState), [initialState]);
  return store;
}
