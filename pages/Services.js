import React from "react";
import BackgroundComponent from "../components/BackgroundComponent";
import { ArrowRightIcon } from "@heroicons/react/solid";
import CardComponent from "../components/CardComponent";
import Head from "next/head";
import { UserLayout } from "../layouts/user-layout";

function Services() {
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
    <div>
      <Head>
        <title>Virtual Try | Services</title>
        <meta
          name="description"
          content="Explore Virtual Try's range of services including AR solutions for eCommerce, multi-platform AR integration, mobile app development, and more. Revolutionize your online store with our innovative AR technology."
        />
        <link rel="icon" href="/virtual-try/logo.png" />
      </Head>
      {/* <BackgroundComponent heading="Services" src="/servicesBackground.jpg" /> */}
      <div className="container mx-auto mt-5 mb-5 px-5">
        <CardComponent
          cardItems={cardItems}
          key={cardItems.Id}
          Icon={ArrowRightIcon}
        />
      </div>
    </div>
  );
}
Services.getLayout = (page) => <UserLayout>{page}</UserLayout>;
export default Services;
