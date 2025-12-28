import Head from "next/head";
import { UserLayout } from "../layouts/user-layout";

const PrivacyPolicy = () => {
  return (
    <div className="bg-white">
      <Head>
        <title>Privacy Policy | Virtual Try</title>
        <meta name="description" content="Privacy Policy for Virtual Try Glasses" />
        <link rel="icon" href="/virtual-try/logo.png" />
      </Head>

      <div className="container mx-auto px-5 py-10">
        <h1 className="text-4xl font-bold text-center mb-8">Virtual Try Privacy Policy</h1>
        <p className="text-center text-gray-600 mb-10">Last updated: August 21, 2024</p>

        <div className="prose max-w-none">
          <div className="prose max-w-none">
            <p>
              Virtual Try (&quot;the Company&quot;) provides the following services:
            </p>
            <ul>
              <li>
                <strong>Virtual Try Glasses </strong>- A virtual try-on service for glasses.
              </li>
              <li>
                <strong>Remove Background </strong>- A service for removing and replacing image backgrounds.
              </li>
            </ul>
            <br />

            <p>
              These services (&quot;the Services&quot;) are offered to merchants who use Shopify and WooCommerce to power their stores. This Privacy Policy describes how personal information is collected, used, and shared when you install or use either of the Apps in connection with your Shopify-supported or WooCommerce-supported store.
            </p>
          </div>

          <h2 className="text-2xl font-semibold mt-8">Personal Information the App Collects</h2>
          <p>
            When you install the App, we are automatically able to access certain types of information from your Shopify or WooCommerce account:
          </p>
          <ul className="list-disc pl-6">
            <li>Shop details including shop name, contact email, and owner details.</li>
            <li>Order data including items sold, customer information (name, email), and order totals.</li>
          </ul>
          <p>
            Additionally, we collect the following types of personal information from you and/or your customers once you have installed the App:
          </p>
          <ul className="list-disc pl-6">
            <li>Information about you and others who may access the App on behalf of your store, such as your name, address, email address, phone number, and billing information.</li>
            <li>Information about individuals who visit your store, such as their IP address, web browser details, time zone, and information about the cookies installed on the particular device.</li>
          </ul>
          <p>
            We collect personal information directly from the relevant individual, through your Shopify or WooCommerce account, or using the following technologies:
          </p>
          <ul className="list-disc pl-6">
            <li>
              “Cookies” are data files that are placed on your device or computer and often include an anonymous unique identifier. For more information about cookies, and how to disable cookies, visit <a href="http://www.allaboutcookies.org" target="_blank" rel="noreferrer" className="font-bold text-[#8021a3] hover:underline">http://www.allaboutcookies.org</a>.
            </li>
            <li>
              “Log files” track actions occurring on the Site, and collect data including your IP address, browser type, Internet service provider, referring/exit pages, and date/time stamps.
            </li>
            <li>
              “Web beacons,” “tags,” and “pixels” are electronic files used to record information about how you browse the Site.
            </li>
          </ul>

          <h2 className="text-2xl font-semibold mt-8">How Do We Use Your Personal Information?</h2>
          <p>
            We use the personal information we collect from you and your customers in order to provide the Service and to operate the App. Additionally, we use this personal information to:
          </p>
          <ul className="list-disc pl-6">
            <li>Communicate with you;</li>
            <li>Optimize or improve the App;</li>
            <li>Provide you with information or advertising relating to our products or services.</li>
          </ul>

          <h2 className="text-2xl font-semibold mt-8">Sharing Your Personal Information</h2>
          <p>
            We may share your Personal Information with Service Providers to help us provide the Service, to comply with applicable laws and regulations, to respond to a subpoena, search warrant, or other lawful request for information we receive, or to otherwise protect our rights.
          </p>

          <h2 className="text-2xl font-semibold mt-8">Behavioural Advertising</h2>
          <p>
            As described above, we use your Personal Information to provide you with targeted advertisements or marketing communications we believe may be of interest to you. For more information about how targeted advertising works, you can visit the Network Advertising Initiative’s (“NAI”) educational page at <a href="http://www.networkadvertising.org/understanding-online-advertising/how-does-it-work" target="_blank" rel="noreferrer" className="font-bold text-[#8021a3]  hover:underline">http://www.networkadvertising.org/understanding-online-advertising/how-does-it-work</a>.
          </p>
          <p>You can opt out of targeted advertising by:</p>
          <ul className="list-disc pl-6">
            <li>Facebook – <a href="https://www.facebook.com/settings/?tab=ads" target="_blank" rel="noreferrer" className="font-bold text-[#8021a3] hover:underline">https://www.facebook.com/settings/?tab=ads</a></li>
            <li>Google – <a href="https://www.google.com/settings/ads/anonymous" target="_blank" rel="noreferrer" className="font-bold text-[#8021a3] hover:underline">https://www.google.com/settings/ads/anonymous</a></li>
            <li>Bing – <a href="https://advertise.bingads.microsoft.com/en-us/resources/policies/personalized-ads" target="_blank" rel="noreferrer" className="font-bold text-[#8021a3] hover:underline">https://advertise.bingads.microsoft.com/en-us/resources/policies/personalized-ads</a></li>
          </ul>
          <p>
            Additionally, you can opt out of some of these services by visiting the Digital Advertising Alliance’s opt-out portal at: <a href="http://optout.aboutads.info/" target="_blank" rel="noreferrer" className="font-bold text-[#8021a3] hover:underline">http://optout.aboutads.info/</a>.
          </p>

          <h2 className="text-2xl font-semibold mt-8">Your Rights</h2>
          <p>
            If you are a European resident, you have the right to access personal information we hold about you and to ask that your personal information be corrected, updated, or deleted. If you would like to exercise this right, please contact us through the contact information below.
          </p>
          <p>
            Additionally, if you are a European resident we note that we are processing your information in order to fulfill contracts we might have with you (for example, if you make an order through the Site), or otherwise to pursue our legitimate business interests listed above. Additionally, please note that your information will be transferred outside of Europe, including to Canada and the United States.
          </p>

          <h2 className="text-2xl font-semibold mt-8">Data Retention</h2>
          <p>
            When you place an order through the Site, we will maintain your Order Information for our records unless and until you ask us to delete this information.
          </p>

          <h2 className="text-2xl font-semibold mt-8">Changes</h2>
          <p>
            We may update this privacy policy from time to time in order to reflect, for example, changes to our practices or for other operational, legal, or regulatory reasons.
          </p>

          <h2 className="text-2xl font-semibold mt-8">Contact Us</h2>
          <p>
            For more information about our privacy practices, if you have questions, or if you would like to make a complaint, please contact us by e-mail at <a href="mailto:help@virtualtry.shop" className="font-bold text-[#8021a3] hover:underline">help@virtualtry.shop</a>.
          </p>
        </div>
      </div>
    </div>
  );
};

PrivacyPolicy.getLayout = (page) => <UserLayout>{page}</UserLayout>;

export default PrivacyPolicy;
