import Image from "next/image";
import React from "react";
import BorderComponent from "../BorderComponent";
import FooterItems from "./FooterItems";
import Link from 'next/link';

function Footer() {
  return (
    <div style={{ background: 'linear-gradient(135deg, #000000, #8021a3)' }}>
      <div className="container mx-auto px-5 py-24">
        {/* Flex container for logo, description, and links */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-8 sm:space-y-0 sm:space-x-8">
          {/* Logo and description section */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start space-x-0 sm:space-x-4">
            <div className="flex-shrink-0">
              <Image
                className="object-contain"
                src="/virtual-try/logo.png"
                width="80"
                height="80"
                alt="Virtual Try Logo"
              />
            </div>
            <div className="mt-4 sm:mt-0 max-w-lg text-center sm:text-left">
              <p className="text-gray-300 text-sm md:text-base">
                Virtual Try is a cutting-edge eCommerce solutions provider, revolutionizing the way customers shop online. Our solutions allow users to virtually try on a wide range of products—from glasses and watches to makeup and more—using their camera, offering a seamless and interactive shopping experience.
              </p>
            </div>
          </div>

          {/* Useful Links Section */}
          <div className="text-center sm:text-right w-full sm:w-auto">
            <h4 className="text-gray-300 font-semibold mb-4">Useful Links</h4>
            <ul className="text-gray-300">
              <li className="mb-2">
                <Link href="/privacy-policy">
                  <a className="hover:underline">Privacy Policy</a>
                </Link>
              </li>
              <li className="mb-2">
                <Link href="/products">
                  <a className="hover:underline">Products</a>
                </Link>
              </li>
              <li className="mb-2">
                <Link href="/Services">
                  <a className="hover:underline">Services</a>
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="-mt-10">
        <BorderComponent />
      </div>

      <FooterItems />
    </div>
  );
}

export default Footer;
