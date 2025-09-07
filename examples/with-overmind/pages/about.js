import Header from "../components/Header";
import { createOvermindSSR } from "overmind";
import { config } from "../overmind";

export async function getStaticProps() {
  
  
  
  
  const overmind = createOvermindSSR(config);

  overmind.state.page = "About";

  return {
    props: { mutations: overmind.hydrate() },
  };
}

export default function AboutPage() {
  return (
    <div>
      <Header />
    </div>
  );
}
