import Head from "next/head";
import React from "react";
import BackgroundComponent from "../components/BackgroundComponent";
import ContactComponent from "../components/Contact/ContactComponent";
import ContactInfo from "../components/Contact/ContactInfo";
import { UserLayout } from "../layouts/user-layout";
import SubscribeForm from "../components/Contact/SubscribeForm";
import ZohoLeadForm from "../components/Contact/ZohoLeadForm";

function Contact() {
  return (
    <div>
      <Head>
        <title>Virtual Try | Contact Us</title>
        <meta
          name="description"
          content="Get in touch with Virtual Try for any questions or inquiries about our augmented reality solutions. We're here to help you bring innovative AR technology to your online store. Contact us today!"
        />
        <link rel="icon" href="/virtual-try/logo.png" />
      </Head>
      {/* <BackgroundComponent heading="Contact Us" src="contactus.jpg" /> */}

      <div className="flex items-center justify-evenly my-10 flex-col md:flex-row">
        <div className="py-5 flex flex-col items-center justify-evenly bg-white  w-full  lg:w-[700px] h-[600px] rounded-none lg:rounded-xl border-none lg:border-gray-700 shadow-none lg:shadow-2xl">
          {/* <p className="text-2xl font-semibold text-[#8021a3]">Write Message</p> */}
          <h1 className="text-[#032E42] text-5xl font-bold">Get in Touch</h1>
          <div className="w-full">
          <ZohoLeadForm />
          </div>
        </div>
        <div className="px-5 w-full lg:px-auto lg:w-auto">
          <ContactInfo />
        </div>
      </div>
    </div>
  );
}
Contact.getLayout = (page) => <UserLayout>{page}</UserLayout>;
export default Contact;
