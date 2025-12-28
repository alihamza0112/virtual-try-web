import Head from "next/head";
import ImageComponent from "../../components/ImageComponent";
import AnotherContentComponent from "../../components/AnotherContentComponent";
import { UserLayout } from "../../layouts/user-layout";
import Link from "next/link";

const Products = () => {
  return (
    <div className="mb-10">
      <Head>
        <title>Virtual Try | TryOn Glasses</title>
        <meta
          name="description"
          content="Discover Virtual Try's TryOn Glasses product – an AI-powered augmented reality app for eCommerce that allows customers to virtually try on glasses and accessories. Enhance your store's engagement and conversion rates with AR technology."
        />
        <link rel="icon" href="/virtual-try/logo.png" />
      </Head>

      {/* Apply consistent padding for the entire content */}
      <div className="container mx-auto px-5">
        {/* New Section: Product Details */}
        <div className="mt-20 py-10 bg-white  rounded-xl  border-gray-700 shadow-md  lg:shadow-2xl">
          <AnotherContentComponent
            title="Our Product"
            heading="TryOn Glasses"
            description="Our AI-powered TryOn Glasses app is uniquely designed to enhance the shopping experience for eyewear merchants and their customers. It offers a virtual try-on feature for glasses and other accessories. We provide support for Shopify, WooCommerce, and custom integration for other platforms."
          />

          <div className="flex flex-col lg:flex-row items-center justify-evenly">
            <div className="w-full lg:w-1/3 p-5">
              <ImageComponent
                image="/virtual-try/tryon-glasses-demo.png"
                height="300"
                width="300"
              />
            </div>
            <div className="w-full lg:w-2/3 p-5">
              <h3 className="text-2xl font-bold mb-4">
                Features of TryOn Glasses
              </h3>
              <ul className="list-disc pl-5 text-gray-700">
                <li>Intuitive controls for adjusting and fitting glasses.</li>
                <li>
                  Supports both 2D images and 3D models for visualizations.
                </li>
                <li>
                  Works with AI-powered face tracking for accurate fitting.
                </li>
                <li>
                  Available for Shopify, WooCommerce, and custom platforms.
                </li>
                <li>Seamless integration with various eCommerce solutions.</li>
              </ul>
              <div className="mt-4">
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

Products.getLayout = (page) => <UserLayout>{page}</UserLayout>;
export default Products;
