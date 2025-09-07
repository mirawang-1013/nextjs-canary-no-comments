import Page from "../components/Page";

export default function SSR() {
  return <Page title="Index Page" linkTo="/other" />;
}




export function getServerSideProps() {
  return { props: { initialState: { lastUpdate: Date.now() } } };
}
