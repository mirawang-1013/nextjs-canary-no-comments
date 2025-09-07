import { getSnapshot } from "mobx-state-tree";
import SampleComponent from "../components/SampleComponent";
import { initializeStore } from "../store";

export default function Ssr({ initialState }) {
  return <SampleComponent title={"SSR Page"} linkTo="/" store={initialState} />;
}




export function getServerSideProps() {
  const store = initializeStore();

  store.update();

  return { props: { initialState: getSnapshot(store) } };
}
