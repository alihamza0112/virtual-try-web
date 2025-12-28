import Head from "next/head";
import ImageComponent from "../../components/ImageComponent";
// import ContentComponent from "../components/ContentComponent";
// import VideoComponent from "../components/VideoComponent";
import FAQComponent from "../../components/Products/FAQComponent"; // Assuming you have an FAQ component
import PricingPlanComponent from "../../components/Products/PricingPlanComponent"; // Assuming you have a pricing component
import { UserLayout } from "../../layouts/user-layout";
import VideoComponent from "../../components/VideoComponent";
import StoreInfo from "../../components/demo/StoreInfo";

const TryOnGlasses = () => {
  return (
    <div>
      <Head>
        <title>TryOn Glasses | Virtual Try</title>
        <meta name="description" content="Detailed product page for TryOn Glasses, the virtual try-on solution for glasses." />
        <link rel="icon" href="/virtual-try/logo.png" />
      </Head>

      <div className="container mx-auto mt-10 px-5">
        {/* Hero Section */}
        <div className="text-center py-10 bg-gradient-to-r from-[#000000] to-[#8021a3] text-white">
          <h1 className="text-4xl font-bold">Revolutionize Your E-commerce Store with Virtual Try-On</h1>
          <p className="mt-4 text-xl">Boost your sales with our innovative virtual try-on technology.</p>
          {/* <div className="mt-8">
            <a href="#" className="bg-purple-500 text-white px-6 py-2 rounded-lg mr-4">Watch Video</a>
            <span className="text-green-400 font-bold">Coming Soon</span>
          </div> */}
        </div>

        {/* Product Details Section */}
        <div className="mt-10 flex flex-col lg:flex-row justify-between items-center">
          <div className="lg:w-1/2 p-5">
            {/* <ImageComponent image="/virtual-try/tryon-glasses-demo-2.png" height="400" width="400" /> */}
            <VideoComponent embedId="zsz1A-Q1ZHc" />
          </div>
          <div className="lg:w-1/2 p-5 text-center lg:text-left">
            <h2 className="text-3xl font-bold">Why Choose Our Virtual Try-On?</h2>
            <div className="mt-4 flex justify-center lg:justify-start space-x-4  text-[#8021a3] font-semibold">
              <span>REAL-TIME TRY-ON</span>
              <span>USER-FRIENDLY INTERFACE</span>
              <span>INCREASE SALES</span>
              <span>SEAMLESS INTEGRATION</span>
            </div>
            <p className="mt-6 text-gray-700">
              With our real-time try-on technology, customers can instantly see how different glasses look on their faces. This feature utilizes advanced augmented reality to provide a realistic and interactive experience, helping customers make confident purchasing decisions.
            </p>
          </div>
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

        <div>
      <StoreInfo pageTitle="Virtual TryOn Glasses - Home" />
    </div>

        {/* Pricing Section */}
        <div className="text-center py-10">
          <h2 className="text-3xl font-bold">Pricing & Plan</h2>
          <p className="mt-4 text-gray-700">The best value designed for your Store, starting at just $60/month.</p>
          <PricingPlanComponent /> {/* Your pricing component here */}
        </div>

        {/* FAQ Section */}
        <div className="bg-white  rounded-xl  border-gray-700 shadow-md  lg:shadow-2xl mb-10 py-10">
          <div className="text-center">
            <h2 className="text-3xl font-bold">FAQ</h2>
            <p className="mt-4 text-gray-700">Have a question? Check out our frequently asked questions to find your answer.</p>
          </div>
          <FAQComponent /> {/* Your FAQ component here */}
        </div>

   

      </div>
    </div>
  );
};

TryOnGlasses.getLayout = (page) => <UserLayout>{page}</UserLayout>;
export default TryOnGlasses;
