import { NextIntlProvider } from "next-intl";

export default function App({ Component, pageProps }) {
  return (
    <NextIntlProvider
      
      
      formats={{
        dateTime: {
          short: {
            day: "numeric",
            month: "short",
            year: "numeric",
          },
        },
      }}
      messages={pageProps.messages}
      
      
      now={new Date(pageProps.now)}
      
      
      
      timeZone="Austria/Vienna"
    >
      <Component {...pageProps} />
    </NextIntlProvider>
  );
}
