import Head from "next/head";
import ImageComponent from "../components/ImageComponent";
// import ContentComponent from "../components/ContentComponent";
// import VideoComponent from "../components/VideoComponent";
import FAQComponent from "../components/Products/FAQComponent"; // Assuming you have an FAQ component
import PricingPlanComponent from "../components/Products/PricingPlanComponent"; // Assuming you have a pricing component
import { UserLayout } from "../layouts/user-layout";
import VideoComponent from "../components/VideoComponent";
import StoreInfo from "../components/demo/StoreInfo";

const Glasses_Demo = () => {
  return (
    <div>
      <Head>
        <title>TryOn Glasses | Virtual Try</title>
        <meta name="description" content="Detailed product page for TryOn Glasses, the virtual try-on solution for glasses" />
        <link rel="icon" href="/virtual-try/logo.png" />
      </Head>

      <div>
      <StoreInfo pageTitle="Virtual TryOn Glasses - Home" />
    </div>

      
        {/* Features Section */}
        <div className="py-10 text-center bg-white  rounded-xl  border-gray-700 shadow-md  lg:shadow-2xl">
          <h2 className="text-3xl font-bold">Features of TryOn Glasses</h2>
          <div className="mt-8 flex flex-col lg:flex-row items-center justify-evenly">
            <div className="lg:w-1/2 p-5">
              <ImageComponent image="/virtual-try/tryon-glasses-demo.png" height="300" width="400" />
            </div>
            <div className="lg:w-1/2 p-5 text-center lg:text-left">
              <ul className="list-disc pl-5 text-gray-700">
                <li>Intuitive controls for adjusting and fitting glasses.</li>
                <li>Supports both 2D images and 3D models for visualizations.</li>
                <li>Works with AI-powered face tracking for accurate fitting.</li>
                <li>Available for Shopify, WooCommerce, and custom platforms.</li>
                <li>Seamless integration with various eCommerce solutions.</li>
              </ul>
            </div>
          </div>
        </div>

     
    </div>
  );
};

Glasses_Demo.getLayout = (page) => <UserLayout>{page}</UserLayout>;
export default Glasses_Demo;
