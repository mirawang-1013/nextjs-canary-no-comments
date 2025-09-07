import { prepareClientPortals } from "@jesstelford/react-portal-universal";

if (typeof window !== "undefined") {
  
  
  
  prepareClientPortals();
}

export default function App({ Component, pageProps }) {
  return (
    
    <>
      <div id="modal" />
      <Component {...pageProps} />
    </>
  );
}
