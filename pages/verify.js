import Head from "next/head";
import Link from "next/link";
import ImageComponent from "../components/ImageComponent";
import AnotherContentComponent from "../components/AnotherContentComponent";
import { UserLayout } from "../layouts/user-layout";
import ResendVerification from "../components/Security/ResendVerification";

// Fetch verification status from the API
export async function getServerSideProps(context) {
  const { token } = context.query;

  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/verify?token=${token}`);
  const data = await res.json();

  return {
    props: {
      status: data.status, 
    },
  };
}

const Verify = ({ status }) => {
  return (
    <div className="bg-white">
      <Head>
        <title>Thank You | Virtual Try</title>
        <meta
          name="description"
          content="Thank you for confirming your email with Virtual Try. Explore our AR solutions and get started today!"
        />
        <link rel="icon" href="/virtual-try/logo.png" />
      </Head>

      <div className="container mx-auto px-5 mt-20">
        {/* Conditional rendering based on status */}
        {status === "valid" ? (
          <div className="flex flex-col items-center justify-center text-center space-y-6">
            <h1 className="text-4xl font-bold text-[#032E42]">
              Thank You for Confirming Your Email!
            </h1>
            <p className="text-lg text-gray-700">
              We&apos;re thrilled to have you with us. You can now explore our products and services, or contact us for any assistance.
            </p>
            <div className="mt-8 mb-12">
              <Link href="/products/tryon-glasses" passHref>
                <a className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-[#8021a3] hover:bg-[#64187b] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#8021a3]">
                  Explore TryOn Glasses
                </a>
              </Link>
            </div>
          </div>
        ) : (
          // Message for expired or invalid tokens
          <div className="flex flex-col items-center justify-center text-center space-y-6">
            <h1 className="text-4xl font-bold text-red-600">
              The Link Has Expired
            </h1>
            <p className="text-lg text-gray-700">
              It looks like your email verification link has expired. Don’t worry, you can request a new one by clicking the button below.
            </p>
           <ResendVerification />
          </div>
        )}

        {/* Product Section (common to both statuses) */}
        <div className="mt-12 py-10 bg-gray-50 rounded-xl shadow-lg lg:shadow-2xl" style={{ marginBottom: '2rem' }}>
          <AnotherContentComponent
            title="Our Product"
            heading="TryOn Glasses"
            description="Our AI-powered TryOn Glasses app is uniquely designed to enhance the shopping experience for eyewear merchants and their customers. It offers a virtual try-on feature for glasses and other accessories. We provide support for Shopify, WooCommerce, and custom integration for other platforms."
          />

          <div className="flex flex-col lg:flex-row items-center justify-evenly mt-8">
            <div className="w-full lg:w-1/3 p-5">
              <ImageComponent
                image="/virtual-try/tryon-glasses-demo.png"
                height="300"
                width="300"
              />
            </div>

            <div className="w-full lg:w-2/3 p-5">
              <h3 className="text-2xl font-bold mb-4 text-[#032E42]">
                Features of TryOn Glasses
              </h3>
              <ul className="list-disc pl-5 text-gray-700 space-y-2">
                <li>Intuitive controls for adjusting and fitting glasses.</li>
                <li>Supports both 2D images and 3D models for visualizations.</li>
                <li>Works with AI-powered face tracking for accurate fitting.</li>
                <li>Available for Shopify, WooCommerce, and custom platforms.</li>
                <li>Seamless integration with various eCommerce solutions.</li>
              </ul>

              <div className="mt-6">
                <Link href="/products/tryon-glasses" passHref>
                  <a className="font-bold text-[#8021a3] hover:underline">
                    Learn More About TryOn Glasses
                  </a>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Use the UserLayout to match your current structure
Verify.getLayout = (page) => <UserLayout>{page}</UserLayout>;

export default Verify;
