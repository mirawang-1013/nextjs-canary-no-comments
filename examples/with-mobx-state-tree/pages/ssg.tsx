import { getSnapshot } from "mobx-state-tree";
import SampleComponent from "../components/SampleComponent";
import { initializeStore } from "../store";

export default function Ssg({ initialState }) {
  return <SampleComponent title={"SSG Page"} linkTo="/" store={initialState} />;
}



export function getStaticProps() {
  const store = initializeStore();

  store.update();

  return { props: { initialState: getSnapshot(store) } };
}
