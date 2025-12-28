import Script from "next/script";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "../styles/globals.css";
import { AuthConsumer, AuthProvider } from "../contexts/jwt-context";

const GTM_ID = 'GTM-5FJQ7H5H'; // Replace with your actual GTM ID

function MyApp({ Component, pageProps }) {
  const getLayout = Component.getLayout ?? ((page) => page);
  const isProduction = process.env.NODE_ENV === 'production'; // Check if it's production

  return (
    <>
      {/* Conditionally add Google Tag Manager for production only */}
      {isProduction && (
        <>
          <Script
            id="gtm-script"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
                new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
                j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
                'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
                })(window,document,'script','dataLayer','${GTM_ID}');
              `,
            }}
          />
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
        </>
      )}

      <AuthProvider>
        <AuthConsumer>
          {(auth) =>
            !auth.isInitialized ? (
              <h1>Loading</h1>
            ) : (
              getLayout(<Component {...pageProps} />)
            )
          }
        </AuthConsumer>
      </AuthProvider>
    </>
  );
}

export default MyApp;
