import Head from "next/head";
import HeroComponent from "../components/HeroComponent";
import ImageComponent from "../components/ImageComponent";
import RightDetailComponent from "../components/RightDetailComponent";
import Image from "next/image";
import ContentComponent from "../components/ContentComponent";
import VideoComponent from "../components/VideoComponent";
import AnotherContentComponent from "../components/AnotherContentComponent";
import CardComponent from "../components/CardComponent";
import { ArrowRightIcon } from "@heroicons/react/solid";
import ContactComponent from "../components/Contact/ContactComponent";
import BorderComponent from "../components/BorderComponent";
import { AuthGuard } from "../components/authentication/auth-guard";
import { UserLayout } from "../layouts/user-layout";
import Link from "next/link";
import GlassesDemo from "../components/demo/glasses-demo";
import StoreInfo from "../components/demo/StoreInfo";
import SubscribeForm from "../components/Contact/SubscribeForm";
import ZohoLeadForm from "../components/Contact/ZohoLeadForm";

const Home = () => {
  const cardItems = [
    {
      id: 1,
      image: "/virtual-try/service-1.png",
      title: "AR Solutions for eCommerce",
      description:
        "We provide cutting-edge augmented reality solutions for eCommerce platforms, allowing customers to virtually try on products like glasses and other accessories before purchasing.",
      buttonText: "Learn More",
      url: "/Services/ar-solutions-ecommerce",
    },
    {
      id: 2,
      image: "/virtual-try/service-2.png",
      title: "Multi-Platform AR Integration",
      description:
        "We specialize in integrating AR try-on technology across various platforms including Shopify, WooCommerce, and other popular eCommerce solutions to ensure seamless customer experience.",
      buttonText: "Learn More",
      url: "/Services/multi-platform-ar-integration",
    },
    {
      id: 3,
      image: "/virtual-try/service-3.png",
      title: "Mobile AR App Development",
      description:
        "Develop fully functional AR-powered mobile apps for Android and iOS that provide real-time virtual try-on experiences, enhancing customer engagement and satisfaction.",
      buttonText: "Learn More",
      url: "/Services/mobile-ar-app-development",
    },
    {
      id: 4,
      image: "/virtual-try/service-4.png",
      title: "Custom AR Solutions",
      description:
        "Our team provides custom AR development services tailored to your business needs, enabling you to implement virtual try-on technology for any product type with a user-friendly interface.",
      buttonText: "Learn More",
      url: "/Services/custom-ar-solutions",
    },
    {
      id: 5,
      image: "/virtual-try/service-5.png",
      title: "AR for Retail and Fashion",
      description:
        "Bring your fashion store to the future with our AR solutions. Let your customers try on clothes, watches, and accessories virtually and improve conversion rates through enhanced shopping experiences.",
      buttonText: "Learn More",
      url: "/Services/ar-retail-fashion",
    },
    {
      id: 6,
      image: "/virtual-try/service-6.png",
      title: "Ongoing AR Support & Optimization",
      description:
        "We provide ongoing support and optimization for AR implementations, ensuring that your virtual try-on solution stays up-to-date with the latest technology and remains seamless for your customers.",
      buttonText: "Learn More",
      url: "/Services/ar-support-optimization",
    },
  ];

  return (
    <div className="bg-white">
      <Head>
        <title>Virtual Try | Home</title>
        <meta
          name="description"
          content="Welcome to Virtual Try – the cutting-edge solution for augmented reality eCommerce experiences. Try on products like glasses, watches, makeup, and more using AR technology. Enhance your shopping experience with Virtual Try's innovative virtual try-on solutions."
        />
        <link rel="icon" href="/virtual-try/logo.png" />
      </Head>

      {/* Apply consistent padding for the entire content */}
      <div className="container mx-auto px-5">
        <div className="flex items-center justify-between flex-col md:flex-row sm:px-5">
          <div className="mt-20">
            <RightDetailComponent
              aboutTitle="About Our Company"
              heading="Virtual Try – Experience Everything Before You Buy"
              topDescription="Virtual Try is an innovative tech company offering augmented reality (AR) solutions to revolutionize online shopping. Our mission is to empower eCommerce stores with virtual try-on technology, enabling customers to experience products like never before."
              Image1="/virtual-try/about-us-2.png"
              Image2="/virtual-try/about-us-3.png"
              image1Description="Virtual Try-On for Glasses"
              image2Description="Expanding AR for eCommerce"
              bottomDescription="Whether you’re starting with Shopify or expanding to other platforms like WordPress, our solutions are designed to integrate seamlessly into your store. We are constantly innovating, with plans to offer AR try-ons for a variety of products including watches, makeup, and more."
              buttonText="Get Free Quote"
            />
          </div>
          <ImageComponent
            image="/virtual-try/about-us.png"
            height="400"
            width="400"
          />
        </div>

        <BorderComponent />

        <div className="flex justify-evenly items-center flex-col lg:flex-row lg:px-5">
          <div>
            <ContentComponent
              title="Vision"
              description="Our vision is to revolutionize eCommerce by offering innovative AR technology that allows customers to virtually interact with products, leading to more informed purchasing decisions and enhanced shopping experiences."
            />
          </div>

          {/* <div className="mt-2 mb-2">
            <VideoComponent embedId="FlQkVMlDAG8" />
          </div> */}

          <div>
            <ContentComponent
              title="Mission"
              description="At Virtual Try, our mission is to deliver cutting-edge AR solutions that empower online retailers to improve customer engagement, increase conversion rates, and offer a more personalized shopping experience."
            />
          </div>
        </div>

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

        <div>
      <StoreInfo pageTitle="Virtual TryOn Glasses - Home" />
    </div>

        <div className="mt-20 ">
          <AnotherContentComponent
            title="Our Best Services"
            heading="We Provide"
            description="Do you have just a blur idea about what services you actually need? We can make it clearer for you, letting you know all the possible aspects of proposed idea. You are always welcome for the initial assessment."
          />

          <CardComponent
            cardItems={cardItems}
            key={cardItems.Id}
            Icon={ArrowRightIcon}
          />
        </div>

        <div className="mt-10 mb-10 flex items-center justify-center">
          <h1 className="text-3xl font-bold text-[#032E42] tracking-tighter text-center">
            Contact Us Today for a Free Demo or Consultation
          </h1>
        </div>

        <div className="flex items-center justify-evenly flex-col md:flex-row sm:px-5">
          <ImageComponent
            image="/virtual-try/contact-us.png"
            height="400"
            width="400"
          />
          <ZohoLeadForm />
        </div>
      </div>
    </div>
  );
};

Home.getLayout = (page) => <UserLayout>{page}</UserLayout>;
export default Home;
