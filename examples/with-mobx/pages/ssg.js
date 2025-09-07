import Page from "../components/Page";

export default function SSG() {
  return <Page title="Index Page" linkTo="/other" />;
}



export function getStaticProps() {
  return { props: { initialState: { lastUpdate: Date.now() } } };
}
